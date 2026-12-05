const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'lokalin.db');

let dbInstance = null;

function getDb() {
  if (dbInstance) return dbInstance;

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const db = new DatabaseSync(DB_PATH);
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA journal_mode = WAL;');

  initSchema(db);
  migrateSchema(db);
  seedIfEmpty(db);

  dbInstance = db;
  return db;
}

function initSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS umkm (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      district TEXT NOT NULL,
      address TEXT NOT NULL,
      landmark TEXT DEFAULT '',
      description TEXT NOT NULL,
      story TEXT DEFAULT '',
      whatsapp TEXT NOT NULL,
      phone TEXT DEFAULT '',
      open_time TEXT NOT NULL DEFAULT '08:00',
      close_time TEXT NOT NULL DEFAULT '22:00',
      is_verified INTEGER NOT NULL DEFAULT 1,
      is_featured INTEGER NOT NULL DEFAULT 0,
      package_tier TEXT NOT NULL DEFAULT 'dasar',
      price_range TEXT DEFAULT '',
      rating REAL NOT NULL DEFAULT 4.8,
      review_count INTEGER NOT NULL DEFAULT 0,
      views_count INTEGER NOT NULL DEFAULT 0,
      catalog_views INTEGER NOT NULL DEFAULT 0,
      wa_clicks INTEGER NOT NULL DEFAULT 0,
      emoji TEXT NOT NULL DEFAULT '🏪',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS schedules (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      umkm_id INTEGER NOT NULL REFERENCES umkm(id) ON DELETE CASCADE,
      day_index INTEGER NOT NULL CHECK(day_index >= 0 AND day_index <= 6),
      day_name TEXT NOT NULL,
      is_open INTEGER NOT NULL DEFAULT 1,
      open_time TEXT NOT NULL DEFAULT '08:00',
      close_time TEXT NOT NULL DEFAULT '22:00',
      UNIQUE(umkm_id, day_index)
    );

    CREATE TABLE IF NOT EXISTS menus (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      umkm_id INTEGER NOT NULL REFERENCES umkm(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT DEFAULT '',
      price INTEGER NOT NULL CHECK(price >= 0),
      variants_json TEXT NOT NULL DEFAULT '[]',
      emoji TEXT NOT NULL DEFAULT '🍽️',
      is_bestseller INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      umkm_id INTEGER NOT NULL REFERENCES umkm(id) ON DELETE CASCADE,
      author_name TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
      comment TEXT NOT NULL,
      reply TEXT DEFAULT NULL,
      replied_at TEXT DEFAULT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS wa_orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      umkm_id INTEGER NOT NULL REFERENCES umkm(id) ON DELETE CASCADE,
      buyer_name TEXT NOT NULL,
      delivery_method TEXT NOT NULL,
      notes TEXT DEFAULT '',
      items_json TEXT NOT NULL,
      total_amount INTEGER NOT NULL CHECK(total_amount >= 0),
      wa_message TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_id TEXT NOT NULL DEFAULT 'guest',
      umkm_id INTEGER NOT NULL REFERENCES umkm(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(client_id, umkm_id)
    );

    CREATE TABLE IF NOT EXISTS kebutuhan_tags (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      label TEXT NOT NULL,
      icon TEXT NOT NULL DEFAULT '✨'
    );

    CREATE TABLE IF NOT EXISTS umkm_tags (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      umkm_id INTEGER NOT NULL REFERENCES umkm(id) ON DELETE CASCADE,
      tag_id INTEGER NOT NULL REFERENCES kebutuhan_tags(id) ON DELETE CASCADE,
      UNIQUE(umkm_id, tag_id)
    );

    CREATE TABLE IF NOT EXISTS special_closures (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      umkm_id INTEGER NOT NULL REFERENCES umkm(id) ON DELETE CASCADE,
      date TEXT NOT NULL,
      reason TEXT DEFAULT '',
      is_closed INTEGER NOT NULL DEFAULT 1,
      UNIQUE(umkm_id, date)
    );

    CREATE TABLE IF NOT EXISTS carts (
      client_id TEXT PRIMARY KEY,
      umkm_id INTEGER REFERENCES umkm(id) ON DELETE SET NULL,
      items_json TEXT NOT NULL DEFAULT '[]',
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS vouchers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      umkm_id INTEGER REFERENCES umkm(id) ON DELETE CASCADE,
      code TEXT NOT NULL,
      title TEXT NOT NULL,
      discount_type TEXT NOT NULL DEFAULT 'fixed',
      discount_value INTEGER NOT NULL DEFAULT 0,
      min_order INTEGER NOT NULL DEFAULT 0,
      max_discount INTEGER NOT NULL DEFAULT 0,
      quota INTEGER NOT NULL DEFAULT 100,
      used_count INTEGER NOT NULL DEFAULT 0,
      valid_from TEXT DEFAULT NULL,
      valid_until TEXT DEFAULT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      UNIQUE(code)
    );

    CREATE TABLE IF NOT EXISTS curation_collections (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      subtitle TEXT DEFAULT '',
      badge TEXT DEFAULT '',
      emoji TEXT DEFAULT '🧭',
      rules_json TEXT NOT NULL DEFAULT '{}',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE DEFAULT NULL,
      phone TEXT UNIQUE DEFAULT NULL,
      role TEXT NOT NULL DEFAULT 'buyer',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token TEXT UNIQUE NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS otp_codes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      identifier TEXT NOT NULL,
      method TEXT NOT NULL DEFAULT 'wa',
      code TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      used INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS verification_proofs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      umkm_id INTEGER NOT NULL REFERENCES umkm(id) ON DELETE CASCADE,
      file_name TEXT NOT NULL,
      note TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS promo_packages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      price INTEGER NOT NULL DEFAULT 0,
      duration_days INTEGER NOT NULL DEFAULT 30,
      benefits_json TEXT NOT NULL DEFAULT '[]',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS promo_subscriptions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      umkm_id INTEGER NOT NULL REFERENCES umkm(id) ON DELETE CASCADE,
      package_id INTEGER NOT NULL REFERENCES promo_packages(id),
      status TEXT NOT NULL DEFAULT 'pending',
      price_paid INTEGER NOT NULL DEFAULT 0,
      started_at TEXT DEFAULT NULL,
      expires_at TEXT DEFAULT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subscription_id INTEGER NOT NULL REFERENCES promo_subscriptions(id) ON DELETE CASCADE,
      gateway TEXT NOT NULL DEFAULT 'midtrans_snap',
      gateway_ref TEXT UNIQUE NOT NULL,
      method TEXT DEFAULT 'QRIS',
      amount INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'pending',
      paid_at TEXT DEFAULT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS umkm_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      umkm_id INTEGER NOT NULL REFERENCES umkm(id) ON DELETE CASCADE,
      event_type TEXT NOT NULL,
      client_id TEXT DEFAULT 'guest',
      origin_kecamatan TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS menu_variants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      menu_id INTEGER NOT NULL REFERENCES menus(id) ON DELETE CASCADE,
      group_name TEXT NOT NULL DEFAULT 'Varian',
      option_name TEXT NOT NULL,
      price_delta INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE INDEX IF NOT EXISTS idx_menus_umkm ON menus(umkm_id, is_active);
    CREATE INDEX IF NOT EXISTS idx_menu_variants_menu ON menu_variants(menu_id);
    CREATE INDEX IF NOT EXISTS idx_umkm_category ON umkm(category);
    CREATE INDEX IF NOT EXISTS idx_umkm_district ON umkm(district);
    CREATE INDEX IF NOT EXISTS idx_umkm_featured_rating ON umkm(is_featured DESC, rating DESC);
    CREATE INDEX IF NOT EXISTS idx_umkm_tags_umkm ON umkm_tags(umkm_id);
    CREATE INDEX IF NOT EXISTS idx_umkm_tags_tag ON umkm_tags(tag_id);
    CREATE INDEX IF NOT EXISTS idx_favorites_client ON favorites(client_id);
    CREATE INDEX IF NOT EXISTS idx_favorites_umkm ON favorites(umkm_id);
  `);
}

function migrateSchema(db) {
  const existingCols = new Set(
    db.prepare('PRAGMA table_info(umkm)').all().map((c) => c.name)
  );
  const migrations = [
    ['lat', 'ALTER TABLE umkm ADD COLUMN lat REAL DEFAULT NULL'],
    ['lng', 'ALTER TABLE umkm ADD COLUMN lng REAL DEFAULT NULL'],
    ['verification_status', "ALTER TABLE umkm ADD COLUMN verification_status TEXT NOT NULL DEFAULT 'verified'"],
    ['featured_until', 'ALTER TABLE umkm ADD COLUMN featured_until TEXT DEFAULT NULL'],
    ['is_active', 'ALTER TABLE umkm ADD COLUMN is_active INTEGER NOT NULL DEFAULT 1'],
    ['owner_user_id', 'ALTER TABLE umkm ADD COLUMN owner_user_id INTEGER DEFAULT NULL'],
    ['image_url', "ALTER TABLE umkm ADD COLUMN image_url TEXT DEFAULT ''"]
  ];
  for (const [col, sql] of migrations) {
    if (!existingCols.has(col)) {
      db.exec(sql);
    }
  }

  // Clean up leftover audit/test dummy stores & fake users if present
  db.prepare("DELETE FROM umkm WHERE LOWER(name) IN ('josjis', 'kedai audit test', 'ya', 'kedai kopi verifikasi')").run();
  db.prepare("DELETE FROM users WHERE phone IN ('620000000000000', '6281234567890', '6281277778888')").run();

  const userCols = new Set(db.prepare('PRAGMA table_info(users)').all().map((c) => c.name));
  if (!userCols.has('password_hash')) {
    db.exec('ALTER TABLE users ADD COLUMN password_hash TEXT DEFAULT NULL');
  }

  const menuCols = new Set(
    db.prepare('PRAGMA table_info(menus)').all().map((c) => c.name)
  );
  if (!menuCols.has('image_url')) {
    db.exec("ALTER TABLE menus ADD COLUMN image_url TEXT DEFAULT ''");
  }

  const favCols = new Set(
    db.prepare('PRAGMA table_info(favorites)').all().map((c) => c.name)
  );
  if (!favCols.has('user_id')) {
    db.exec('ALTER TABLE favorites ADD COLUMN user_id TEXT DEFAULT NULL');
  }

  const orderCols = new Set(
    db.prepare('PRAGMA table_info(wa_orders)').all().map((c) => c.name)
  );
  const orderMigrations = [
    ['client_id', "ALTER TABLE wa_orders ADD COLUMN client_id TEXT DEFAULT 'guest'"],
    ['pickup_time', "ALTER TABLE wa_orders ADD COLUMN pickup_time TEXT DEFAULT 'Secepatnya'"],
    ['voucher_code', 'ALTER TABLE wa_orders ADD COLUMN voucher_code TEXT DEFAULT NULL'],
    ['subtotal', 'ALTER TABLE wa_orders ADD COLUMN subtotal INTEGER NOT NULL DEFAULT 0'],
    ['discount', 'ALTER TABLE wa_orders ADD COLUMN discount INTEGER NOT NULL DEFAULT 0'],
    ['status', "ALTER TABLE wa_orders ADD COLUMN status TEXT NOT NULL DEFAULT 'sent'"]
  ];
  for (const [col, sql] of orderMigrations) {
    if (!orderCols.has(col)) db.exec(sql);
  }

  const insVoucher = db.prepare(`
    INSERT OR IGNORE INTO vouchers (umkm_id, code, title, discount_type, discount_value, min_order, max_discount, quota, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
  `);
  insVoucher.run(null, 'KOPIMEDAN10', 'Diskon 10% (maks Rp15.000)', 'percent', 10, 25000, 15000, 500);
  insVoucher.run(null, 'LOKALIN10', 'Potongan Rp10.000', 'fixed', 10000, 50000, 10000, 500);
  insVoucher.run(null, 'MEDANHEMAT', 'Potongan Rp5.000', 'fixed', 5000, 20000, 5000, 500);

  const insCur = db.prepare(`
    INSERT OR IGNORE INTO curation_collections (slug, title, subtitle, badge, emoji, rules_json, sort_order, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?, 1)
  `);
  insCur.run(
    'kualanamu',
    'Oleh-Oleh Wajib Sebelum ke Kualanamu',
    'Bika ambon, bolu markisa & durian kupas paling dicari',
    '✈️ Kurasi Wisatawan',
    '🍰',
    JSON.stringify({ tag: 'Oleh-Oleh Bandara', minRating: 4.0 }),
    1
  );
  insCur.run(
    'nugas-usu',
    'Spot Nugas & Kopi Ramah Mahasiswa Dekat USU',
    'Wi-Fi kencang, kopi Sidikalang & harga bersahabat',
    '🎓 Favorit Kampus',
    '☕',
    JSON.stringify({ tag: 'Nugas / Wi-Fi', minRating: 4.0 }),
    2
  );
  insCur.run(
    'sarapan-medan',
    'Sarapan Pagi Khas Kota Medan',
    'Buka pagi sejak subuh — roti srikaya hingga soto hangat',
    '🌅 Pagi Ini',
    '🥐',
    JSON.stringify({ tag: 'Sarapan Pagi', minRating: 4.0 }),
    3
  );

  const insPkg = db.prepare(`
    INSERT OR IGNORE INTO promo_packages (code, name, price, duration_days, benefits_json, sort_order, is_active)
    VALUES (?, ?, ?, ?, ?, ?, 1)
  `);
  insPkg.run('dasar', 'Dasar (Gratis)', 0, 30, JSON.stringify(['Listing direktori', 'Tombol WhatsApp', '1 toko (tanpa cabang)']), 1);
  insPkg.run('naik_kelas', 'Usaha Naik Kelas', 49000, 30, JSON.stringify(['Badge Unggulan', 'Prioritas pencarian', 'Insight Data', 'Maksimal 3 toko (2 cabang)']), 2);
  insPkg.run('sultan', 'Eksklusif Sultan', 149000, 30, JSON.stringify(['Posisi teratas Beranda', 'Slot Sponsor Kurasi', 'Insight Lengkap', 'Maksimal 5 toko termasuk cabang']), 3);
  insPkg.run('boost_3d', 'Boost Akhir Pekan', 15000, 3, JSON.stringify(['Status Unggulan 3 hari', 'Prioritas pencarian Medan']), 4);

  seedTagsAndCoords(db);

  // Ensure demo merchant & buyer accounts have a valid scrypt password ('medan123')
  const crypto = require('node:crypto');
  const demoSalt = 'lokalindemosalt1';
  const demoHash = `${demoSalt}:${crypto.scryptSync('medan123', demoSalt, 64).toString('hex')}`;

  db.prepare(`
    INSERT OR IGNORE INTO users (name, phone, role, password_hash)
    VALUES ('Pemilik Warung Kopi Medan Baru', '6281260001122', 'mitra', ?)
  `).run(demoHash);
  db.prepare("UPDATE users SET password_hash = COALESCE(password_hash, ?) WHERE phone IN ('6281260001122', '6281234567899')").run(demoHash);

  const demoOwner = db.prepare("SELECT id FROM users WHERE phone = '6281260001122'").get();
  if (demoOwner) {
    db.prepare("UPDATE umkm SET owner_user_id = ? WHERE slug = 'warung-kopi-medan-baru' AND owner_user_id IS NULL")
      .run(demoOwner.id);
  }
}

function seedTagsAndCoords(db) {
  const defaultTags = [
    ['sarapan-pagi', 'Sarapan Pagi', '🥐'],
    ['nugas-wifi', 'Nugas / Wi-Fi', '💻'],
    ['oleh-oleh-bandara', 'Oleh-Oleh Bandara', '✈️'],
    ['ramah-mahasiswa', 'Ramah Mahasiswa', '🎓'],
    ['halal', 'Halal', '✅']
  ];
  const insTag = db.prepare('INSERT OR IGNORE INTO kebutuhan_tags (slug, label, icon) VALUES (?, ?, ?)');
  for (const [slug, label, icon] of defaultTags) {
    insTag.run(slug, label, icon);
  }

  const tagRows = db.prepare('SELECT id, label FROM kebutuhan_tags').all();
  const tagByLabel = Object.fromEntries(tagRows.map((t) => [t.label, t.id]));

  const districtCoords = {
    'Medan Kota': [3.5852, 98.6889],
    'Medan Baru': [3.5688, 98.6562],
    'Medan Petisah': [3.5917, 98.6624],
    'Medan Polonia': [3.5675, 98.6786],
    'Medan Selayang': [3.5535, 98.6345],
    'Medan Sunggal': [3.5835, 98.6275]
  };

  const umkms = db.prepare('SELECT id, name, category, district, description, open_time, lat, lng FROM umkm').all();
  const updCoord = db.prepare('UPDATE umkm SET lat = ?, lng = ? WHERE id = ?');
  const insUmkmTag = db.prepare('INSERT OR IGNORE INTO umkm_tags (umkm_id, tag_id) VALUES (?, ?)');
  const hasAnyTag = db.prepare('SELECT COUNT(*) AS cnt FROM umkm_tags WHERE umkm_id = ?');

  for (const u of umkms) {
    if (u.lat == null || u.lng == null) {
      const [baseLat, baseLng] = districtCoords[u.district] || [3.5896, 98.6738];
      const lat = Number((baseLat + ((u.id % 5) - 2) * 0.003).toFixed(6));
      const lng = Number((baseLng + (((u.id * 3) % 5) - 2) * 0.003).toFixed(6));
      updCoord.run(lat, lng, u.id);
    }

    if (hasAnyTag.get(u.id).cnt === 0) {
      const text = `${u.name} ${u.category} ${u.description} ${u.district}`.toLowerCase();
      const labels = new Set(['Halal']);
      if (u.open_time && u.open_time <= '08:00') labels.add('Sarapan Pagi');
      if (u.category === 'Kedai Kopi' || text.includes('kopi') || text.includes('wifi')) {
        labels.add('Nugas / Wi-Fi');
        labels.add('Ramah Mahasiswa');
      }
      if (u.category === 'Oleh-Oleh' || text.includes('bika') || text.includes('durian') || text.includes('oleh')) {
        labels.add('Oleh-Oleh Bandara');
      }
      if (u.district === 'Medan Baru' || u.district === 'Medan Selayang' || text.includes('usu')) {
        labels.add('Ramah Mahasiswa');
      }
      for (const lbl of labels) {
        if (tagByLabel[lbl]) insUmkmTag.run(u.id, tagByLabel[lbl]);
      }
    }
  }
}

function seedIfEmpty(db) {
  const row = db.prepare('SELECT COUNT(*) AS cnt FROM umkm').get();
  if (row.cnt > 0) return;

  const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

  const umkmSeed = [
    {
      slug: 'warung-kopi-medan-baru',
      name: 'Warung Kopi Medan Baru',
      category: 'Kedai Kopi',
      district: 'Medan Kota',
      address: 'Jl. Ahmad Yani No. 88, Kesawan',
      landmark: 'Dekat Tjong A Fie Mansion',
      description: 'Kedai kopi legendaris dengan biji Sidikalang pilihan dan roti bakar srikaya panggang arang.',
      story: 'Racikan resep turun-temurun sejak 1968. Biji kopi Sidikalang dipanggang manual dengan arang bakau untuk menjaga aroma khas Medan.',
      whatsapp: '6281260001122',
      phone: '061-4512345',
      open_time: '08:00',
      close_time: '22:00',
      is_verified: 1,
      is_featured: 1,
      package_tier: 'naik_kelas',
      price_range: 'Rp15.000 – Rp45.000',
      views_count: 3420,
      catalog_views: 890,
      wa_clicks: 215,
      emoji: '☕',
      menus: [
        { name: 'Kopi Susu Gula Aren', category: 'Kopi', description: 'Biji Sidikalang + gula aren asli Medan', price: 22000, variants: ['Dingin (Es)', 'Panas'], emoji: '☕', is_bestseller: 1 },
        { name: 'Roti Bakar Srikaya Medan', category: 'Makanan', description: 'Selai srikaya homemade panggang arang', price: 18000, variants: ['Original', 'Tambah Keju'], emoji: '🍞', is_bestseller: 1 },
        { name: 'Teh Tarik Khas Medan', category: 'Non-Kopi', description: 'Teh hitam pekat & susu kental manis', price: 15000, variants: ['Dingin (Es)', 'Panas'], emoji: '🧋', is_bestseller: 0 },
        { name: 'Kopi Sidikalang Hitam', category: 'Kopi', description: 'Seduhan V60 / Tubruk panas atau dingin', price: 20000, variants: ['Tubruk Panas', 'V60 Dingin'], emoji: '☕', is_bestseller: 0 },
        { name: 'Paket Sarapan Medan', category: 'Makanan', description: '1 Roti Bakar Srikaya + 1 Kopi Susu', price: 36000, variants: ['Kopi Dingin', 'Kopi Panas'], emoji: '🥐', is_bestseller: 1 }
      ],
      reviews: [
        { author_name: 'Rian Sembiring', rating: 5, comment: 'Kopi susu gula arennya mantap kali bah! Pesan lewat WA langsung diproses sebelum sampai meja.', reply: null },
        { author_name: 'Anisa Putri Siregar', rating: 4, comment: 'Roti bakar srikaya juara khas Medan. Sedikit masukan bang, parkir motor waktu malam agak padat.', reply: null },
        { author_name: 'Lando Norris', rating: 5, comment: 'Jujur mantap kali! Kopi Sidikalangnya wangi, pesan via WhatsApp cepat kali siapnya.', reply: 'Terima kasih banyak bang Lando! Ditunggu mampir lagi ke Kesawan ya.' }
      ]
    },
    {
      slug: 'bika-ambon-bunda-petisah',
      name: 'Bika Ambon Bunda Petisah',
      category: 'Oleh-Oleh',
      district: 'Medan Petisah',
      address: 'Jl. Mojopahit No. 42, Medan Petisah',
      landmark: 'Seberang Pasar Petisah',
      description: 'Oleh-oleh khas Medan bersarang lembut, dibuat fresh setiap pagi tanpa bahan pengawet.',
      story: 'Usaha rumahan Ibu Farida sejak 2012 yang kini melayani wisatawan dan mahasiswa rantau dengan sistem pre-order cepat via WhatsApp.',
      whatsapp: '6281370002233',
      phone: '061-4528899',
      open_time: '07:00',
      close_time: '20:00',
      is_verified: 1,
      is_featured: 1,
      package_tier: 'sultan',
      price_range: 'Rp45.000 – Rp95.000',
      views_count: 2890,
      catalog_views: 740,
      wa_clicks: 194,
      emoji: '🍰',
      menus: [
        { name: 'Bika Ambon Original (Kotak Besar)', category: 'Oleh-Oleh', description: 'Tekstur bersarang lembut, wangi daun jeruk & serai', price: 75000, variants: ['Utuh', 'Potong 12'], emoji: '🍰', is_bestseller: 1 },
        { name: 'Bika Ambon Pandan Keju', category: 'Oleh-Oleh', description: 'Pandan alami dengan taburan keju parut melimpah', price: 85000, variants: ['Utuh', 'Potong 12'], emoji: '🧀', is_bestseller: 1 },
        { name: 'Bika Ambon Mini Box (Isi 6)', category: 'Oleh-Oleh', description: 'Cocok untuk camilan mahasiswa atau oleh-oleh praktis', price: 45000, variants: ['Mix Rasa', 'Full Original'], emoji: '📦', is_bestseller: 0 },
        { name: 'Bolu Gulung Markisa Medan', category: 'Oleh-Oleh', description: 'Isian selai markisa asli Brastagi', price: 65000, variants: ['Original'], emoji: '🍥', is_bestseller: 0 }
      ],
      reviews: [
        { author_name: 'Sari Hutagalung', rating: 5, comment: 'Oleh-oleh wajib sebelum balik ke Jakarta. Tinggal klik di Lokalin, chat WA langsung disiapkan kotaknya!', reply: 'Makasih kak Sari, semoga selamat sampai Jakarta ya!' },
        { author_name: 'Kevin Tanoto', rating: 5, comment: 'Harum daun jeruknya terasa banget dan masih hangat waktu diambil.', reply: null }
      ]
    },
    {
      slug: 'sate-memeng-kuliner-medan',
      name: 'Sate Memeng & Soto Medan',
      category: 'Kuliner Khas',
      district: 'Medan Baru',
      address: 'Jl. Dr. Mansyur No. 115, Medan Baru',
      landmark: 'Dekat Gerbang USU',
      description: 'Kuliner favorit mahasiswa & warga Medan Baru dengan bumbu kacang kental & kuah soto santan gurih.',
      story: 'Berdiri lebih dari 25 tahun melayani area kampus dan warga sekitar dengan porsi mengenyangkan dan harga ramah mahasiswa.',
      whatsapp: '628116112233',
      phone: '08116112233',
      open_time: '11:00',
      close_time: '23:00',
      is_verified: 1,
      is_featured: 1,
      package_tier: 'naik_kelas',
      price_range: 'Rp20.000 – Rp48.000',
      views_count: 1980,
      catalog_views: 530,
      wa_clicks: 142,
      emoji: '🍢',
      menus: [
        { name: 'Sate Daging Sapi Bumbu Kacang', category: 'Sate', description: '10 tusuk daging empuk + lontong + bawang goreng', price: 35000, variants: ['Pedas', 'Sedang', 'Tidak Pedas'], emoji: '🍢', is_bestseller: 1 },
        { name: 'Sate Padang Kuah Kental', category: 'Sate', description: '10 tusuk sate + kuah rempah kental khas', price: 36000, variants: ['Lontong', 'Tanpa Lontong'], emoji: '🔥', is_bestseller: 1 },
        { name: 'Soto Medan Daging Santan', category: 'Soto', description: 'Kuah santan kuning rempah + perkedel + emping', price: 28000, variants: ['Pakai Nasi', 'Pisah Nasi'], emoji: '🍲', is_bestseller: 0 },
        { name: 'Es Teh Manis Jumbo', category: 'Minuman', description: 'Segar pendamping sate', price: 8000, variants: ['Dingin', 'Kurang Manis'], emoji: '🧊', is_bestseller: 0 }
      ],
      reviews: [
        { author_name: 'Dimas Pratama', rating: 5, comment: 'Langganan anak USU! Bisa pesan dulu lewat WA sebelum jam istirahat biar ga antri.', reply: null }
      ]
    },
    {
      slug: 'galeri-ulos-sibolangit',
      name: 'Galeri Ulos & Tenun Sibolangit',
      category: 'Kain & Ulos',
      district: 'Medan Selayang',
      address: 'Jl. Setia Budi No. 210, Medan Selayang',
      landmark: 'Dekat Ringroad City Walks',
      description: 'Pusat kain tenun Ulos Batak asli, selendang etnik, dan suvenir kain lokal berkualitas.',
      story: 'Menggandeng langsung pengrajin tenun lokal Sumatera Utara agar motif tradisional tetap lestari dan mudah ditemukan wisatawan.',
      whatsapp: '6281533445566',
      phone: '081533445566',
      open_time: '09:00',
      close_time: '19:00',
      is_verified: 1,
      is_featured: 0,
      package_tier: 'dasar',
      price_range: 'Rp95.000 – Rp650.000',
      views_count: 960,
      catalog_views: 310,
      wa_clicks: 64,
      emoji: '🧣',
      menus: [
        { name: 'Ulos Ragidup Tenun Tangan', category: 'Kain Tradisional', description: 'Tenun benang katun premium untuk acara adat', price: 450000, variants: ['Merah Marun', 'Hitam Emas'], emoji: '🧣', is_bestseller: 1 },
        { name: 'Selendang Etnik Batak Modern', category: 'Aksesoris', description: 'Ringan & cocok untuk acara formal maupun kasual', price: 135000, variants: ['Navy Gold', 'Terracotta'], emoji: '✨', is_bestseller: 1 },
        { name: 'Totebag Motif Gorga Medan', category: 'Suvenir', description: 'Kanvas tebal dengan aksen tenun asli', price: 95000, variants: ['Krem', 'Hitam'], emoji: '👜', is_bestseller: 0 }
      ],
      reviews: [
        { author_name: 'Nadia Lumbantobing', rating: 5, comment: 'Motifnya asli dan rapi sekali. Admin WA-nya ramah bantu pilihkan warna.', reply: 'Mauliate kak Nadia!' }
      ]
    },
    {
      slug: 'durian-ucok-iskandar',
      name: 'Kedai Durian Medan Iskandar',
      category: 'Kuliner Khas',
      district: 'Medan Baru',
      address: 'Jl. KH Wahid Hasyim No. 32, Medan Baru',
      landmark: 'Dekat Simpang Iskandar Muda',
      description: 'Durian kupas, pancake durian, dan es durian segar garansi manis.',
      story: 'Menyediakan durian lokal pilihan dari Sidikalang dan Sibolga setiap hari, siap santap di tempat atau dikemas untuk perjalanan.',
      whatsapp: '6281277889900',
      phone: '081277889900',
      open_time: '10:00',
      close_time: '23:30',
      is_verified: 1,
      is_featured: 0,
      package_tier: 'dasar',
      price_range: 'Rp35.000 – Rp120.000',
      views_count: 1540,
      catalog_views: 420,
      wa_clicks: 118,
      emoji: '🟡',
      menus: [
        { name: 'Durian Kupas Medan (900gr)', category: 'Durian', description: 'Daging tebal legit, garansi tukar jika hambar', price: 95000, variants: ['Box Biasa', 'Box + Thermal Bag'], emoji: '📦', is_bestseller: 1 },
        { name: 'Pancake Durian Isi 10', category: 'Dessert', description: 'Kulit tipis lembut isi daging durian murni', price: 75000, variants: ['Original', 'Pandan'], emoji: '🥞', is_bestseller: 1 },
        { name: 'Sop Durian Kental', category: 'Minuman', description: 'Durian kocok + keju + ketan hitam', price: 35000, variants: ['Tanpa Ketan', 'Komplit'], emoji: '🍧', is_bestseller: 0 }
      ],
      reviews: [
        { author_name: 'Bagus Wijaya', rating: 4, comment: 'Durian kupasnya manis legit, packing rapi buat dibawa ke luar kota.', reply: null }
      ]
    },
    {
      slug: 'servis-elektronik-polonia',
      name: 'Medan Tech & Servis Laptop Polonia',
      category: 'Jasa & Servis',
      district: 'Medan Polonia',
      address: 'Jl. Mongonsidi No. 54, Medan Polonia',
      landmark: 'Dekat Taman Ahmad Yani',
      description: 'Jasa servis laptop, upgrade SSD/RAM, dan pembersihan hardware bergaransi untuk mahasiswa & pekerja.',
      story: 'Membantu mahasiswa dan pelaku usaha di Medan dengan estimasi biaya transparan sebelum pengerjaan via WhatsApp.',
      whatsapp: '6285299887766',
      phone: '085299887766',
      open_time: '09:00',
      close_time: '18:30',
      is_verified: 1,
      is_featured: 0,
      package_tier: 'dasar',
      price_range: 'Rp75.000 – Rp450.000',
      views_count: 640,
      catalog_views: 210,
      wa_clicks: 52,
      emoji: '💻',
      menus: [
        { name: 'Cleaning Kipas & Ganti Thermal Paste', category: 'Perawatan', description: 'Mengatasi laptop panas & lemot, pengerjaan 1 jam', price: 120000, variants: ['Standard Paste', 'High-Perf Paste'], emoji: '🛠️', is_bestseller: 1 },
        { name: 'Install Ulang OS & Optimasi', category: 'Software', description: 'Backup data aman + optimasi performa', price: 100000, variants: ['Dengan Backup', 'Clean Install'], emoji: '💿', is_bestseller: 0 },
        { name: 'Pengecekan Kerusakan Hardware', category: 'Diagnosa', description: 'Cek komponen menyeluruh sebelum perbaikan', price: 50000, variants: ['Datang ke Toko'], emoji: '🔍', is_bestseller: 0 }
      ],
      reviews: [
        { author_name: 'Fajar Hakim', rating: 5, comment: 'Transparan banget harganya. Konsultasi dulu via WA baru antar laptopnya.', reply: null }
      ]
    }
  ];

  const insertUmkm = db.prepare(`
    INSERT INTO umkm (
      slug, name, category, district, address, landmark, description, story,
      whatsapp, phone, open_time, close_time, is_verified, is_featured,
      package_tier, price_range, rating, review_count, views_count, catalog_views, wa_clicks, emoji
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertSchedule = db.prepare(`
    INSERT INTO schedules (umkm_id, day_index, day_name, is_open, open_time, close_time)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const insertMenu = db.prepare(`
    INSERT INTO menus (umkm_id, name, category, description, price, variants_json, emoji, is_bestseller, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
  `);

  const insertReview = db.prepare(`
    INSERT INTO reviews (umkm_id, author_name, rating, comment, reply, replied_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  db.exec('BEGIN');
  try {
    for (const u of umkmSeed) {
      const avgRating = u.reviews.length
        ? Number((u.reviews.reduce((a, r) => a + r.rating, 0) / u.reviews.length).toFixed(1))
        : 4.8;

      const info = insertUmkm.run(
        u.slug, u.name, u.category, u.district, u.address, u.landmark,
        u.description, u.story, u.whatsapp, u.phone, u.open_time, u.close_time,
        u.is_verified, u.is_featured, u.package_tier, u.price_range,
        avgRating, u.reviews.length, u.views_count, u.catalog_views, u.wa_clicks, u.emoji
      );
      const umkmId = Number(info.lastInsertRowid);

      for (let i = 0; i < days.length; i++) {
        const isSunday = i === 6 && u.slug === 'servis-elektronik-polonia';
        insertSchedule.run(umkmId, i, days[i], isSunday ? 0 : 1, u.open_time, u.close_time);
      }

      for (const m of u.menus) {
        insertMenu.run(
          umkmId, m.name, m.category, m.description, m.price,
          JSON.stringify(m.variants || []), m.emoji || '🍽️', m.is_bestseller ? 1 : 0
        );
      }

      for (const r of u.reviews) {
        insertReview.run(
          umkmId, r.author_name, r.rating, r.comment,
          r.reply || null, r.reply ? new Date().toISOString() : null
        );
      }
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

module.exports = { getDb };
