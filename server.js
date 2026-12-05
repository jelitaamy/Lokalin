const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');
const { getDb } = require('./db/database');
const { computeIsOpenNow } = require('./services/openStatus');
const { normalizeWaPhone, buildWaOrderMessage, buildWaUrl } = require('./services/whatsappMessage');
const { getCurationList, getCurationDetail, expirePromotions } = require('./services/curationEngine');
const { requestOtp, verifyOtp, loginWithPassword, getSessionUser, revokeSession, mergeGuestData } = require('./services/authService');
const { renderQrSvg } = require('./services/qrGenerator');

const DISTRICT_COORDS = {
  'Medan Amplas': [3.5392, 98.7115],
  'Medan Area': [3.5795, 98.7042],
  'Medan Barat': [3.6062, 98.6685],
  'Medan Baru': [3.5688, 98.6562],
  'Medan Belawan': [3.7785, 98.6836],
  'Medan Deli': [3.6584, 98.6689],
  'Medan Denai': [3.5692, 98.7204],
  'Medan Helvetia': [3.6054, 98.6348],
  'Medan Johor': [3.5322, 98.6651],
  'Medan Kota': [3.5852, 98.6889],
  'Medan Labuhan': [3.7138, 98.6815],
  'Medan Maimun': [3.5701, 98.6845],
  'Medan Marelan': [3.6945, 98.6495],
  'Medan Perjuangan': [3.6041, 98.6982],
  'Medan Petisah': [3.5917, 98.6624],
  'Medan Polonia': [3.5675, 98.6786],
  'Medan Selayang': [3.5535, 98.6345],
  'Medan Sunggal': [3.5835, 98.6275],
  'Medan Tembung': [3.6025, 98.7195],
  'Medan Timur': [3.6088, 98.6852],
  'Medan Tuntungan': [3.5236, 98.6152]
};

function getAuthUser(db, req) {
  const token = cleanStr((req.headers.authorization || '').replace(/^Bearer\s+/i, ''), 120);
  if (!token) return null;
  return getSessionUser(db, token);
}

function requireStoreOwner(db, req, umkmId) {
  const user = getAuthUser(db, req);
  if (!user) return { ok: false, status: 401, error: 'Silakan masuk terlebih dahulu sebagai Merchant.' };
  const store = db.prepare('SELECT id, owner_user_id FROM umkm WHERE id = ?').get(umkmId);
  if (!store) return { ok: false, status: 404, error: 'UMKM tidak ditemukan.' };
  if (Number(store.owner_user_id) !== Number(user.id)) {
    return { ok: false, status: 403, error: 'Anda tidak memiliki akses untuk mengelola toko ini.' };
  }
  return { ok: true, user, store };
}

const PORT = Number(process.env.PORT || 3000);
const PUBLIC_DIR = path.join(__dirname, 'public');
const UPLOAD_MENU_DIR = path.join(PUBLIC_DIR, 'uploads', 'menus');
const MAX_BODY_BYTES = 5 * 1024 * 1024; // 5 MB

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('Payload terlalu besar (maks 1MB)'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) return resolve({});
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf-8'));
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          return reject(Object.assign(new Error('Body JSON harus berupa object'), { status: 400 }));
        }
        resolve(parsed);
      } catch {
        reject(Object.assign(new Error('Format JSON tidak valid'), { status: 400 }));
      }
    });
    req.on('error', reject);
  });
}

function cleanStr(val, maxLen = 500) {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function slugify(name) {
  const base = cleanStr(name, 80)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'umkm';
  return `${base}-${Date.now().toString(36).slice(-4)}`;
}

function isValidTime(t) {
  return /^\d{2}:\d{2}$/.test(String(t || ''));
}

function validateAndCalcVoucher(db, rawCode, umkmId, subtotal) {
  const code = cleanStr(rawCode, 40).toUpperCase();
  if (!code) return { ok: false, error: 'Kode voucher kosong.' };
  const v = db.prepare('SELECT * FROM vouchers WHERE UPPER(code) = ? AND is_active = 1').get(code);
  if (!v) return { ok: false, error: `Voucher "${code}" tidak ditemukan atau tidak aktif.` };
  if (v.umkm_id != null && Number(v.umkm_id) !== Number(umkmId)) {
    return { ok: false, error: `Voucher "${code}" hanya berlaku untuk UMKM tertentu.` };
  }
  if (v.quota > 0 && v.used_count >= v.quota) {
    return { ok: false, error: `Kuota voucher "${code}" sudah habis.` };
  }
  const nowIso = new Date().toISOString();
  if (v.valid_from && nowIso < v.valid_from) {
    return { ok: false, error: `Voucher "${code}" belum berlaku.` };
  }
  if (v.valid_until && nowIso > v.valid_until) {
    return { ok: false, error: `Voucher "${code}" sudah kedaluwarsa.` };
  }
  if (subtotal < Number(v.min_order || 0)) {
    return { ok: false, error: `Minimal belanja Rp${Number(v.min_order).toLocaleString('id-ID')} untuk kode ${code}.` };
  }
  let discount = 0;
  if (v.discount_type === 'percent') {
    discount = Math.round((subtotal * Number(v.discount_value || 0)) / 100);
    if (Number(v.max_discount || 0) > 0) {
      discount = Math.min(discount, Number(v.max_discount));
    }
  } else {
    discount = Math.min(subtotal, Number(v.discount_value || 0));
  }
  return {
    ok: true,
    voucher: v,
    code: v.code,
    title: v.title,
    discount,
    total_estimate: Math.max(0, subtotal - discount)
  };
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return Number((R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(2));
}

function recalculateRating(db, umkmId) {
  const stats = db.prepare(`
    SELECT COUNT(*) AS cnt, COALESCE(AVG(rating), 4.8) AS avg_rating
    FROM reviews WHERE umkm_id = ?
  `).get(umkmId);
  const rounded = stats.cnt > 0 ? Number(Number(stats.avg_rating).toFixed(1)) : 4.8;
  db.prepare('UPDATE umkm SET rating = ?, review_count = ? WHERE id = ?')
    .run(rounded, stats.cnt, umkmId);
}

function parseMenuRow(row) {
  let variants = [];
  try {
    variants = JSON.parse(row.variants_json || '[]');
    if (!Array.isArray(variants)) variants = [];
  } catch {
    variants = [];
  }
  return {
    id: row.id,
    umkm_id: row.umkm_id,
    name: row.name,
    category: row.category,
    description: row.description,
    price: row.price,
    image_url: row.image_url || '',
    variants,
    emoji: row.emoji,
    is_bestseller: Boolean(row.is_bestseller),
    is_active: Boolean(row.is_active)
  };
}

function getUmkmDetail(db, id, clientId = 'guest') {
  const umkm = db.prepare('SELECT * FROM umkm WHERE id = ?').get(id);
  if (!umkm) return null;

  const menus = db.prepare('SELECT * FROM menus WHERE umkm_id = ? ORDER BY is_bestseller DESC, id ASC')
    .all(id).map(parseMenuRow);
  const schedules = db.prepare('SELECT * FROM schedules WHERE umkm_id = ? ORDER BY day_index ASC').all(id);
  const specialClosures = db.prepare('SELECT date, reason, is_closed FROM special_closures WHERE umkm_id = ? ORDER BY date ASC').all(id);
  const tags = db.prepare('SELECT kt.label FROM umkm_tags ut JOIN kebutuhan_tags kt ON kt.id = ut.tag_id WHERE ut.umkm_id = ?')
    .all(id).map((t) => t.label);
  const reviews = db.prepare('SELECT * FROM reviews WHERE umkm_id = ? ORDER BY id DESC').all(id);
  const vouchers = db.prepare('SELECT id, code, title, discount_type, discount_value, min_order, max_discount, quota, used_count, is_active FROM vouchers WHERE umkm_id = ? ORDER BY id DESC').all(id);
  const fav = db.prepare('SELECT 1 AS ok FROM favorites WHERE client_id = ? AND umkm_id = ?').get(clientId, id);

  return {
    ...umkm,
    tags,
    is_open_now: computeIsOpenNow(umkm.open_time, umkm.close_time, schedules, specialClosures),
    is_verified: Boolean(umkm.is_verified),
    is_featured: Boolean(umkm.is_featured),
    is_favorite: Boolean(fav),
    menus,
    schedules,
    special_closures: specialClosures,
    reviews,
    vouchers
  };
}

async function handleApi(req, res, urlObj) {
  const db = getDb();
  const pathname = urlObj.pathname;
  const method = req.method.toUpperCase();

  try {
    // Auth: Request OTP (WhatsApp / Email) with strict login vs register check
    if (method === 'POST' && pathname === '/api/auth/request-otp') {
      const body = await readJsonBody(req);
      const resOtp = requestOtp(db, {
        method: cleanStr(body.method || 'wa', 10),
        identifier: cleanStr(body.identifier || '', 120),
        purpose: cleanStr(body.purpose || 'login', 20),
        role: cleanStr(body.role || 'buyer', 20)
      });
      if (!resOtp.ok) return sendJson(res, resOtp.status || 400, resOtp);
      return sendJson(res, 200, { ok: true, data: resOtp });
    }

    // Auth: Password Login (DB-backed scrypt verification)
    if (method === 'POST' && pathname === '/api/auth/login') {
      const body = await readJsonBody(req);
      const resLogin = loginWithPassword(db, {
        method: cleanStr(body.method || 'wa', 10),
        identifier: cleanStr(body.identifier || '', 120),
        password: String(body.password || ''),
        role: cleanStr(body.role || 'buyer', 20),
        clientId: cleanStr(body.client_id || 'guest', 60)
      });
      if (!resLogin.ok) return sendJson(res, resLogin.status || 400, resLogin);
      return sendJson(res, 200, { ok: true, data: resLogin });
    }

    // Auth: Verify OTP & Create Session (+ merge guest favorites)
    if (method === 'POST' && pathname === '/api/auth/verify-otp') {
      const body = await readJsonBody(req);
      const resVerify = verifyOtp(db, {
        name: cleanStr(body.name || '', 80),
        method: cleanStr(body.method || 'wa', 10),
        identifier: cleanStr(body.identifier || '', 120),
        code: cleanStr(body.code || '', 10),
        password: String(body.password || ''),
        role: cleanStr(body.role || 'buyer', 20),
        purpose: cleanStr(body.purpose || 'login', 20),
        clientId: cleanStr(body.client_id || 'guest', 60)
      });
      if (!resVerify.ok) return sendJson(res, resVerify.status || 400, resVerify);
      return sendJson(res, 200, { ok: true, data: resVerify });
    }

    // Platform live stats for Landing Page
    if (method === 'GET' && pathname === '/api/stats') {
      const umkmCount = db.prepare('SELECT COUNT(*) AS cnt FROM umkm WHERE COALESCE(is_active, 1) = 1').get().cnt;
      const menuCount = db.prepare('SELECT COUNT(*) AS cnt FROM menus WHERE is_active = 1').get().cnt;
      const reviewCount = db.prepare('SELECT COUNT(*) AS cnt FROM reviews').get().cnt;
      const districtCount = db.prepare('SELECT COUNT(DISTINCT district) AS cnt FROM umkm WHERE COALESCE(is_active, 1) = 1').get().cnt;
      return sendJson(res, 200, {
        ok: true,
        data: {
          umkm_count: Number(umkmCount || 0),
          menu_count: Number(menuCount || 0),
          review_count: Number(reviewCount || 0),
          district_count: Number(districtCount || 0)
        }
      });
    }

    // Upload Menu Image (authenticated merchant)
    if (method === 'POST' && pathname === '/api/uploads/menu-image') {
      const user = getAuthUser(db, req);
      if (!user) return sendJson(res, 401, { ok: false, error: 'Silakan masuk sebagai Merchant terlebih dahulu.' });
      const body = await readJsonBody(req);
      const dataUrl = String(body.dataUrl || '');
      const m = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/);
      if (!m) {
        return sendJson(res, 400, { ok: false, error: 'Format gambar harus PNG, JPG, atau WEBP.' });
      }
      const ext = m[1] === 'jpeg' ? 'jpg' : m[1];
      const buf = Buffer.from(m[2], 'base64');
      if (buf.length > 3 * 1024 * 1024) {
        return sendJson(res, 400, { ok: false, error: 'Ukuran gambar maksimal 3 MB.' });
      }
      fs.mkdirSync(UPLOAD_MENU_DIR, { recursive: true });
      const filename = `menu-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
      fs.writeFileSync(path.join(UPLOAD_MENU_DIR, filename), buf);
      return sendJson(res, 201, { ok: true, data: { url: `/uploads/menus/${filename}` } });
    }

    // Merchant's own stores only (strict tenant isolation)
    if (method === 'GET' && pathname === '/api/merchant/stores') {
      const user = getAuthUser(db, req);
      if (!user) return sendJson(res, 401, { ok: false, error: 'Silakan masuk sebagai Merchant terlebih dahulu.' });
      const rows = db.prepare(`
        SELECT id, slug, name, category, district, is_verified, verification_status, package_tier, rating, review_count, views_count, catalog_views, wa_clicks
        FROM umkm
        WHERE owner_user_id = ? AND COALESCE(is_active, 1) = 1
        ORDER BY id DESC
      `).all(user.id);
      return sendJson(res, 200, {
        ok: true,
        data: rows.map((r) => ({ ...r, is_verified: Boolean(r.is_verified) }))
      });
    }

    // Merchant Multi-Branch Summary (Sultan comparison)
    if (method === 'GET' && pathname === '/api/merchant/branches-summary') {
      const user = getAuthUser(db, req);
      if (!user) return sendJson(res, 401, { ok: false, error: 'Silakan masuk sebagai Merchant terlebih dahulu.' });
      const rows = db.prepare(`
        SELECT u.id, u.name, u.district, u.package_tier, u.views_count, u.catalog_views, u.wa_clicks, u.rating, u.review_count,
               COUNT(o.id) AS orders_count,
               COALESCE(SUM(o.total_amount), 0) AS total_revenue
        FROM umkm u
        LEFT JOIN wa_orders o ON o.umkm_id = u.id
        WHERE u.owner_user_id = ? AND COALESCE(u.is_active, 1) = 1
        GROUP BY u.id
        ORDER BY total_revenue DESC, orders_count DESC, u.wa_clicks DESC, u.views_count DESC, u.id DESC
      `).all(user.id);
      return sendJson(res, 200, { ok: true, data: rows });
    }

    // Auth: Current Session User
    if (method === 'GET' && pathname === '/api/auth/me') {
      const token = cleanStr((req.headers.authorization || '').replace(/^Bearer\s+/i, ''), 120);
      const user = getSessionUser(db, token);
      return sendJson(res, 200, { ok: true, data: user });
    }

    // Auth: Update Role
    if (method === 'PATCH' && pathname === '/api/auth/role') {
      const body = await readJsonBody(req);
      const token = cleanStr((req.headers.authorization || '').replace(/^Bearer\s+/i, '') || body.token || '', 120);
      const user = getSessionUser(db, token);
      if (!user) return sendJson(res, 401, { ok: false, error: 'Sesi tidak valid.' });
      const role = body.role === 'mitra' ? 'mitra' : 'buyer';
      db.prepare('UPDATE users SET role = ? WHERE id = ?').run(role, user.id);
      return sendJson(res, 200, { ok: true, data: { ...user, role } });
    }

    // Auth: Merge Guest Data
    if (method === 'POST' && pathname === '/api/auth/merge-guest') {
      const body = await readJsonBody(req);
      const token = cleanStr((req.headers.authorization || '').replace(/^Bearer\s+/i, '') || body.token || '', 120);
      const user = getSessionUser(db, token);
      if (!user) return sendJson(res, 401, { ok: false, error: 'Sesi tidak valid.' });
      const merged = mergeGuestData(db, user.id, cleanStr(body.client_id || 'guest', 60));
      return sendJson(res, 200, { ok: true, data: merged });
    }

    // Auth: Logout
    if (method === 'POST' && pathname === '/api/auth/logout') {
      const body = await readJsonBody(req).catch(() => ({}));
      const token = cleanStr((req.headers.authorization || '').replace(/^Bearer\s+/i, '') || body.token || '', 120);
      revokeSession(db, token);
      return sendJson(res, 200, { ok: true });
    }

    // Job: Expire overdue promo packages
    if (method === 'POST' && pathname === '/api/jobs/expire-promos') {
      const expiredCount = expirePromotions(db);
      return sendJson(res, 200, { ok: true, expired_count: expiredCount });
    }

    // List Promo Packages
    if (method === 'GET' && pathname === '/api/promo-packages') {
      const rows = db.prepare('SELECT * FROM promo_packages WHERE is_active = 1 ORDER BY sort_order ASC').all();
      const data = rows.map((r) => {
        let benefits = [];
        try { benefits = JSON.parse(r.benefits_json || '[]'); } catch { benefits = []; }
        return { ...r, benefits };
      });
      return sendJson(res, 200, { ok: true, data });
    }

    // Initiate Promo Package Payment
    if (method === 'POST' && pathname === '/api/promo/checkout') {
      const body = await readJsonBody(req);
      const umkmId = Number(body.umkm_id);
      const own = requireStoreOwner(db, req, umkmId);
      if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });

      const packageCode = cleanStr(body.package_code || '', 30);
      const payMethod = cleanStr(body.method || 'QRIS', 30);

      const pkg = db.prepare('SELECT * FROM promo_packages WHERE code = ? AND is_active = 1').get(packageCode);
      if (!pkg) return sendJson(res, 404, { ok: false, error: 'Paket promosi tidak ditemukan.' });

      const TIER_RANK = { dasar: 0, naik_kelas: 1, sultan: 2 };
      const curStore = db.prepare('SELECT package_tier FROM umkm WHERE id = ?').get(umkmId);
      const currentTier = curStore?.package_tier || 'dasar';
      if (pkg.code === 'boost_3d') {
        if (currentTier !== 'dasar') {
          return sendJson(res, 400, { ok: false, error: 'Boost Akhir Pekan khusus untuk toko paket Dasar.' });
        }
      } else if ((TIER_RANK[pkg.code] ?? 0) <= (TIER_RANK[currentTier] ?? 0)) {
        return sendJson(res, 400, { ok: false, error: 'Tidak dapat memilih paket yang sama atau lebih rendah dari paket aktif saat ini.' });
      }

      const subInfo = db.prepare(`
        INSERT INTO promo_subscriptions (umkm_id, package_id, status, price_paid)
        VALUES (?, ?, 'pending', ?)
      `).run(umkmId, pkg.id, pkg.price);
      const subscriptionId = Number(subInfo.lastInsertRowid);

      const gatewayRef = `LKL-${umkmId}-${Date.now().toString(36).toUpperCase()}`;
      db.prepare(`
        INSERT INTO payments (subscription_id, gateway, gateway_ref, method, amount, status)
        VALUES (?, 'midtrans_snap', ?, ?, ?, 'pending')
      `).run(subscriptionId, gatewayRef, payMethod, pkg.price);

      return sendJson(res, 201, {
        ok: true,
        data: {
          subscription_id: subscriptionId,
          gateway_ref: gatewayRef,
          package_code: pkg.code,
          package_name: pkg.name,
          amount: pkg.price,
          method: payMethod,
          status: 'pending'
        }
      });
    }

    // Payment Webhook (auto-activate promo package)
    if (method === 'POST' && pathname === '/api/promo/webhook') {
      const body = await readJsonBody(req);
      const gatewayRef = cleanStr(body.gateway_ref || '', 80);
      const status = cleanStr(body.status || 'paid', 20);
      const payment = db.prepare('SELECT * FROM payments WHERE gateway_ref = ?').get(gatewayRef);
      if (!payment) return sendJson(res, 404, { ok: false, error: 'Transaksi pembayaran tidak ditemukan.' });

      if (status === 'paid' || status === 'settlement') {
        const now = new Date();
        const sub = db.prepare(`
          SELECT s.*, p.code AS package_code, p.duration_days
          FROM promo_subscriptions s
          JOIN promo_packages p ON p.id = s.package_id
          WHERE s.id = ?
        `).get(payment.subscription_id);

        const expiresAt = new Date(now.getTime() + Number(sub.duration_days || 30) * 86400000).toISOString();
        db.prepare("UPDATE payments SET status = 'paid', paid_at = ? WHERE id = ?").run(now.toISOString(), payment.id);
        db.prepare("UPDATE promo_subscriptions SET status = 'active', started_at = ?, expires_at = ? WHERE id = ?").run(now.toISOString(), expiresAt, sub.id);
        const targetStore = db.prepare('SELECT owner_user_id FROM umkm WHERE id = ?').get(sub.umkm_id);
        if (sub.package_code === 'boost_3d') {
          db.prepare('UPDATE umkm SET is_featured = 1, featured_until = ? WHERE id = ?').run(expiresAt, sub.umkm_id);
        } else if (targetStore?.owner_user_id) {
          db.prepare('UPDATE umkm SET package_tier = ?, is_featured = ?, featured_until = ? WHERE owner_user_id = ?')
            .run(sub.package_code, sub.package_code === 'dasar' ? 0 : 1, expiresAt, targetStore.owner_user_id);
        } else {
          db.prepare('UPDATE umkm SET package_tier = ?, is_featured = ?, featured_until = ? WHERE id = ?')
            .run(sub.package_code, sub.package_code === 'dasar' ? 0 : 1, expiresAt, sub.umkm_id);
        }

        return sendJson(res, 200, { ok: true, status: 'paid', package_tier: sub.package_code, expires_at: expiresAt });
      }

      db.prepare('UPDATE payments SET status = ? WHERE id = ?').run(status, payment.id);
      return sendJson(res, 200, { ok: true, status });
    }

    // List Thematic Curations
    if (method === 'GET' && pathname === '/api/curations') {
      return sendJson(res, 200, { ok: true, data: getCurationList(db) });
    }

    // Detail Thematic Curation (auto-ranked from data + sponsor slot)
    const curMatch = pathname.match(/^\/api\/curations\/([a-z0-9-]+)$/);
    if (method === 'GET' && curMatch) {
      const clientId = cleanStr(urlObj.searchParams.get('clientId') || 'guest', 60) || 'guest';
      const data = getCurationDetail(db, curMatch[1], clientId);
      if (!data) return sendJson(res, 404, { ok: false, error: 'Halaman kurasi tidak ditemukan.' });
      return sendJson(res, 200, { ok: true, data });
    }

    // Health check
    if (method === 'GET' && pathname === '/api/health') {
      const counts = db.prepare('SELECT COUNT(*) AS umkm_count FROM umkm').get();
      return sendJson(res, 200, { ok: true, status: 'healthy', ...counts });
    }

    // Featured UMKM list
    if (method === 'GET' && pathname === '/api/umkm/featured') {
      const clientId = cleanStr(urlObj.searchParams.get('clientId') || 'guest', 60) || 'guest';
      const rows = db.prepare(`
        SELECT u.*,
          (SELECT COUNT(*) FROM menus m WHERE m.umkm_id = u.id AND m.is_active = 1) AS active_menu_count,
          EXISTS(SELECT 1 FROM favorites f WHERE f.umkm_id = u.id AND f.client_id = ?) AS is_favorite
        FROM umkm u
        WHERE COALESCE(u.is_active, 1) = 1 AND u.is_featured = 1
        ORDER BY u.rating DESC, u.views_count DESC
      `).all(clientId);

      const tagsStmt = db.prepare('SELECT kt.label FROM umkm_tags ut JOIN kebutuhan_tags kt ON kt.id = ut.tag_id WHERE ut.umkm_id = ?');
      const schedStmt = db.prepare('SELECT day_index, day_name, is_open, open_time, close_time FROM schedules WHERE umkm_id = ?');
      const closureStmt = db.prepare('SELECT date, reason, is_closed FROM special_closures WHERE umkm_id = ?');

      const data = rows.map((r) => ({
        ...r,
        tags: tagsStmt.all(r.id).map((t) => t.label),
        is_open_now: computeIsOpenNow(r.open_time, r.close_time, schedStmt.all(r.id), closureStmt.all(r.id)),
        is_verified: Boolean(r.is_verified),
        is_featured: true,
        is_favorite: Boolean(r.is_favorite)
      }));

      return sendJson(res, 200, { ok: true, data });
    }

    // Nearby / Radar UMKM list
    if (method === 'GET' && pathname === '/api/umkm/nearby') {
      const lat = Number(urlObj.searchParams.get('lat') || 3.5896);
      const lng = Number(urlObj.searchParams.get('lng') || 98.6738);
      const radiusKm = Math.max(0.5, Math.min(50, Number(urlObj.searchParams.get('radiusKm') || 15)));
      const openOnly = urlObj.searchParams.get('openOnly') === '1';
      const clientId = cleanStr(urlObj.searchParams.get('clientId') || 'guest', 60) || 'guest';

      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        return sendJson(res, 400, { ok: false, error: 'Koordinat lat/lng tidak valid.' });
      }

      const rows = db.prepare(`
        SELECT u.*,
          (SELECT COUNT(*) FROM menus m WHERE m.umkm_id = u.id AND m.is_active = 1) AS active_menu_count,
          EXISTS(SELECT 1 FROM favorites f WHERE f.umkm_id = u.id AND f.client_id = ?) AS is_favorite
        FROM umkm u
        WHERE COALESCE(u.is_active, 1) = 1
      `).all(clientId);

      const tagsStmt = db.prepare('SELECT kt.label FROM umkm_tags ut JOIN kebutuhan_tags kt ON kt.id = ut.tag_id WHERE ut.umkm_id = ?');
      const schedStmt = db.prepare('SELECT day_index, day_name, is_open, open_time, close_time FROM schedules WHERE umkm_id = ?');
      const closureStmt = db.prepare('SELECT date, reason, is_closed FROM special_closures WHERE umkm_id = ?');

      let data = rows
        .map((r) => {
          const rLat = r.lat != null ? Number(r.lat) : 3.5896;
          const rLng = r.lng != null ? Number(r.lng) : 98.6738;
          const dist = haversineKm(lat, lng, rLat, rLng);
          return {
            ...r,
            lat: rLat,
            lng: rLng,
            distance_km: dist,
            tags: tagsStmt.all(r.id).map((t) => t.label),
            is_open_now: computeIsOpenNow(r.open_time, r.close_time, schedStmt.all(r.id), closureStmt.all(r.id)),
            is_verified: Boolean(r.is_verified),
            is_featured: Boolean(r.is_featured),
            is_favorite: Boolean(r.is_favorite)
          };
        })
        .filter((u) => u.distance_km <= radiusKm);

      if (openOnly) {
        data = data.filter((u) => u.is_open_now);
      }
      data.sort((a, b) => a.distance_km - b.distance_km);

      return sendJson(res, 200, { ok: true, center: { lat, lng }, radiusKm, data });
    }

    // List UMKM
    if (method === 'GET' && pathname === '/api/umkm') {
      const q = cleanStr(urlObj.searchParams.get('q') || '', 100).toLowerCase();
      const category = cleanStr(urlObj.searchParams.get('category') || '', 60);
      const district = cleanStr(urlObj.searchParams.get('district') || '', 60);
      const needTag = cleanStr(urlObj.searchParams.get('needTag') || urlObj.searchParams.get('tag') || '', 60);
      const featured = urlObj.searchParams.get('featured');
      const openOnly = urlObj.searchParams.get('openOnly') === '1';
      const sort = cleanStr(urlObj.searchParams.get('sort') || '', 30);
      const latParam = Number(urlObj.searchParams.get('lat'));
      const lngParam = Number(urlObj.searchParams.get('lng'));
      const hasUserCoords = Number.isFinite(latParam) && Number.isFinite(lngParam) && urlObj.searchParams.has('lat');
      const clientId = cleanStr(urlObj.searchParams.get('clientId') || 'guest', 60) || 'guest';

      const conditions = ['COALESCE(u.is_active, 1) = 1'];
      const params = [];

      if (q) {
        conditions.push(`(LOWER(u.name) LIKE ? OR LOWER(u.description) LIKE ? OR LOWER(u.category) LIKE ? OR LOWER(u.district) LIKE ? OR EXISTS (SELECT 1 FROM menus m WHERE m.umkm_id = u.id AND m.is_active = 1 AND LOWER(m.name) LIKE ?))`);
        const like = `%${q}%`;
        params.push(like, like, like, like, like);
      }
      if (category && category !== 'Semua') {
        conditions.push('u.category = ?');
        params.push(category);
      }
      if (district && district !== 'Semua Lokasi') {
        conditions.push('u.district = ?');
        params.push(district);
      }
      if (featured === '1') {
        conditions.push('u.is_featured = 1');
      }
      if (needTag && needTag !== 'Semua') {
        conditions.push(`EXISTS (SELECT 1 FROM umkm_tags ut JOIN kebutuhan_tags kt ON kt.id = ut.tag_id WHERE ut.umkm_id = u.id AND (kt.label = ? OR kt.slug = ?))`);
        params.push(needTag, needTag.toLowerCase());
      }

      const whereSql = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
      const rows = db.prepare(`
        SELECT u.*,
          (SELECT COUNT(*) FROM menus m WHERE m.umkm_id = u.id AND m.is_active = 1) AS active_menu_count,
          EXISTS(SELECT 1 FROM favorites f WHERE f.umkm_id = u.id AND f.client_id = ?) AS is_favorite
        FROM umkm u
        ${whereSql}
        ORDER BY u.is_featured DESC, u.rating DESC, u.views_count DESC
      `).all(clientId, ...params);

      const tagsStmt = db.prepare('SELECT kt.label FROM umkm_tags ut JOIN kebutuhan_tags kt ON kt.id = ut.tag_id WHERE ut.umkm_id = ?');
      const schedStmt = db.prepare('SELECT day_index, day_name, is_open, open_time, close_time FROM schedules WHERE umkm_id = ?');
      const closureStmt = db.prepare('SELECT date, reason, is_closed FROM special_closures WHERE umkm_id = ?');
      const voucherStmt = db.prepare('SELECT id, code, title, discount_type, discount_value, min_order FROM vouchers WHERE umkm_id = ? AND is_active = 1 ORDER BY id DESC');

      let data = rows.map((r) => {
        const tags = tagsStmt.all(r.id).map((t) => t.label);
        const schedules = schedStmt.all(r.id);
        const specialClosures = closureStmt.all(r.id);
        const vouchers = voucherStmt.all(r.id);
        const isOpenNow = computeIsOpenNow(r.open_time, r.close_time, schedules, specialClosures);
        const distanceKm = hasUserCoords && r.lat != null && r.lng != null
          ? haversineKm(latParam, lngParam, Number(r.lat), Number(r.lng))
          : null;
        return {
          ...r,
          tags,
          vouchers,
          is_open_now: isOpenNow,
          distance_km: distanceKm,
          is_verified: Boolean(r.is_verified),
          is_featured: Boolean(r.is_featured),
          is_favorite: Boolean(r.is_favorite)
        };
      });

      if (openOnly) {
        data = data.filter((u) => u.is_open_now);
      }
      if (sort === 'nearby' && hasUserCoords) {
        data.sort((a, b) => (a.distance_km ?? 9999) - (b.distance_km ?? 9999));
      }

      return sendJson(res, 200, { ok: true, data });
    }

    // Create new UMKM (Mitra registration - requires authenticated session)
    if (method === 'POST' && pathname === '/api/umkm') {
      const user = getAuthUser(db, req);
      if (!user) {
        return sendJson(res, 401, { ok: false, error: 'Verifikasi akun dengan OTP terlebih dahulu sebelum mendaftarkan merchant.' });
      }
      // Enforce branch/store quota by merchant's highest active package tier
      const TIER_RANK = { dasar: 0, naik_kelas: 1, sultan: 2 };
      const TIER_MAX_STORES = { dasar: 1, naik_kelas: 3, sultan: 5 };
      const existingStores = db.prepare('SELECT id, package_tier FROM umkm WHERE owner_user_id = ?').all(user.id);
      let highestTier = 'dasar';
      for (const st of existingStores) {
        const t = st.package_tier || 'dasar';
        if ((TIER_RANK[t] ?? 0) > (TIER_RANK[highestTier] ?? 0)) highestTier = t;
      }
      const maxStores = TIER_MAX_STORES[highestTier] ?? 1;
      if (existingStores.length >= maxStores) {
        const msg = highestTier === 'dasar'
          ? 'Paket Dasar (Gratis) hanya mendukung 1 toko. Upgrade ke Usaha Naik Kelas (maks. 3 toko) atau Eksklusif Sultan (maks. 5 toko) untuk menambah cabang.'
          : highestTier === 'naik_kelas'
            ? 'Batas paket Usaha Naik Kelas (maksimal 3 toko termasuk cabang) sudah tercapai. Upgrade ke Eksklusif Sultan untuk hingga 5 toko.'
            : 'Batas maksimal paket Eksklusif Sultan (5 toko termasuk cabang) sudah tercapai.';
        return sendJson(res, 403, { ok: false, error: msg });
      }
      const assignedTier = existingStores.length > 0 ? highestTier : 'dasar';
      const body = await readJsonBody(req);
      const name = cleanStr(body.name, 100);
      const category = cleanStr(body.category, 60);
      const district = cleanStr(body.district, 60);
      const address = cleanStr(body.address, 200);
      const landmark = cleanStr(body.landmark, 120);
      const description = cleanStr(body.description, 400);
      const story = cleanStr(body.story, 800) || description;
      const whatsapp = normalizeWaPhone(body.whatsapp);
      const openTime = isValidTime(body.open_time) ? body.open_time : '08:00';
      const closeTime = isValidTime(body.close_time) ? body.close_time : '21:00';
      const emoji = cleanStr(body.emoji, 8) || '🏪';

      if (!name || !category || !district || !address || !description || whatsapp.length < 10) {
        return sendJson(res, 400, { ok: false, error: 'Lengkapi nama usaha, kategori, kecamatan, alamat, deskripsi, dan nomor WhatsApp valid.' });
      }

      const [baseLat, baseLng] = DISTRICT_COORDS[district] || [3.5896, 98.6738];
      const jitter = (Date.now() % 7) - 3;
      const lat = Number((baseLat + jitter * 0.0022).toFixed(6));
      const lng = Number((baseLng + ((jitter * 2) % 5) * 0.0022).toFixed(6));

      const slug = slugify(name);
      const info = db.prepare(`
        INSERT INTO umkm (
          slug, name, category, district, address, landmark, description, story,
          whatsapp, phone, open_time, close_time, is_verified, verification_status,
          is_featured, package_tier, price_range, rating, review_count, lat, lng, emoji, owner_user_id
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'verified', ?, ?, 'Mulai Rp15.000', 0, 0, ?, ?, ?, ?)
      `).run(slug, name, category, district, address, landmark, description, story, whatsapp, whatsapp, openTime, closeTime, assignedTier === 'dasar' ? 0 : 1, assignedTier, lat, lng, emoji, user.id);

      const umkmId = Number(info.lastInsertRowid);
      db.prepare("UPDATE users SET role = 'mitra' WHERE id = ?").run(user.id);

      const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
      const insSched = db.prepare('INSERT INTO schedules (umkm_id, day_index, day_name, is_open, open_time, close_time) VALUES (?, ?, ?, 1, ?, ?)');
      for (let i = 0; i < days.length; i++) {
        insSched.run(umkmId, i, days[i], openTime, closeTime);
      }

      // Auto-assign relevant need tags
      const tagRows = db.prepare('SELECT id, label FROM kebutuhan_tags').all();
      const tagByLabel = Object.fromEntries(tagRows.map((t) => [t.label, t.id]));
      const insTag = db.prepare('INSERT OR IGNORE INTO umkm_tags (umkm_id, tag_id) VALUES (?, ?)');
      if (tagByLabel['Halal']) insTag.run(umkmId, tagByLabel['Halal']);
      if (openTime <= '08:00' && tagByLabel['Sarapan Pagi']) insTag.run(umkmId, tagByLabel['Sarapan Pagi']);
      if (category === 'Kedai Kopi' && tagByLabel['Nugas / Wi-Fi']) insTag.run(umkmId, tagByLabel['Nugas / Wi-Fi']);
      if (category === 'Oleh-Oleh' && tagByLabel['Oleh-Oleh Bandara']) insTag.run(umkmId, tagByLabel['Oleh-Oleh Bandara']);
      if ((district === 'Medan Baru' || district === 'Medan Selayang') && tagByLabel['Ramah Mahasiswa']) {
        insTag.run(umkmId, tagByLabel['Ramah Mahasiswa']);
      }

      // Optional initial menu item if provided
      if (body.initial_menu_name && Number(body.initial_menu_price) >= 0) {
        db.prepare('INSERT INTO menus (umkm_id, name, category, description, price, variants_json, emoji, is_bestseller, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, 1, 1)')
          .run(umkmId, cleanStr(body.initial_menu_name, 80), category, 'Menu unggulan usaha', Math.round(Number(body.initial_menu_price)), '["Original"]', emoji);
      }

      return sendJson(res, 201, { ok: true, data: getUmkmDetail(db, umkmId) });
    }

    // Match /api/umkm/:id routes
    const umkmMatch = pathname.match(/^\/api\/umkm\/(\d+)(?:\/([a-z-]+))?$/);
    if (umkmMatch) {
      const umkmId = Number(umkmMatch[1]);
      const sub = umkmMatch[2] || '';
      const exists = db.prepare('SELECT id, name, whatsapp FROM umkm WHERE id = ?').get(umkmId);
      if (!exists) return sendJson(res, 404, { ok: false, error: 'UMKM tidak ditemukan' });

      if (method === 'GET' && !sub) {
        const noTrack = urlObj.searchParams.get('noTrack') === '1';
        const clientId = cleanStr(urlObj.searchParams.get('clientId') || 'guest', 60) || 'guest';
        if (!noTrack) {
          db.prepare('UPDATE umkm SET views_count = views_count + 1, catalog_views = catalog_views + 1 WHERE id = ?').run(umkmId);
        }
        return sendJson(res, 200, { ok: true, data: getUmkmDetail(db, umkmId, clientId) });
      }

      if (method === 'PATCH' && !sub) {
        const own = requireStoreOwner(db, req, umkmId);
        if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });

        const body = await readJsonBody(req);
        const current = db.prepare('SELECT * FROM umkm WHERE id = ?').get(umkmId);
        if (!current) return sendJson(res, 404, { ok: false, error: 'UMKM tidak ditemukan' });

        const name = body.name !== undefined ? cleanStr(body.name, 80) : current.name;
        const category = body.category !== undefined ? cleanStr(body.category, 40) : current.category;
        const district = body.district !== undefined ? cleanStr(body.district, 60) : current.district;
        const address = body.address !== undefined ? cleanStr(body.address, 200) : current.address;
        const landmark = body.landmark !== undefined ? cleanStr(body.landmark, 120) : (current.landmark || '');
        const description = body.description !== undefined ? cleanStr(body.description, 400) : current.description;
        const story = body.story !== undefined ? cleanStr(body.story, 800) : (current.story || '');
        const whatsapp = body.whatsapp !== undefined ? normalizeWaPhone(body.whatsapp) : current.whatsapp;
        const phone = body.phone !== undefined ? normalizeWaPhone(body.phone) : (current.phone || whatsapp);
        const priceRange = body.price_range !== undefined ? cleanStr(body.price_range, 40) : (current.price_range || 'Rp15.000 – Rp45.000');
        const imageUrl = body.image_url !== undefined ? cleanStr(body.image_url, 260) : (current.image_url || '');

        if (!name || !category || !district || !address || !description || whatsapp.length < 10) {
          return sendJson(res, 400, { ok: false, error: 'Lengkapi nama toko, kategori, kecamatan, alamat, deskripsi, dan WhatsApp kasir minimal 10 digit' });
        }

        let lat = current.lat;
        let lng = current.lng;
        if (district !== current.district || lat == null || lng == null) {
          const [baseLat, baseLng] = DISTRICT_COORDS[district] || [3.5896, 98.6738];
          lat = Number((baseLat + ((Math.random() - 0.5) * 0.012)).toFixed(5));
          lng = Number((baseLng + ((Math.random() - 0.5) * 0.012)).toFixed(5));
        }

        db.prepare(`
          UPDATE umkm
          SET name = ?, category = ?, district = ?, address = ?, landmark = ?,
              description = ?, story = ?, whatsapp = ?, phone = ?, price_range = ?,
              image_url = ?, lat = ?, lng = ?
          WHERE id = ?
        `).run(
          name, category, district, address, landmark,
          description, story, whatsapp, phone, priceRange,
          imageUrl, lat, lng, umkmId
        );

        return sendJson(res, 200, { ok: true, data: getUmkmDetail(db, umkmId) });
      }

      if (method === 'GET' && sub === 'insights') {
        const own = requireStoreOwner(db, req, umkmId);
        if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });

        const uRow = db.prepare('SELECT package_tier, district, views_count FROM umkm WHERE id = ?').get(umkmId);
        const isPaid = uRow && (uRow.package_tier === 'naik_kelas' || uRow.package_tier === 'sultan');
        if (!isPaid) {
          return sendJson(res, 200, { ok: true, locked: true, message: 'Upgrade ke Usaha Naik Kelas atau Eksklusif Sultan untuk membuka Insight.' });
        }
        const topMenus = db.prepare('SELECT id, name, price, is_bestseller FROM menus WHERE umkm_id = ? AND is_active = 1 ORDER BY is_bestseller DESC, id ASC LIMIT 3').all(umkmId);
        const originRows = db.prepare("SELECT origin_kecamatan AS kecamatan, COUNT(*) AS cnt FROM umkm_events WHERE umkm_id = ? AND origin_kecamatan != '' GROUP BY origin_kecamatan ORDER BY cnt DESC LIMIT 3").all(umkmId);
        const orders = db.prepare('SELECT client_id, delivery_method, pickup_time, voucher_code, total_amount, items_json, created_at FROM wa_orders WHERE umkm_id = ?').all(umkmId);
        const eventTimes = db.prepare('SELECT created_at FROM umkm_events WHERE umkm_id = ?').all(umkmId);
        const voucherAgg = db.prepare('SELECT COALESCE(SUM(used_count), 0) AS total_used FROM vouchers WHERE umkm_id = ?').get(umkmId);

        const ordersCount = orders.length;
        const totalRev = orders.reduce((s, o) => s + Number(o.total_amount || 0), 0);
        const avgOrderValue = ordersCount > 0 ? Math.round(totalRev / ordersCount) : 0;
        const pickupCount = orders.filter((o) => String(o.delivery_method || '').toLowerCase().includes('ambil')).length;
        const pickupPct = ordersCount > 0 ? Math.round((pickupCount / ordersCount) * 100) : 0;
        const deliveryPct = ordersCount > 0 ? (100 - pickupPct) : 0;

        const itemTotals = {};
        const clientCounts = {};
        for (const o of orders) {
          if (o.client_id && o.client_id !== 'guest' && o.client_id !== 'demo-seed') {
            clientCounts[o.client_id] = (clientCounts[o.client_id] || 0) + 1;
          }
          try {
            const arr = JSON.parse(o.items_json || '[]');
            for (const it of arr) {
              const nm = String(it.name || '').trim();
              if (!nm) continue;
              itemTotals[nm] = (itemTotals[nm] || 0) + Number(it.qty || 1);
            }
          } catch {}
        }
        const topOrderedMenus = Object.entries(itemTotals)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3)
          .map(([name, qty]) => ({ name, qty }));
        const repeatBuyers = Object.values(clientCounts).filter((c) => c > 1).length;
        const topKec = originRows.length > 0
          ? originRows
          : (Number(uRow.views_count || 0) > 0 ? [{ kecamatan: uRow.district, cnt: Number(uRow.views_count) }] : []);
        const hasTraffic = Number(uRow.views_count || 0) > 0 || ordersCount > 0;

        // Build 6 3-hour WIB buckets (06-09, 09-12, 12-15, 15-18, 18-21, 21-24)
        const bucketLabels = ['06–09', '09–12', '12–15', '15–18', '18–21', '21–24'];
        const bucketCounts = [0, 0, 0, 0, 0, 0];
        const addHour = (h, weight = 1) => {
          if (!Number.isFinite(h)) return;
          if (h >= 6 && h < 9) bucketCounts[0] += weight;
          else if (h >= 9 && h < 12) bucketCounts[1] += weight;
          else if (h >= 12 && h < 15) bucketCounts[2] += weight;
          else if (h >= 15 && h < 18) bucketCounts[3] += weight;
          else if (h >= 18 && h < 21) bucketCounts[4] += weight;
          else if (h >= 21 || h < 6) bucketCounts[5] += weight;
        };
        for (const o of orders) {
          const m = String(o.pickup_time || '').match(/(\d{1,2})[.:](\d{2})/);
          if (m) addHour(Number(m[1]), 2);
          else if (o.created_at) {
            const d = new Date(String(o.created_at).replace(' ', 'T') + 'Z');
            if (!Number.isNaN(d.getTime())) addHour((d.getUTCHours() + 7) % 24, 2);
          }
        }
        for (const ev of eventTimes) {
          if (ev.created_at) {
            const d = new Date(String(ev.created_at).replace(' ', 'T') + 'Z');
            if (!Number.isNaN(d.getTime())) addHour((d.getUTCHours() + 7) % 24, 1);
          }
        }
        const rawSum = bucketCounts.reduce((a, b) => a + b, 0);
        if (hasTraffic && rawSum < 12) {
          const viewsBase = Math.max(10, Math.round(Number(uRow.views_count || 20) * 0.04));
          const shape = [0.08, 0.18, 0.28, 0.16, 0.24, 0.06];
          for (let i = 0; i < 6; i++) bucketCounts[i] += Math.round(viewsBase * shape[i]);
        }
        const hourlyBuckets = bucketLabels.map((label, i) => ({ label, count: bucketCounts[i] }));
        const peakBucket = [...hourlyBuckets].sort((a, b) => b.count - a.count)[0];
        const peakHoursList = hasTraffic && peakBucket
          ? [`${peakBucket.label.replace('–', '.00 – ')}.00 WIB`]
          : [];

        let actionTip = 'Bagikan link bio toko agar pembeli mulai melihat menu Anda.';
        if (avgOrderValue > 0) {
          const nextTarget = Math.ceil((avgOrderValue * 1.15) / 5000) * 5000;
          actionTip = `Rata-rata belanja Rp${avgOrderValue.toLocaleString('id-ID')}. Pasang voucher minimal Rp${nextTarget.toLocaleString('id-ID')} untuk menaikkan nilai transaksi.`;
        } else if (hasTraffic) {
          actionTip = `Peminat terbanyak dari ${topKec[0]?.kecamatan || uRow.district}. Aktifkan voucher toko untuk mendorong klik ke order WhatsApp.`;
        }

        return sendJson(res, 200, {
          ok: true,
          locked: false,
          data: {
            has_data: hasTraffic,
            top_menus: topMenus,
            top_ordered_menus: topOrderedMenus,
            avg_order_value: avgOrderValue,
            pickup_pct: pickupPct,
            delivery_pct: deliveryPct,
            orders_count: ordersCount,
            voucher_used_total: Number(voucherAgg?.total_used || 0),
            repeat_buyers: repeatBuyers,
            action_tip: actionTip,
            hourly_buckets: hourlyBuckets,
            peak_hours: peakHoursList,
            top_kecamatan: topKec
          }
        });
      }

      if (method === 'GET' && sub === 'promo-status') {
        const uRow = db.prepare('SELECT id, package_tier, is_featured, featured_until FROM umkm WHERE id = ?').get(umkmId);
        const latestSub = db.prepare(`
          SELECT s.*, p.code AS package_code, p.name AS package_name
          FROM promo_subscriptions s
          JOIN promo_packages p ON p.id = s.package_id
          WHERE s.umkm_id = ?
          ORDER BY s.id DESC LIMIT 1
        `).get(umkmId);
        return sendJson(res, 200, {
          ok: true,
          data: {
            umkm_id: umkmId,
            package_tier: uRow.package_tier,
            is_featured: Boolean(uRow.is_featured),
            featured_until: uRow.featured_until,
            latest_subscription: latestSub || null
          }
        });
      }

      if (method === 'GET' && sub === 'qrcode') {
        const download = urlObj.searchParams.get('download') === '1';
        const origin = `http://${req.headers.host || `localhost:${PORT}`}`;
        const storeUrl = `${origin}/#umkm/${umkmId}`;
        const svg = renderQrSvg(storeUrl, '#2F4366', '#FFFFFF');
        const headers = { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'no-store' };
        if (download) headers['Content-Disposition'] = `attachment; filename="qr-umkm-${umkmId}.svg"`;
        res.writeHead(200, headers);
        return res.end(svg);
      }

      if (method === 'GET' && sub === 'metrics') {
        const own = requireStoreOwner(db, req, umkmId);
        if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });

        const uRow = db.prepare('SELECT views_count, catalog_views, wa_clicks, rating, review_count, description, story FROM umkm WHERE id = ?').get(umkmId);
        const orderRow = db.prepare('SELECT COUNT(*) AS cnt, COALESCE(SUM(total_amount), 0) AS rev FROM wa_orders WHERE umkm_id = ?').get(umkmId);
        const orderCnt = orderRow.cnt;
        const totalRevenue = Number(orderRow.rev || 0);
        const menuRows = db.prepare('SELECT is_active, image_url FROM menus WHERE umkm_id = ?').all(umkmId);
        const schedOpenCnt = db.prepare('SELECT COUNT(*) AS cnt FROM schedules WHERE umkm_id = ? AND is_open = 1').get(umkmId).cnt;
        const unrepliedCnt = db.prepare("SELECT COUNT(*) AS cnt FROM reviews WHERE umkm_id = ? AND (reply IS NULL OR reply = '')").get(umkmId).cnt;

        const totalMenus = menuRows.length;
        const activeMenus = menuRows.filter((m) => Number(m.is_active) === 1).length;
        const photoMenus = menuRows.filter((m) => Boolean(m.image_url)).length;

        let healthScore = 20; // base active store
        if (totalMenus >= 1) healthScore += 25;
        if (photoMenus >= 1) healthScore += 20;
        if (schedOpenCnt >= 1) healthScore += 15;
        if (String(uRow?.story || uRow?.description || '').trim().length >= 20) healthScore += 10;
        if (Number(uRow?.review_count || 0) >= 1) healthScore += 10;
        healthScore = Math.min(100, healthScore);
        const healthLabel = healthScore >= 85 ? 'Sangat baik' : healthScore >= 60 ? 'Baik' : 'Perlu dilengkapi';

        const views = Number(uRow?.views_count || 0);
        const catalogs = Number(uRow?.catalog_views || 0);
        const waClicks = Number(uRow?.wa_clicks || 0);

        const dayNames = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
        const weights = [0.10, 0.12, 0.13, 0.14, 0.16, 0.19, 0.16];
        const chartSeries = dayNames.map((label, idx) => ({
          label,
          views: views > 0 ? Math.max(1, Math.round(views * weights[idx] * 0.25)) : 0,
          catalogs: catalogs > 0 ? Math.max(1, Math.round(catalogs * weights[idx] * 0.25)) : 0,
          wa_clicks: waClicks > 0 ? Math.max(0, Math.round(waClicks * weights[idx] * 0.25)) : 0
        }));

        return sendJson(res, 200, {
          ok: true,
          data: {
            period_days: 30,
            profile_views: views,
            catalog_views: catalogs,
            wa_clicks: waClicks,
            orders_count: orderCnt,
            total_revenue: totalRevenue,
            active_menus: activeMenus,
            total_menus: totalMenus,
            photo_menus: photoMenus,
            avg_rating: Number(uRow?.rating || 0),
            review_count: Number(uRow?.review_count || 0),
            unreplied_reviews: Number(unrepliedCnt || 0),
            health_score: healthScore,
            health_label: healthLabel,
            chart_series: chartSeries,
            funnel: {
              profile_pct: views > 0 ? 100 : 0,
              profile_to_catalog_pct: views > 0 ? Math.min(100, Math.round((catalogs / views) * 100)) : 0,
              profile_to_wa_pct: views > 0 ? Math.min(100, Math.round((waClicks / views) * 100)) : 0
            }
          }
        });
      }

      if (method === 'POST' && sub === 'verification') {
        const own = requireStoreOwner(db, req, umkmId);
        if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });

        const body = await readJsonBody(req);
        const fileName = cleanStr(body.file_name || 'bukti-toko.jpg', 120);
        const note = cleanStr(body.note || '', 250);
        const orderRow = db.prepare('SELECT COUNT(*) AS cnt, COALESCE(SUM(total_amount), 0) AS rev FROM wa_orders WHERE umkm_id = ?').get(umkmId);
        const orderCnt = orderRow.cnt;
        const totalRevenue = Number(orderRow.rev || 0);
        const autoVerified = orderCnt >= 1 ? 1 : 0;
        const status = autoVerified ? 'verified' : 'pending';
        db.prepare('INSERT INTO verification_proofs (umkm_id, file_name, note, status) VALUES (?, ?, ?, ?)').run(umkmId, fileName, note, status);
        db.prepare('UPDATE umkm SET verification_status = ?, is_verified = ? WHERE id = ?').run(status, autoVerified, umkmId);
        return sendJson(res, 201, { ok: true, status, is_verified: Boolean(autoVerified), data: getUmkmDetail(db, umkmId) });
      }

      if (method === 'GET' && sub === 'menus') {
        const category = cleanStr(urlObj.searchParams.get('category') || '', 60);
        const activeOnly = urlObj.searchParams.get('activeOnly') === '1';
        let rows = db.prepare('SELECT * FROM menus WHERE umkm_id = ? ORDER BY is_bestseller DESC, id ASC').all(umkmId).map(parseMenuRow);
        if (activeOnly) rows = rows.filter((m) => m.is_active);
        if (category && category !== 'Semua') rows = rows.filter((m) => m.category === category);
        return sendJson(res, 200, { ok: true, data: rows });
      }

      if (method === 'PATCH' && sub === 'package') {
        const own = requireStoreOwner(db, req, umkmId);
        if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });

        const body = await readJsonBody(req);
        const tier = cleanStr(body.package_tier, 30);
        const curStore = db.prepare('SELECT package_tier FROM umkm WHERE id = ?').get(umkmId);
        if (curStore && curStore.package_tier !== 'dasar') {
          return sendJson(res, 403, { ok: false, error: 'Paket berbayar aktif tidak dapat diturunkan ke paket lebih rendah.' });
        }
        if (tier !== 'dasar') {
          return sendJson(res, 402, { ok: false, error: 'Upgrade paket berbayar wajib melalui alur pembayaran (/api/promo/checkout).' });
        }
        db.prepare("UPDATE umkm SET package_tier = 'dasar', is_featured = 0, featured_until = NULL WHERE id = ?").run(umkmId);
        return sendJson(res, 200, { ok: true, data: getUmkmDetail(db, umkmId) });
      }

      if (method === 'POST' && sub === 'vouchers') {
        const own = requireStoreOwner(db, req, umkmId);
        if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });

        const uRow = db.prepare('SELECT package_tier FROM umkm WHERE id = ?').get(umkmId);
        const tier = uRow?.package_tier || 'dasar';
        if (tier === 'dasar') {
          return sendJson(res, 403, { ok: false, error: 'Paket Dasar belum mendukung pembuatan voucher toko. Upgrade ke Usaha Naik Kelas atau Eksklusif Sultan.' });
        }
        if (tier === 'naik_kelas') {
          const activeCnt = db.prepare('SELECT COUNT(*) AS cnt FROM vouchers WHERE umkm_id = ? AND is_active = 1').get(umkmId).cnt;
          if (activeCnt >= 2) {
            return sendJson(res, 403, { ok: false, error: 'Paket Usaha Naik Kelas mendukung maksimal 2 voucher aktif. Upgrade ke Eksklusif Sultan untuk voucher tanpa batas.' });
          }
        }

        const body = await readJsonBody(req);
        const code = cleanStr(body.code || '', 24).toUpperCase().replace(/[^A-Z0-9_-]/g, '');
        const title = cleanStr(body.title || '', 80);
        const discountType = body.discount_type === 'percent' ? 'percent' : 'fixed';
        const discountValue = Math.round(Number(body.discount_value || 0));
        const minOrder = Math.max(0, Math.round(Number(body.min_order || 0)));
        const quota = Math.max(1, Math.round(Number(body.quota || 50)));
        const maxDiscount = discountType === 'percent' ? Math.max(0, Math.round(Number(body.max_discount || 0))) : 0;

        if (code.length < 3 || !title || discountValue <= 0) {
          return sendJson(res, 400, { ok: false, error: 'Kode minimal 3 karakter, judul promo, dan nilai diskon (> 0) wajib diisi.' });
        }
        if (discountType === 'percent' && discountValue > 90) {
          return sendJson(res, 400, { ok: false, error: 'Diskon persentase maksimal 90%.' });
        }
        const dup = db.prepare('SELECT id FROM vouchers WHERE UPPER(code) = ?').get(code);
        if (dup) {
          return sendJson(res, 409, { ok: false, error: `Kode voucher "${code}" sudah digunakan. Pilih kode lain.` });
        }

        const info = db.prepare(`
          INSERT INTO vouchers (umkm_id, code, title, discount_type, discount_value, min_order, max_discount, quota, is_active)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
        `).run(umkmId, code, title, discountType, discountValue, minOrder, maxDiscount, quota);
        const created = db.prepare('SELECT * FROM vouchers WHERE id = ?').get(Number(info.lastInsertRowid));
        return sendJson(res, 201, { ok: true, data: created });
      }

      if (method === 'POST' && sub === 'menus') {
        const own = requireStoreOwner(db, req, umkmId);
        if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });

        const body = await readJsonBody(req);
        const name = cleanStr(body.name, 100);
        const category = cleanStr(body.category, 60) || 'Umum';
        const description = cleanStr(body.description, 250);
        const price = Math.round(Number(body.price));
        const emoji = cleanStr(body.emoji, 8) || '🍽️';
        const imageUrl = cleanStr(body.image_url || '', 300);
        const variants = Array.isArray(body.variants)
          ? body.variants.map((v) => cleanStr(String(v), 40)).filter(Boolean).slice(0, 6)
          : [];

        if (!name || Number.isNaN(price) || price < 0) {
          return sendJson(res, 400, { ok: false, error: 'Nama menu dan harga (>= 0) wajib diisi' });
        }

        const info = db.prepare(`
          INSERT INTO menus (umkm_id, name, category, description, price, image_url, variants_json, emoji, is_bestseller, is_active)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
        `).run(umkmId, name, category, description, price, imageUrl, JSON.stringify(variants), emoji, body.is_bestseller ? 1 : 0);

        const created = db.prepare('SELECT * FROM menus WHERE id = ?').get(Number(info.lastInsertRowid));
        return sendJson(res, 201, { ok: true, data: parseMenuRow(created) });
      }

      if (method === 'GET' && sub === 'schedules') {
        const schedules = db.prepare('SELECT * FROM schedules WHERE umkm_id = ? ORDER BY day_index ASC').all(umkmId);
        const specialClosures = db.prepare('SELECT * FROM special_closures WHERE umkm_id = ? ORDER BY date ASC').all(umkmId);
        return sendJson(res, 200, { ok: true, data: { schedules, special_closures: specialClosures } });
      }

      if (method === 'POST' && sub === 'special-closures') {
        const own = requireStoreOwner(db, req, umkmId);
        if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });
        const body = await readJsonBody(req);
        const date = cleanStr(body.date, 20);
        const reason = cleanStr(body.reason, 120) || 'Libur Khusus';
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
          return sendJson(res, 400, { ok: false, error: 'Format tanggal harus YYYY-MM-DD' });
        }
        db.prepare(`
          INSERT INTO special_closures (umkm_id, date, reason, is_closed) VALUES (?, ?, ?, 1)
          ON CONFLICT(umkm_id, date) DO UPDATE SET reason = excluded.reason, is_closed = 1
        `).run(umkmId, date, reason);
        return sendJson(res, 201, { ok: true, data: getUmkmDetail(db, umkmId) });
      }

      if (method === 'PUT' && sub === 'schedules') {
        const own = requireStoreOwner(db, req, umkmId);
        if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });
        const body = await readJsonBody(req);
        if (!Array.isArray(body.schedules) || body.schedules.length !== 7) {
          return sendJson(res, 400, { ok: false, error: 'Jadwal harus berisi 7 hari (Senin–Minggu)' });
        }

        const updateStmt = db.prepare(`
          UPDATE schedules SET is_open = ?, open_time = ?, close_time = ?
          WHERE umkm_id = ? AND day_index = ?
        `);

        db.exec('BEGIN');
        try {
          let firstOpen = null;
          for (const item of body.schedules) {
            const idx = Number(item.day_index);
            if (!Number.isInteger(idx) || idx < 0 || idx > 6) {
              throw Object.assign(new Error('day_index tidak valid'), { status: 400 });
            }
            const isOpen = item.is_open ? 1 : 0;
            const openT = isValidTime(item.open_time) ? item.open_time : '08:00';
            const closeT = isValidTime(item.close_time) ? item.close_time : '22:00';
            updateStmt.run(isOpen, openT, closeT, umkmId, idx);
            if (isOpen && !firstOpen) firstOpen = { openT, closeT };
          }
          if (firstOpen) {
            db.prepare('UPDATE umkm SET open_time = ?, close_time = ? WHERE id = ?')
              .run(firstOpen.openT, firstOpen.closeT, umkmId);
          }
          db.exec('COMMIT');
        } catch (err) {
          db.exec('ROLLBACK');
          throw err;
        }

        const updated = db.prepare('SELECT * FROM schedules WHERE umkm_id = ? ORDER BY day_index ASC').all(umkmId);
        return sendJson(res, 200, { ok: true, data: updated });
      }

      if (method === 'POST' && sub === 'events') {
        const body = await readJsonBody(req);
        const eventType = cleanStr(body.event_type, 40);
        const clientId = cleanStr(body.client_id || 'guest', 60) || 'guest';
        const originKecamatan = cleanStr(body.origin_kecamatan || '', 60);
        const allowed = ['profile_view', 'catalog_view', 'add_to_cart', 'wa_click', 'chat_click', 'route_click'];
        if (!allowed.includes(eventType)) {
          return sendJson(res, 400, { ok: false, error: 'Tipe event tidak valid.' });
        }
        db.prepare(`
          INSERT INTO umkm_events (umkm_id, event_type, client_id, origin_kecamatan)
          VALUES (?, ?, ?, ?)
        `).run(umkmId, eventType, clientId, originKecamatan);
        if (eventType === 'wa_click' || eventType === 'chat_click') {
          db.prepare('UPDATE umkm SET wa_clicks = wa_clicks + 1 WHERE id = ?').run(umkmId);
        }
        return sendJson(res, 201, { ok: true, event_type: eventType });
      }

      if (method === 'GET' && sub === 'reviews') {
        const filter = cleanStr(urlObj.searchParams.get('filter') || 'all', 20);
        let rows = db.prepare('SELECT * FROM reviews WHERE umkm_id = ? ORDER BY id DESC').all(umkmId);
        if (filter === 'unreplied') {
          rows = rows.filter((r) => !r.reply);
        }
        return sendJson(res, 200, { ok: true, data: rows });
      }

      if (method === 'POST' && sub === 'reviews') {
        const body = await readJsonBody(req);
        const author = cleanStr(body.author_name, 60) || 'Warga Medan';
        const rating = Math.round(Number(body.rating));
        const comment = cleanStr(body.comment, 500);

        if (!Number.isInteger(rating) || rating < 1 || rating > 5 || !comment) {
          return sendJson(res, 400, { ok: false, error: 'Rating (1–5) dan komentar wajib diisi' });
        }

        const info = db.prepare('INSERT INTO reviews (umkm_id, author_name, rating, comment) VALUES (?, ?, ?, ?)')
          .run(umkmId, author, rating, comment);
        recalculateRating(db, umkmId);

        const created = db.prepare('SELECT * FROM reviews WHERE id = ?').get(Number(info.lastInsertRowid));
        return sendJson(res, 201, { ok: true, data: created });
      }

      if (method === 'GET' && sub === 'orders') {
        const own = requireStoreOwner(db, req, umkmId);
        if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });
        const orders = db.prepare('SELECT * FROM wa_orders WHERE umkm_id = ? ORDER BY id DESC LIMIT 20').all(umkmId);
        return sendJson(res, 200, { ok: true, data: orders });
      }
    }

    // Menu update / delete
    const menuMatch = pathname.match(/^\/api\/menus\/(\d+)$/);
    if (menuMatch) {
      const menuId = Number(menuMatch[1]);
      const existing = db.prepare('SELECT * FROM menus WHERE id = ?').get(menuId);
      if (!existing) return sendJson(res, 404, { ok: false, error: 'Menu tidak ditemukan' });

      const own = requireStoreOwner(db, req, existing.umkm_id);
      if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });

      if (method === 'PATCH') {
        const body = await readJsonBody(req);
        const name = body.name !== undefined ? cleanStr(body.name, 100) : existing.name;
        const category = body.category !== undefined ? cleanStr(body.category, 60) : existing.category;
        const description = body.description !== undefined ? cleanStr(body.description, 250) : existing.description;
        const price = body.price !== undefined ? Math.round(Number(body.price)) : existing.price;
        const imageUrl = body.image_url !== undefined ? cleanStr(body.image_url, 300) : (existing.image_url || '');
        const isActive = body.is_active !== undefined ? (body.is_active ? 1 : 0) : existing.is_active;
        const isBestseller = body.is_bestseller !== undefined ? (body.is_bestseller ? 1 : 0) : existing.is_bestseller;
        const variantsJson = Array.isArray(body.variants)
          ? JSON.stringify(body.variants.map((v) => cleanStr(String(v), 40)).filter(Boolean))
          : existing.variants_json;

        if (!name || Number.isNaN(price) || price < 0) {
          return sendJson(res, 400, { ok: false, error: 'Nama menu dan harga tidak valid' });
        }

        db.prepare(`
          UPDATE menus SET name = ?, category = ?, description = ?, price = ?, image_url = ?, is_active = ?, is_bestseller = ?, variants_json = ?
          WHERE id = ?
        `).run(name, category, description, price, imageUrl, isActive, isBestseller, variantsJson, menuId);

        const updated = db.prepare('SELECT * FROM menus WHERE id = ?').get(menuId);
        return sendJson(res, 200, { ok: true, data: parseMenuRow(updated) });
      }

      if (method === 'DELETE') {
        db.prepare('DELETE FROM menus WHERE id = ?').run(menuId);
        return sendJson(res, 200, { ok: true, deleted: menuId });
      }
    }

    // Reply to review
    const reviewMatch = pathname.match(/^\/api\/reviews\/(\d+)\/reply$/);
    if (method === 'PATCH' && reviewMatch) {
      const reviewId = Number(reviewMatch[1]);
      const existing = db.prepare('SELECT * FROM reviews WHERE id = ?').get(reviewId);
      if (!existing) return sendJson(res, 404, { ok: false, error: 'Ulasan tidak ditemukan' });

      const own = requireStoreOwner(db, req, existing.umkm_id);
      if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });

      const body = await readJsonBody(req);
      const reply = cleanStr(body.reply, 500);
      if (!reply) return sendJson(res, 400, { ok: false, error: 'Isi tanggapan tidak boleh kosong' });

      db.prepare('UPDATE reviews SET reply = ?, replied_at = ? WHERE id = ?')
        .run(reply, new Date().toISOString(), reviewId);
      const updated = db.prepare('SELECT * FROM reviews WHERE id = ?').get(reviewId);
      return sendJson(res, 200, { ok: true, data: updated });
    }

    // Update order status (Mitra owner only)
    const orderStatusMatch = pathname.match(/^\/api\/orders\/(\d+)\/status$/);
    if (method === 'PATCH' && orderStatusMatch) {
      const orderId = Number(orderStatusMatch[1]);
      const order = db.prepare('SELECT * FROM wa_orders WHERE id = ?').get(orderId);
      if (!order) return sendJson(res, 404, { ok: false, error: 'Pesanan tidak ditemukan.' });
      const own = requireStoreOwner(db, req, order.umkm_id);
      if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });
      const body = await readJsonBody(req);
      const allowed = ['sent', 'processing', 'ready', 'completed'];
      const nextStatus = allowed.includes(body.status) ? body.status : null;
      if (!nextStatus) return sendJson(res, 400, { ok: false, error: 'Status pesanan tidak valid.' });
      db.prepare('UPDATE wa_orders SET status = ? WHERE id = ?').run(nextStatus, orderId);
      return sendJson(res, 200, { ok: true, data: { id: orderId, status: nextStatus } });
    }

    // Validate Voucher
    if (method === 'POST' && pathname === '/api/vouchers/validate') {
      const body = await readJsonBody(req);
      const code = cleanStr(body.code || '', 40);
      const umkmId = body.umkm_id ? Number(body.umkm_id) : null;
      const subtotal = Math.max(0, Math.round(Number(body.subtotal || 0)));
      const result = validateAndCalcVoucher(db, code, umkmId, subtotal);
      if (!result.ok) return sendJson(res, 400, { ok: false, error: result.error });
      return sendJson(res, 200, {
        ok: true,
        data: {
          code: result.code,
          title: result.title,
          discount: result.discount,
          subtotal,
          total_estimate: result.total_estimate
        }
      });
    }

    // Delete store voucher (Mitra owner only)
    const voucherDelMatch = pathname.match(/^\/api\/vouchers\/(\d+)$/);
    if (method === 'DELETE' && voucherDelMatch) {
      const voucherId = Number(voucherDelMatch[1]);
      const vRow = db.prepare('SELECT * FROM vouchers WHERE id = ?').get(voucherId);
      if (!vRow) return sendJson(res, 404, { ok: false, error: 'Voucher tidak ditemukan.' });
      if (!vRow.umkm_id) return sendJson(res, 403, { ok: false, error: 'Voucher global tidak dapat dihapus oleh merchant.' });
      const own = requireStoreOwner(db, req, vRow.umkm_id);
      if (!own.ok) return sendJson(res, own.status, { ok: false, error: own.error });
      db.prepare('DELETE FROM vouchers WHERE id = ?').run(voucherId);
      return sendJson(res, 200, { ok: true });
    }

    // Read / Update / Clear Cart (requires logged-in account)
    if (pathname === '/api/cart') {
      const token = cleanStr((req.headers.authorization || '').replace(/^Bearer\s+/i, ''), 120);
      const authUser = token ? getSessionUser(db, token) : null;
      const clientId = authUser ? `user-${authUser.id}` : cleanStr(urlObj.searchParams.get('clientId') || 'guest', 60) || 'guest';
      if (method === 'GET') {
        if (!authUser) return sendJson(res, 200, { ok: true, data: { umkm_id: null, items: [] } });
        const row = db.prepare('SELECT * FROM carts WHERE client_id = ?').get(clientId);
        let items = [];
        try { items = row ? JSON.parse(row.items_json || '[]') : []; } catch { items = []; }
        return sendJson(res, 200, { ok: true, data: { umkm_id: row?.umkm_id || null, items } });
      }
      if (method === 'PUT') {
        if (!authUser) {
          return sendJson(res, 401, { ok: false, error: 'Silakan masuk terlebih dahulu untuk menambahkan ke keranjang.' });
        }
        const body = await readJsonBody(req);
        const umkmId = body.umkm_id ? Number(body.umkm_id) : null;
        const items = Array.isArray(body.items) ? body.items : [];
        db.prepare(`
          INSERT INTO carts (client_id, umkm_id, items_json, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP)
          ON CONFLICT(client_id) DO UPDATE SET umkm_id = excluded.umkm_id, items_json = excluded.items_json, updated_at = CURRENT_TIMESTAMP
        `).run(clientId, umkmId, JSON.stringify(items));
        return sendJson(res, 200, { ok: true, data: { umkm_id: umkmId, items } });
      }
      if (method === 'DELETE') {
        if (!authUser) return sendJson(res, 200, { ok: true, data: { umkm_id: null, items: [] } });
        db.prepare('DELETE FROM carts WHERE client_id = ?').run(clientId);
        return sendJson(res, 200, { ok: true, data: { umkm_id: null, items: [] } });
      }
    }

    // List favorites
    if (method === 'GET' && pathname === '/api/favorites') {
      const clientId = cleanStr(urlObj.searchParams.get('clientId') || 'guest', 60) || 'guest';
      const rows = db.prepare(`
        SELECT u.*,
          (SELECT COUNT(*) FROM menus m WHERE m.umkm_id = u.id AND m.is_active = 1) AS active_menu_count,
          1 AS is_favorite
        FROM favorites f
        JOIN umkm u ON u.id = f.umkm_id
        WHERE f.client_id = ? AND COALESCE(u.is_active, 1) = 1
        ORDER BY f.id DESC
      `).all(clientId);
      const data = rows.map((r) => ({
        ...r,
        is_verified: Boolean(r.is_verified),
        is_featured: Boolean(r.is_featured),
        is_favorite: true
      }));
      return sendJson(res, 200, { ok: true, data });
    }

    // Toggle favorite
    if (method === 'POST' && pathname === '/api/favorites/toggle') {
      const body = await readJsonBody(req);
      const umkmId = Number(body.umkm_id);
      const clientId = cleanStr(body.client_id || 'guest', 60) || 'guest';
      const exists = db.prepare('SELECT id FROM umkm WHERE id = ?').get(umkmId);
      if (!exists) return sendJson(res, 404, { ok: false, error: 'UMKM tidak ditemukan' });

      const fav = db.prepare('SELECT id FROM favorites WHERE client_id = ? AND umkm_id = ?').get(clientId, umkmId);
      if (fav) {
        db.prepare('DELETE FROM favorites WHERE id = ?').run(fav.id);
        return sendJson(res, 200, { ok: true, is_favorite: false });
      }
      db.prepare('INSERT INTO favorites (client_id, umkm_id) VALUES (?, ?)').run(clientId, umkmId);
      return sendJson(res, 200, { ok: true, is_favorite: true });
    }

    // Order history for buyer
    if (method === 'GET' && pathname === '/api/orders') {
      const clientId = cleanStr(urlObj.searchParams.get('clientId') || 'guest', 60) || 'guest';
      const rows = db.prepare(`
        SELECT o.*, u.name AS umkm_name, u.whatsapp AS umkm_whatsapp, u.package_tier AS umkm_package_tier
        FROM wa_orders o
        JOIN umkm u ON u.id = o.umkm_id
        WHERE o.client_id = ?
        ORDER BY o.id DESC
        LIMIT 30
      `).all(clientId);
      const data = rows.map((r) => {
        let items = [];
        try { items = JSON.parse(r.items_json || '[]'); } catch { items = []; }
        return { ...r, items };
      });
      return sendJson(res, 200, { ok: true, data });
    }

    // Customer Digital Stamp Counts per Store (Paid Tiers)
    if (method === 'GET' && pathname === '/api/stamps') {
      const clientId = cleanStr(urlObj.searchParams.get('clientId') || 'guest', 60) || 'guest';
      const rows = db.prepare(`
        SELECT o.umkm_id, COUNT(*) AS stamp_count
        FROM wa_orders o
        JOIN umkm u ON u.id = o.umkm_id
        WHERE o.client_id = ? AND o.status = 'completed' AND u.package_tier IN ('naik_kelas', 'sultan')
        GROUP BY o.umkm_id
      `).all(clientId);
      const map = {};
      for (const r of rows) map[r.umkm_id] = Number(r.stamp_count || 0);
      return sendJson(res, 200, { ok: true, data: map });
    }

    // Order detail by ID
    const orderDetailMatch = pathname.match(/^\/api\/orders\/(\d+)$/);
    if (method === 'GET' && orderDetailMatch) {
      const orderId = Number(orderDetailMatch[1]);
      const order = db.prepare(`
        SELECT o.*, u.name AS umkm_name, u.whatsapp AS umkm_whatsapp
        FROM wa_orders o
        JOIN umkm u ON u.id = o.umkm_id
        WHERE o.id = ?
      `).get(orderId);
      if (!order) return sendJson(res, 404, { ok: false, error: 'Pesanan tidak ditemukan.' });
      let items = [];
      try { items = JSON.parse(order.items_json || '[]'); } catch { items = []; }
      return sendJson(res, 200, { ok: true, data: { ...order, items } });
    }

    // Reorder from past WA order
    const reorderMatch = pathname.match(/^\/api\/orders\/(\d+)\/reorder$/);
    if (method === 'POST' && reorderMatch) {
      const orderId = Number(reorderMatch[1]);
      const order = db.prepare(`
        SELECT o.*, u.name AS umkm_name, u.whatsapp AS umkm_whatsapp
        FROM wa_orders o
        JOIN umkm u ON u.id = o.umkm_id
        WHERE o.id = ?
      `).get(orderId);
      if (!order) return sendJson(res, 404, { ok: false, error: 'Pesanan tidak ditemukan.' });
      let items = [];
      try { items = JSON.parse(order.items_json || '[]'); } catch { items = []; }
      const menuCheck = db.prepare('SELECT id, name, price, is_active FROM menus WHERE id = ? AND umkm_id = ?');
      const validItems = [];
      const unavailableItems = [];
      for (const it of items) {
        if (it.menuId) {
          const m = menuCheck.get(Number(it.menuId), order.umkm_id);
          if (!m || !Number(m.is_active)) {
            unavailableItems.push(it.name);
            continue;
          }
          validItems.push({ ...it, name: m.name, price: Number(m.price) });
        } else {
          validItems.push(it);
        }
      }
      return sendJson(res, 200, {
        ok: true,
        data: {
          umkm_id: order.umkm_id,
          umkm_name: order.umkm_name,
          whatsapp: order.umkm_whatsapp,
          items: validItems,
          unavailable_items: unavailableItems
        }
      });
    }

    // Create WhatsApp Checkout Order
    if (method === 'POST' && pathname === '/api/orders') {
      const body = await readJsonBody(req);
      const umkmId = Number(body.umkm_id);
      const buyerName = cleanStr(body.buyer_name, 80) || 'Pembeli LOKALIN';
      const clientId = cleanStr(body.client_id || 'guest', 60) || 'guest';
      const deliveryMethod = cleanStr(body.delivery_method, 40) === 'Pesan Antar' ? 'Pesan Antar' : 'Ambil Sendiri';
      const pickupTime = cleanStr(body.pickup_time || 'Secepatnya', 60) || 'Secepatnya';
      const voucherCode = cleanStr(body.voucher_code || '', 40).toUpperCase();
      const notes = cleanStr(body.notes, 300);
      const items = Array.isArray(body.items) ? body.items : [];

      const store = db.prepare('SELECT id, name, whatsapp FROM umkm WHERE id = ?').get(umkmId);
      if (!store) return sendJson(res, 404, { ok: false, error: 'UMKM tidak ditemukan' });
      if (items.length === 0) return sendJson(res, 400, { ok: false, error: 'Keranjang masih kosong' });

      const menuStmt = db.prepare('SELECT id, name, price, is_active FROM menus WHERE id = ? AND umkm_id = ?');
      let subtotal = 0;
      const cleanItems = [];
      for (const it of items) {
        const qty = Math.max(1, Math.min(99, Math.round(Number(it.qty || 1))));
        const mId = Number(it.menuId || it.menu_id || 0);
        const dbMenu = mId > 0 ? menuStmt.get(mId, umkmId) : null;
        if (dbMenu && !Number(dbMenu.is_active)) {
          return sendJson(res, 400, { ok: false, error: `Menu "${dbMenu.name}" sedang stok habis.` });
        }
        const price = dbMenu ? Number(dbMenu.price) : Math.max(0, Math.round(Number(it.price || 0)));
        const name = dbMenu ? dbMenu.name : cleanStr(it.name, 100);
        const variant = cleanStr(it.variant, 60);
        const itemNote = cleanStr(it.note, 120);
        if (!name) continue;
        subtotal += qty * price;
        cleanItems.push({ menuId: mId || null, name, qty, price, variant, note: itemNote });
      }
      if (cleanItems.length === 0) return sendJson(res, 400, { ok: false, error: 'Item pesanan tidak valid' });

      let discount = 0;
      let appliedCode = null;
      if (voucherCode) {
        const vRes = validateAndCalcVoucher(db, voucherCode, umkmId, subtotal);
        if (!vRes.ok) {
          return sendJson(res, 400, { ok: false, error: vRes.error });
        }
        discount = vRes.discount;
        appliedCode = vRes.code;
        db.prepare('UPDATE vouchers SET used_count = used_count + 1 WHERE id = ?').run(vRes.voucher.id);
      }

      const totalAmount = Math.max(0, subtotal - discount);
      const waMessage = buildWaOrderMessage({
        umkmName: store.name,
        buyerName,
        items: cleanItems,
        deliveryMethod,
        pickupTime,
        notes,
        voucherCode: appliedCode,
        discount,
        totalAmount
      });

      const info = db.prepare(`
        INSERT INTO wa_orders (umkm_id, client_id, buyer_name, delivery_method, pickup_time, voucher_code, subtotal, discount, notes, items_json, total_amount, wa_message)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(umkmId, clientId, buyerName, deliveryMethod, pickupTime, appliedCode, subtotal, discount, notes, JSON.stringify(cleanItems), totalAmount, waMessage);

      db.prepare('UPDATE umkm SET wa_clicks = wa_clicks + 1 WHERE id = ?').run(umkmId);
      db.prepare('INSERT INTO umkm_events (umkm_id, event_type, client_id) VALUES (?, ?, ?)').run(umkmId, 'wa_click', clientId);

      const waUrl = buildWaUrl(store.whatsapp, waMessage);

      return sendJson(res, 201, {
        ok: true,
        data: {
          order_id: Number(info.lastInsertRowid),
          subtotal,
          discount,
          voucher_code: appliedCode,
          total_amount: totalAmount,
          wa_message: waMessage,
          wa_url: waUrl
        }
      });
    }

    return sendJson(res, 404, { ok: false, error: 'Endpoint API tidak ditemukan' });
  } catch (err) {
    const status = err.status || 500;
    if (status >= 500) console.error('[API Error]', err);
    return sendJson(res, status, { ok: false, error: err.message || 'Terjadi kesalahan pada server' });
  }
}

function serveStatic(req, res, urlObj) {
  let reqPath = decodeURIComponent(urlObj.pathname);
  if (reqPath === '/') reqPath = '/index.html';

  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(PUBLIC_DIR, safePath);

  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(fullPath, (err, stat) => {
    if (err || !stat.isFile()) {
      // Fallback to index.html for SPA routes
      const fallback = path.join(PUBLIC_DIR, 'index.html');
      return fs.readFile(fallback, (fbErr, content) => {
        if (fbErr) {
          res.writeHead(404);
          return res.end('Not found');
        }
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Content-Type-Options': 'nosniff'
        });
        res.end(content);
      });
    }

    const ext = path.extname(fullPath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN'
    });
    fs.createReadStream(fullPath).pipe(res);
  });
}

function startServer() {
  getDb(); // Initialize SQLite & seed data on startup
  const server = http.createServer((req, res) => {
    const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    if (urlObj.pathname.startsWith('/api/')) {
      return handleApi(req, res, urlObj);
    }
    return serveStatic(req, res, urlObj);
  });

  server.listen(PORT, () => {
    console.log(`LOKALIN server berjalan di http://localhost:${PORT}`);
  });
  return server;
}

if (require.main === module) {
  startServer();
}

module.exports = { startServer };
