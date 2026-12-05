const crypto = require('node:crypto');
const { normalizeWaPhone } = require('./whatsappMessage');

function normalizeIdentifier(method, raw) {
  const val = String(raw || '').trim();
  if (method === 'email') return val.toLowerCase();
  return normalizeWaPhone(val);
}

function validateIdentifier(method, normId) {
  if (method === 'email') {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normId)) {
      return 'Format email tidak valid.';
    }
    return null;
  }
  if (!/^\d{10,15}$/.test(normId)) {
    return 'Nomor WhatsApp harus 10–15 digit angka yang valid.';
  }
  if (/^(\d)\1+$/.test(normId) || /^620{5,}/.test(normId)) {
    return 'Nomor WhatsApp tidak valid. Masukkan nomor aktif yang benar.';
  }
  return null;
}

function hashPassword(password) {
  const salt = crypto.randomBytes(8).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derivedBuf = crypto.scryptSync(String(password), salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

function sanitizeUser(u) {
  if (!u) return null;
  const { password_hash, ...safe } = u;
  return safe;
}

function findUserByIdentifier(db, method, normId) {
  if (method === 'email') {
    return db.prepare('SELECT * FROM users WHERE LOWER(email) = ?').get(normId) || null;
  }
  return db.prepare('SELECT * FROM users WHERE phone = ?').get(normId) || null;
}

function generateOtpCode() {
  return String(crypto.randomInt(100000, 1000000));
}

function mergeGuestData(db, userId, clientId) {
  if (!clientId || !userId) return { merged_favorites: 0 };
  const updFav = db.prepare('UPDATE favorites SET user_id = ? WHERE client_id = ? AND user_id IS NULL')
    .run(String(userId), clientId);
  return { merged_favorites: updFav.changes || 0 };
}

function createSession(db, userId) {
  const token = crypto.randomBytes(24).toString('hex');
  const expiresAt = new Date(Date.now() + 30 * 86400000).toISOString();
  db.prepare('INSERT INTO sessions (user_id, token, expires_at) VALUES (?, ?, ?)').run(userId, token, expiresAt);
  return { token, expires_at: expiresAt };
}

function requestOtp(db, { method = 'wa', identifier, purpose = 'login', role = 'buyer' }) {
  const normId = normalizeIdentifier(method, identifier);
  const idErr = validateIdentifier(method, normId);
  if (idErr) return { ok: false, status: 400, error: idErr };

  const existingUser = findUserByIdentifier(db, method, normId);

  if (purpose === 'login') {
    if (!existingUser) {
      return { ok: false, status: 404, error: 'Akun belum terdaftar. Silakan daftar terlebih dahulu.' };
    }
    if (role === 'mitra' && existingUser.role !== 'mitra') {
      return { ok: false, status: 403, error: 'Akun ini terdaftar sebagai Pembeli, bukan Merchant UMKM.' };
    }
    if (role === 'buyer' && existingUser.role === 'mitra') {
      return { ok: false, status: 403, error: 'Akun ini terdaftar sebagai Merchant UMKM. Silakan masuk melalui tab Merchant UMKM.' };
    }
  } else if (purpose === 'register') {
    if (existingUser) {
      return { ok: false, status: 409, error: 'Nomor/Email sudah terdaftar. Silakan masuk dengan akun Anda.' };
    }
  }

  db.prepare('UPDATE otp_codes SET used = 1 WHERE identifier = ? AND used = 0').run(normId);

  const code = generateOtpCode();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString();

  db.prepare('INSERT INTO otp_codes (identifier, method, code, expires_at, used) VALUES (?, ?, ?, ?, 0)')
    .run(normId, method, code, expiresAt);

  console.log(`[OTP:${purpose}] ${method.toUpperCase()} -> ${normId} : ${code} (berlaku 5 menit)`);

  return {
    ok: true,
    identifier: normId,
    method,
    purpose,
    expires_at: expiresAt,
    dev_otp: process.env.NODE_ENV === 'production' ? undefined : code
  };
}

function loginWithPassword(db, { method = 'wa', identifier, password, role = 'buyer', clientId = 'guest' }) {
  const normId = normalizeIdentifier(method, identifier);
  const idErr = validateIdentifier(method, normId);
  if (idErr) return { ok: false, status: 400, error: idErr };

  if (!password || String(password).length < 6) {
    return { ok: false, status: 400, error: 'Kata sandi minimal 6 karakter.' };
  }

  const user = findUserByIdentifier(db, method, normId);
  if (!user) {
    return { ok: false, status: 404, error: 'Akun belum terdaftar. Silakan daftar terlebih dahulu.' };
  }

  if (!user.password_hash) {
    return { ok: false, status: 400, error: 'Akun ini belum memiliki kata sandi. Silakan masuk menggunakan OTP.' };
  }

  if (!verifyPassword(password, user.password_hash)) {
    return { ok: false, status: 401, error: 'Kata sandi salah. Periksa kembali kata sandi Anda.' };
  }

  if (role === 'mitra' && user.role !== 'mitra') {
    return { ok: false, status: 403, error: 'Akun ini terdaftar sebagai Pembeli, bukan Merchant UMKM.' };
  }
  if (role === 'buyer' && user.role === 'mitra') {
    return { ok: false, status: 403, error: 'Akun ini terdaftar sebagai Merchant UMKM. Silakan masuk melalui tab Merchant UMKM.' };
  }

  const sess = createSession(db, user.id);
  const mergeResult = mergeGuestData(db, user.id, clientId);
  return { ok: true, user: sanitizeUser(user), ...sess, ...mergeResult };
}

function verifyOtp(db, { name, method = 'wa', identifier, code, password = '', role = 'buyer', purpose = 'login', clientId = 'guest' }) {
  const normId = normalizeIdentifier(method, identifier);
  const idErr = validateIdentifier(method, normId);
  if (idErr) return { ok: false, status: 400, error: idErr };

  const cleanCode = String(code || '').trim();
  if (!/^\d{6}$/.test(cleanCode)) {
    return { ok: false, status: 400, error: 'Kode OTP harus terdiri dari 6 digit angka.' };
  }

  const otpRow = db.prepare(`
    SELECT * FROM otp_codes
    WHERE identifier = ? AND used = 0
    ORDER BY id DESC LIMIT 1
  `).get(normId);

  if (!otpRow) {
    return { ok: false, status: 400, error: 'Kode OTP belum diminta atau sudah kedaluwarsa. Minta kode baru.' };
  }

  const nowIso = new Date().toISOString();
  if (otpRow.expires_at < nowIso) {
    db.prepare('UPDATE otp_codes SET used = 1 WHERE id = ?').run(otpRow.id);
    return { ok: false, status: 400, error: 'Kode OTP sudah kedaluwarsa. Silakan kirim ulang OTP.' };
  }

  if (otpRow.code !== cleanCode) {
    return { ok: false, status: 400, error: 'Kode OTP salah. Periksa kembali 6 digit kode yang dikirim.' };
  }

  let user = findUserByIdentifier(db, method, normId);

  if (purpose === 'login') {
    if (!user) {
      return { ok: false, status: 404, error: 'Akun belum terdaftar. Silakan daftar terlebih dahulu.' };
    }
    if (role === 'mitra' && user.role !== 'mitra') {
      return { ok: false, status: 403, error: 'Akun ini terdaftar sebagai Pembeli, bukan Merchant UMKM.' };
    }
    if (role === 'buyer' && user.role === 'mitra') {
      return { ok: false, status: 403, error: 'Akun ini terdaftar sebagai Merchant UMKM. Silakan masuk melalui tab Merchant UMKM.' };
    }
    db.prepare('UPDATE otp_codes SET used = 1 WHERE id = ?').run(otpRow.id);
  } else {
    if (user) {
      return { ok: false, status: 409, error: 'Nomor/Email sudah terdaftar. Silakan masuk dengan akun Anda.' };
    }
    const cleanName = String(name || '').trim();
    if (cleanName.length < 2) {
      return { ok: false, status: 400, error: 'Nama lengkap minimal 2 karakter.' };
    }
    if (!password || String(password).length < 6) {
      return { ok: false, status: 400, error: 'Kata sandi minimal 6 karakter.' };
    }
    db.prepare('UPDATE otp_codes SET used = 1 WHERE id = ?').run(otpRow.id);

    const cleanRole = role === 'mitra' ? 'mitra' : 'buyer';
    const pwHash = hashPassword(password);
    const info = method === 'email'
      ? db.prepare('INSERT INTO users (name, email, role, password_hash) VALUES (?, ?, ?, ?)').run(cleanName, normId, cleanRole, pwHash)
      : db.prepare('INSERT INTO users (name, phone, role, password_hash) VALUES (?, ?, ?, ?)').run(cleanName, normId, cleanRole, pwHash);
    user = db.prepare('SELECT * FROM users WHERE id = ?').get(Number(info.lastInsertRowid));
  }

  const sess = createSession(db, user.id);
  const mergeResult = mergeGuestData(db, user.id, clientId);
  return { ok: true, user: sanitizeUser(user), ...sess, ...mergeResult };
}

function getSessionUser(db, token) {
  if (!token) return null;
  const nowIso = new Date().toISOString();
  const row = db.prepare(`
    SELECT u.*
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token = ? AND s.expires_at > ?
  `).get(token, nowIso) || null;
  return sanitizeUser(row);
}

function revokeSession(db, token) {
  if (!token) return;
  db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
}

module.exports = {
  requestOtp,
  verifyOtp,
  loginWithPassword,
  getSessionUser,
  revokeSession,
  mergeGuestData
};
