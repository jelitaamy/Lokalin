// ---------- LUCIDE SVG ICON HELPER ----------
const LUCIDE_PATHS = {
  'home': '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  'compass': '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  'shopping-bag': '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  'heart': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  'receipt': '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
  'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  'utensils': '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  'message-square': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  'sparkles': '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
  'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'star': '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
  'minus': '<path d="M5 12h14"/>',
  'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'trash': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  'ticket': '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
  'coffee': '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
  'gift': '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
  'scissors': '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
  'wrench': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  'grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  'edit': '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  'store': '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/>',
  'eye': '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  'trending-up': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  'qr-code': '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
  'award': '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  'zap': '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
  'calendar': '<rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
  'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'menu': '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
  'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>'
};

function icon(name, size = 18, opts = {}) {
  const path = LUCIDE_PATHS[name] || LUCIDE_PATHS['grid'];
  const fill = opts.fill || 'none';
  const stroke = opts.stroke || 'currentColor';
  const cls = opts.className ? `lucide-icon ${opts.className}` : 'lucide-icon';
  const titleAttr = opts.title ? ` title="${esc(opts.title)}"` : '';
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${titleAttr}>${path}</svg>`;
}

// ---------- PHOTO MAPPING & FALLBACK ----------
function getUmkmPhoto(u) {
  if (!u) return '';
  if (u.image_url) return u.image_url;
  const slug = String(u.slug || '').toLowerCase();
  const cat = String(u.category || '').toLowerCase();
  const name = String(u.name || '').toLowerCase();
  if (slug.includes('bika') || name.includes('bika') || cat.includes('oleh')) return '/images/bika-ambon.jpg';
  if (slug.includes('kopi') || name.includes('kopi') || cat.includes('kopi')) return '/images/kopi-medan.jpg';
  if (slug.includes('sate') || name.includes('sate') || name.includes('soto')) return '/images/sate-soto.jpg';
  if (slug.includes('ulos') || name.includes('ulos') || cat.includes('ulos') || cat.includes('kain')) return '/images/ulos-tenun.jpg';
  if (slug.includes('durian') || name.includes('durian')) return '/images/durian-medan.jpg';
  if (slug.includes('servis') || name.includes('servis') || cat.includes('jasa')) return '/images/servis-laptop.jpg';
  return '';
}

function getMenuPhoto(m, umkm) {
  if (m && m.image_url) return m.image_url;
  const n = String(m?.name || '').toLowerCase();
  if (n.includes('bika') || n.includes('bolu')) return '/images/bika-ambon.jpg';
  if (n.includes('kopi') || n.includes('roti') || n.includes('teh') || n.includes('sarapan')) return '/images/kopi-medan.jpg';
  if (n.includes('sate') || n.includes('soto')) return '/images/sate-soto.jpg';
  if (n.includes('ulos') || n.includes('selendang') || n.includes('totebag')) return '/images/ulos-tenun.jpg';
  if (n.includes('durian') || n.includes('pancake')) return '/images/durian-medan.jpg';
  if (n.includes('servis') || n.includes('laptop') || n.includes('instal')) return '/images/servis-laptop.jpg';
  return getUmkmPhoto(umkm);
}

function getInitials(name) {
  const words = String(name || 'L').trim().split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function renderPhoto(src, alt, frameClass = '', fallbackLabel = 'L', fontSize = 22) {
  const initials = esc(getInitials(fallbackLabel || alt));
  if (!src) {
    return `<div class="photo-frame ${frameClass}"><div class="photo-fallback" style="font-size:${fontSize}px;">${icon('store', Math.max(18, Math.round(fontSize * 0.9)))}<span>${initials}</span></div></div>`;
  }
  return `
    <div class="photo-frame ${frameClass}">
      <img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.outerHTML='<div class=&quot;photo-fallback&quot; style=&quot;font-size:${fontSize}px;&quot;>${initials}</div>'" />
    </div>
  `;
}

// ---------- CONSTANTS & STATE ----------
const BUYER_TABS = [
  { id: 'beranda', label: 'Beranda', icon: 'home' },
  { id: 'jelajah', label: 'Jelajahi', icon: 'compass' },
  { id: 'keranjang', label: 'Keranjang', icon: 'shopping-bag' },
  { id: 'favorit', label: 'Favorit', icon: 'heart' },
  { id: 'riwayat', label: 'Riwayat', icon: 'receipt' }
];

const MITRA_TABS = [
  { id: 'dashboard', label: 'Dasbor', icon: 'layout-dashboard' },
  { id: 'katalog', label: 'Katalog', icon: 'utensils' },
  { id: 'jadwal', label: 'Jam buka', icon: 'clock' },
  { id: 'ulasan', label: 'Ulasan', icon: 'message-square' },
  { id: 'promosi', label: 'Promosi', icon: 'sparkles' },
  { id: 'profil', label: 'Profil toko', icon: 'store' }
];

const CATEGORIES = [
  { id: 'Semua', label: 'Semua', icon: 'grid', img: '/images/kopi-medan.jpg' },
  { id: 'Kuliner Khas', label: 'Kuliner khas', icon: 'utensils', img: '/images/sate-soto.jpg' },
  { id: 'Kedai Kopi', label: 'Kedai kopi', icon: 'coffee', img: '/images/kopi-medan.jpg' },
  { id: 'Oleh-Oleh', label: 'Oleh-oleh', icon: 'gift', img: '/images/bika-ambon.jpg' },
  { id: 'Kain & Ulos', label: 'Kain & ulos', icon: 'scissors', img: '/images/ulos-tenun.jpg' },
  { id: 'Jasa & Servis', label: 'Jasa & servis', icon: 'wrench', img: '/images/servis-laptop.jpg' }
];

const DISTRICTS = [
  'Semua Lokasi',
  'Medan Amplas',
  'Medan Area',
  'Medan Barat',
  'Medan Baru',
  'Medan Belawan',
  'Medan Deli',
  'Medan Denai',
  'Medan Helvetia',
  'Medan Johor',
  'Medan Kota',
  'Medan Labuhan',
  'Medan Maimun',
  'Medan Marelan',
  'Medan Perjuangan',
  'Medan Petisah',
  'Medan Polonia',
  'Medan Selayang',
  'Medan Sunggal',
  'Medan Tembung',
  'Medan Timur',
  'Medan Tuntungan'
];

const KEBUTUHAN_TAGS = [
  { id: 'Sarapan Pagi', label: 'Sarapan pagi' },
  { id: 'Nugas / Wi-Fi', label: 'Nugas / Wi-Fi' },
  { id: 'Oleh-Oleh Bandara', label: 'Oleh-oleh bandara' },
  { id: 'Ramah Mahasiswa', label: 'Ramah mahasiswa' },
  { id: 'Halal', label: 'Halal' }
];

const DISTRICT_COORDS = {
  'Medan Amplas': { lat: 3.5392, lng: 98.7115 },
  'Medan Area': { lat: 3.5795, lng: 98.7042 },
  'Medan Barat': { lat: 3.6062, lng: 98.6685 },
  'Medan Baru': { lat: 3.5688, lng: 98.6562 },
  'Medan Belawan': { lat: 3.7785, lng: 98.6836 },
  'Medan Deli': { lat: 3.6584, lng: 98.6689 },
  'Medan Denai': { lat: 3.5692, lng: 98.7204 },
  'Medan Helvetia': { lat: 3.6054, lng: 98.6348 },
  'Medan Johor': { lat: 3.5322, lng: 98.6651 },
  'Medan Kota': { lat: 3.5852, lng: 98.6889 },
  'Medan Labuhan': { lat: 3.7138, lng: 98.6815 },
  'Medan Maimun': { lat: 3.5701, lng: 98.6845 },
  'Medan Marelan': { lat: 3.6945, lng: 98.6495 },
  'Medan Perjuangan': { lat: 3.6041, lng: 98.6982 },
  'Medan Petisah': { lat: 3.5917, lng: 98.6624 },
  'Medan Polonia': { lat: 3.5675, lng: 98.6786 },
  'Medan Selayang': { lat: 3.5535, lng: 98.6345 },
  'Medan Sunggal': { lat: 3.5835, lng: 98.6275 },
  'Medan Tembung': { lat: 3.6025, lng: 98.7195 },
  'Medan Timur': { lat: 3.6088, lng: 98.6852 },
  'Medan Tuntungan': { lat: 3.5236, lng: 98.6152 }
};

function loadSession() {
  try {
    const raw = localStorage.getItem('lokalin_session');
    return raw ? JSON.parse(raw) : { token: '', user: null };
  } catch {
    return { token: '', user: null };
  }
}

const initialSession = loadSession();

const state = {
  tab: 'landing',
  lastBuyerTab: 'beranda',
  role: initialSession.user?.role === 'mitra' ? 'mitra' : 'buyer',
  loginRole: 'buyer',
  loginMode: 'password', // password | otp
  authStep: 'form', // form | otp
  authMethod: 'wa',
  authName: '',
  authIdentifier: '',
  authPassword: '',
  authError: '',
  stats: { umkm_count: 6, menu_count: 22, review_count: 10, district_count: 5 },
  umkmList: [],
  curations: [],
  selectedKurasiDetail: null,
  promoPackages: [],
  orderHistory: [],
  stamps: {},
  selectedUmkm: null,
  detailTab: 'menu',
  jelajahMode: 'list',
  cartStep: 'cart',
  cartDelivery: 'Ambil Sendiri',
  cartPickupTime: 'Secepatnya',
  cartPickupCustom: '',
  cartBuyerName: initialSession.user?.name || '',
  cartNotes: '',
  cartVoucherInput: '',
  cartVoucher: null, // validated from backend /api/vouchers/validate
  cartVoucherMsg: '',
  cartVoucherErr: false,
  filters: {
    q: '',
    category: 'Semua',
    district: 'Semua Lokasi',
    needTag: 'Semua',
    openOnly: false,
    nearbyOnly: false,
    promoOnly: false,
    sort: 'featured'
  },
  radarSelectedId: null,
  userCoords: { lat: 3.5896, lng: 98.6738, label: 'Pusat Kota Medan' },
  cart: { umkmId: null, umkmName: '', whatsapp: '', items: [] },
  merchantStores: [],
  mitraUmkmId: null,
  mitraDetail: null,
  mitraMetrics: null,
  mitraInsights: null,
  mitraOrders: [],
  mitraSubTab: 'dashboard',
  reviewFilter: 'unreplied',
  clientId: getClientId(),
  token: initialSession.token || '',
  user: initialSession.user || null
};

// ---------- STORAGE & FORMATTERS ----------
function getClientId() {
  let id = localStorage.getItem('lokalin_client_id');
  if (!id) {
    id = 'client-' + Math.random().toString(36).slice(2, 10);
    localStorage.setItem('lokalin_client_id', id);
  }
  return id;
}

function getActiveScopeId() {
  return state.user?.id ? `user-${state.user.id}` : state.clientId;
}

function saveSession(token, user) {
  const prevUserId = state.user?.id || null;
  const nextUserId = user?.id || null;
  state.token = token || '';
  state.user = user || null;
  if (token && user) {
    localStorage.setItem('lokalin_session', JSON.stringify({ token, user }));
    if (prevUserId !== nextUserId || !state.cartBuyerName) {
      state.cartBuyerName = user.name || '';
    }
  } else {
    localStorage.removeItem('lokalin_session');
    if (prevUserId !== null) state.cartBuyerName = '';
  }
  if (prevUserId !== nextUserId) {
    state.cart = { umkmId: null, umkmName: '', whatsapp: '', items: [] };
    state.cartVoucher = null;
    state.cartVoucherMsg = '';
    state.cartStep = 'cart';
    state.orderHistory = [];
    loadCartFromServer();
    fetchOrderHistory();
    fetchUmkmList();
  }
  syncHeaderAndNav();
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRp(num) {
  return 'Rp' + Number(num || 0).toLocaleString('id-ID');
}

function formatWib(timeStr) {
  if (!timeStr) return '08.00 WIB';
  return `${String(timeStr).replace(':', '.')} WIB`;
}

function formatRating(r, reviewCount = 1) {
  if (Number(reviewCount) === 0 || Number(r) === 0) return 'Baru';
  return Number(r || 0).toFixed(1).replace('.', ',');
}

function formatCategoryLabel(cat) {
  const map = {
    'Kuliner Khas': 'Kuliner khas',
    'Kedai Kopi': 'Kedai kopi',
    'Oleh-Oleh': 'Oleh-oleh',
    'Kain & Ulos': 'Kain & ulos',
    'Jasa & Servis': 'Jasa & servis'
  };
  return map[cat] || cat || '';
}

function formatNeedLabel(tag) {
  const map = {
    'Sarapan Pagi': 'Sarapan pagi',
    'Nugas / Wi-Fi': 'Nugas / Wi-Fi',
    'Oleh-Oleh Bandara': 'Oleh-oleh bandara',
    'Ramah Mahasiswa': 'Ramah mahasiswa',
    'Halal': 'Halal'
  };
  return map[tag] || tag || '';
}

function cleanAddressWithDistrict(address, district) {
  const addr = String(address || '').trim();
  const dist = String(district || '').trim();
  if (!addr) return dist;
  if (!dist) return addr;
  if (addr.toLowerCase().includes(dist.toLowerCase())) return addr;
  return `${addr}, ${dist}`;
}

function getUmkmCoords(u) {
  if (typeof u.lat === 'number' && typeof u.lng === 'number') return { lat: u.lat, lng: u.lng };
  const base = DISTRICT_COORDS[u.district] || { lat: 3.5896, lng: 98.6738 };
  const seed = Number(u.id || 1);
  return { lat: base.lat + ((seed % 5) - 2) * 0.004, lng: base.lng + (((seed * 3) % 5) - 2) * 0.004 };
}

function getDistanceKm(u) {
  if (typeof u.distance_km === 'number') return u.distance_km;
  const c = getUmkmCoords(u);
  const R = 6371;
  const dLat = ((c.lat - state.userCoords.lat) * Math.PI) / 180;
  const dLng = ((c.lng - state.userCoords.lng) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos((state.userCoords.lat * Math.PI) / 180) * Math.cos((c.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getUmkmNeedTags(u) {
  return Array.isArray(u.tags) ? u.tags : [];
}

function getFilteredUmkmList(applyJelajahToggles = false) {
  const list = state.umkmList.filter((u) => {
    if (state.filters.category !== 'Semua' && u.category !== state.filters.category) return false;
    if (state.filters.district !== 'Semua Lokasi' && u.district !== state.filters.district) return false;
    if (state.filters.needTag !== 'Semua' && !getUmkmNeedTags(u).includes(state.filters.needTag)) return false;
    if (state.filters.promoOnly && !(u.vouchers && u.vouchers.length > 0)) return false;
    if (applyJelajahToggles && state.filters.openOnly && !u.is_open_now) return false;
    return true;
  });
  const sortMode = applyJelajahToggles ? (state.filters.nearbyOnly ? 'nearby' : state.filters.sort) : 'featured';
  if (sortMode === 'nearby') {
    return [...list].sort((a, b) => getDistanceKm(a) - getDistanceKm(b));
  }
  if (sortMode === 'rating') {
    return [...list].sort((a, b) => (Number(b.rating || 0) - Number(a.rating || 0)) || (Number(b.review_count || 0) - Number(a.review_count || 0)));
  }
  if (sortMode === 'popular') {
    return [...list].sort((a, b) => (Number(b.views_count || 0) - Number(a.views_count || 0)) || (Number(b.rating || 0) - Number(a.rating || 0)));
  }
  return list;
}

// ---------- API CLIENT (ALWAYS SENDS AUTH TOKEN) ----------
async function api(path, opts = {}) {
  const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
  if (state.token && !headers.Authorization) {
    headers.Authorization = `Bearer ${state.token}`;
  }
  const res = await fetch(path, { ...opts, headers });
  const json = await res.json().catch(() => ({ ok: false, error: 'Respons server tidak valid' }));
  if (!res.ok || !json.ok) {
    const err = new Error(json.error || `Gagal memuat (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return json;
}

async function uploadMenuImageFile(file) {
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 900;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => reject(new Error('File gambar tidak dapat dibaca'));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('Gagal membaca file'));
    reader.readAsDataURL(file);
  });

  const res = await api('/api/uploads/menu-image', {
    method: 'POST',
    body: JSON.stringify({ filename: file.name, dataUrl })
  });
  return res.data.url;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 3200);
}

function showOtpSimBanner(method, identifier, code) {
  const el = document.getElementById('otp-sim-banner');
  if (!el || !code) return;
  el.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
      <div>
        <div style="font-size:11.5px;font-weight:600;color:var(--gold);text-transform:uppercase;letter-spacing:0.04em;">
          Pesan ${method === 'email' ? 'Email' : 'WhatsApp'} Masuk
        </div>
        <div style="font-size:13px;margin-top:4px;color:var(--sand);">
          Kode verifikasi untuk <strong>${esc(identifier)}</strong>:
        </div>
        <div class="tabular" style="font-size:24px;font-weight:800;letter-spacing:0.22em;color:#FFFFFF;margin-top:4px;">${esc(code)}</div>
      </div>
      <button type="button" id="btn-close-otp-banner" style="color:var(--gold);padding:4px;" aria-label="Tutup">${icon('x', 18)}</button>
    </div>
  `;
  el.classList.remove('hidden');
  document.getElementById('btn-close-otp-banner').onclick = () => el.classList.add('hidden');
}

function hideOtpSimBanner() {
  document.getElementById('otp-sim-banner')?.classList.add('hidden');
}

// ---------- CART SYNC WITH BACKEND /api/cart ----------
async function loadCartFromServer() {
  if (!state.user || !state.token) {
    state.cart = { umkmId: null, umkmName: '', whatsapp: '', items: [] };
    updateCartUI();
    renderBottomNav();
    return;
  }
  const scopeId = getActiveScopeId();
  try {
    const res = await api(`/api/cart?clientId=${encodeURIComponent(scopeId)}`);
    const data = res.data || { umkm_id: null, items: [] };
    if (data.umkm_id && Array.isArray(data.items) && data.items.length > 0) {
      const store = state.umkmList.find((u) => Number(u.id) === Number(data.umkm_id));
      state.cart = {
        umkmId: Number(data.umkm_id),
        umkmName: store?.name || data.items[0]?.umkmName || 'UMKM Medan',
        whatsapp: store?.whatsapp || '',
        items: data.items
      };
    } else {
      state.cart = { umkmId: null, umkmName: '', whatsapp: '', items: [] };
    }
  } catch {
    state.cart = { umkmId: null, umkmName: '', whatsapp: '', items: [] };
  }
  updateCartUI();
  renderBottomNav();
}

async function syncCartToServer() {
  const scopeId = getActiveScopeId();
  updateCartUI();
  renderBottomNav();
  try {
    if (!state.cart.items.length) {
      await api(`/api/cart?clientId=${encodeURIComponent(scopeId)}`, { method: 'DELETE' });
    } else {
      await api('/api/cart', {
        method: 'PUT',
        body: JSON.stringify({
          client_id: scopeId,
          umkm_id: state.cart.umkmId,
          items: state.cart.items
        })
      });
    }
  } catch (err) {
    console.warn('Cart sync warning:', err.message);
  }
}

// ---------- DATA FETCHERS ----------
async function fetchPlatformStats() {
  try {
    const res = await api('/api/stats');
    if (res.data) state.stats = res.data;
  } catch {}
}

async function fetchUmkmList() {
  const params = new URLSearchParams({
    q: state.filters.q,
    category: state.filters.category,
    district: state.filters.district,
    clientId: getActiveScopeId()
  });
  try {
    const res = await api(`/api/umkm?${params.toString()}`);
    state.umkmList = Array.isArray(res.data) ? res.data : [];
  } catch (err) {
    showToast(err.message);
  }
}

async function fetchCurations() {
  try {
    const res = await api('/api/curations');
    state.curations = Array.isArray(res.data) ? res.data : [];
  } catch {}
}

async function fetchPromoPackages() {
  try {
    const res = await api('/api/promo-packages');
    state.promoPackages = Array.isArray(res.data) ? res.data : [];
  } catch {}
}

async function fetchOrderHistory() {
  if (!state.token || !state.user) {
    state.orderHistory = [];
    return;
  }
  try {
    const res = await api(`/api/orders?clientId=${encodeURIComponent(getActiveScopeId())}`);
    state.orderHistory = Array.isArray(res.data) ? res.data : [];
  } catch {
    state.orderHistory = [];
  }
}

async function fetchStamps() {
  try {
    const res = await api(`/api/stamps?clientId=${encodeURIComponent(getActiveScopeId())}`);
    state.stamps = res.data || {};
  } catch {
    state.stamps = {};
  }
}

async function openKurasiDetail(slug) {
  try {
    const res = await api(`/api/curations/${encodeURIComponent(slug)}?clientId=${encodeURIComponent(getActiveScopeId())}`);
    state.selectedKurasiDetail = res.data;
    state.tab = 'kurasi-detail';
    state.role = 'buyer';
    setHashSilent(`kurasi/${slug}`);
    syncHeaderAndNav();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    showToast(err.message);
  }
}

async function openUmkmDetail(umkmId, defaultTab = 'menu') {
  if (['beranda', 'jelajah', 'favorit', 'riwayat'].includes(state.tab)) {
    state.lastBuyerTab = state.tab;
  }
  try {
    const res = await api(`/api/umkm/${umkmId}?clientId=${encodeURIComponent(getActiveScopeId())}`);
    state.selectedUmkm = res.data;
    state.detailTab = defaultTab;
    state.tab = 'detail';
    state.role = 'buyer';
    setHashSilent(`umkm/${umkmId}`);
    syncHeaderAndNav();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    showToast(err.message);
  }
}

async function toggleFavorite(umkmId, e) {
  if (e) e.stopPropagation();
  try {
    const res = await api('/api/favorites/toggle', {
      method: 'POST',
      body: JSON.stringify({ umkm_id: umkmId, client_id: getActiveScopeId() })
    });
    const nextFav = Boolean(res.is_favorite);
    const item = state.umkmList.find((u) => Number(u.id) === Number(umkmId));
    if (item) item.is_favorite = nextFav;
    if (state.selectedUmkm && Number(state.selectedUmkm.id) === Number(umkmId)) {
      state.selectedUmkm.is_favorite = nextFav;
    }
    showToast(nextFav ? 'Disimpan ke favorit' : 'Dihapus dari favorit');
    render();
    document.querySelectorAll(`[data-fav-id="${umkmId}"]`).forEach((btn) => {
      btn.classList.remove('heart-pop');
      void btn.offsetWidth;
      btn.classList.add('heart-pop');
    });
  } catch (err) {
    showToast(err.message);
  }
}

// ---------- MERCHANT DATA FETCHERS (STRICT OWNERSHIP) ----------
async function loadMerchantStoresAndData() {
  if (!state.token || !state.user) {
    state.merchantStores = [];
    state.mitraDetail = null;
    return;
  }
  try {
    const storesRes = await api('/api/merchant/stores');
    state.merchantStores = Array.isArray(storesRes.data) ? storesRes.data : [];
    if (state.merchantStores.length === 0) {
      state.mitraUmkmId = null;
      state.mitraDetail = null;
      state.mitraMetrics = null;
      state.mitraInsights = null;
      state.mitraOrders = [];
      return;
    }
    if (!state.mitraUmkmId || !state.merchantStores.some((s) => Number(s.id) === Number(state.mitraUmkmId))) {
      state.mitraUmkmId = state.merchantStores[0].id;
    }
    const [detailRes, metricsRes, ordersRes, insightsRes] = await Promise.all([
      api(`/api/umkm/${state.mitraUmkmId}?noTrack=1`),
      api(`/api/umkm/${state.mitraUmkmId}/metrics`),
      api(`/api/umkm/${state.mitraUmkmId}/orders`),
      api(`/api/umkm/${state.mitraUmkmId}/insights`)
    ]);
    state.mitraDetail = detailRes.data;
    state.mitraMetrics = metricsRes.data;
    state.mitraOrders = ordersRes.data || [];
    state.mitraInsights = insightsRes;
    if (state.mitraDetail?.package_tier === 'sultan' && state.merchantStores.length > 1) {
      const bRes = await api('/api/merchant/branches-summary').catch(() => ({ data: [] }));
      state.mitraBranchSummary = bRes.data || [];
    } else {
      state.mitraBranchSummary = [];
    }
  } catch (err) {
    showToast(err.message);
  }
}

// ---------- BOTTOM NAV & HEADER SYNC ----------
function getActiveNavIndex() {
  if (state.role === 'mitra') {
    const idx = MITRA_TABS.findIndex((t) => t.id === state.mitraSubTab);
    return idx >= 0 ? idx : 0;
  }
  let mappedTab = state.tab;
  if (mappedTab === 'detail' || mappedTab === 'kurasi' || mappedTab === 'kurasi-detail') {
    mappedTab = state.lastBuyerTab === 'jelajah' ? 'jelajah' : 'beranda';
  }
  const idx = BUYER_TABS.findIndex((t) => t.id === mappedTab);
  return idx >= 0 ? idx : 0;
}

function renderBottomNav() {
  const dock = document.getElementById('bottom-nav-dock');
  const itemsRoot = document.getElementById('bnav-items');
  const fabCircle = document.getElementById('bnav-fab-circle');
  if (!dock || !itemsRoot || !fabCircle) return;

  const tabs = state.role === 'mitra' ? MITRA_TABS : BUYER_TABS;
  const activeIdx = getActiveNavIndex();
  const totalQty = state.cart.items.reduce((s, it) => s + it.qty, 0);

  dock.style.setProperty('--active-index', String(activeIdx));
  const activeTab = tabs[activeIdx] || tabs[0];
  const fabBadge = activeTab.id === 'keranjang' && totalQty > 0
    ? `<span class="bnav-cart-badge tabular">${totalQty}</span>` : '';
  fabCircle.innerHTML = `${icon(activeTab.icon, 22)}${fabBadge}`;

  itemsRoot.innerHTML = tabs.map((t, idx) => {
    const isActive = idx === activeIdx;
    const badge = t.id === 'keranjang' && totalQty > 0 && !isActive
      ? `<span class="bnav-cart-badge tabular">${totalQty}</span>` : '';
    return `
      <button type="button" class="bnav-item ${isActive ? 'active' : ''}" data-nav-id="${t.id}" ${isActive ? 'aria-current="page"' : ''}>
        <span class="bnav-item-icon">${icon(t.icon, 20)}${badge}</span>
        <span class="bnav-item-label">${esc(t.label)}</span>
      </button>
    `;
  }).join('');

  itemsRoot.querySelectorAll('.bnav-item').forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.navId;
      if (state.role === 'mitra') {
        state.mitraSubTab = id;
        navigateTo(`mitra/${id}`);
      } else {
        navigateTo(id);
      }
    };
  });
}

let lastCartQty = 0;
function updateCartUI() {
  const totalQty = state.cart.items.reduce((s, it) => s + it.qty, 0);
  const totalPrice = state.cart.items.reduce((s, it) => s + it.qty * it.price, 0);
  const sticky = document.getElementById('sticky-cart-bar');
  if (!sticky) return;
  const showSticky = totalQty > 0 && state.role === 'buyer' && state.tab === 'detail';
  sticky.classList.toggle('hidden', !showSticky);
  const countEl = document.getElementById('sticky-cart-count');
  countEl.textContent = `${totalQty} item`;
  document.getElementById('sticky-cart-total').textContent = formatRp(totalPrice);
  if (totalQty !== lastCartQty) {
    lastCartQty = totalQty;
    countEl.classList.remove('badge-bump');
    void countEl.offsetWidth;
    countEl.classList.add('badge-bump');
    document.querySelectorAll('.bnav-cart-badge').forEach((b) => {
      b.classList.remove('badge-bump');
      void b.offsetWidth;
      b.classList.add('badge-bump');
    });
  }
}

function syncHeaderAndNav() {
  const navCenter = document.getElementById('topbar-nav-center');
  const actions = document.getElementById('topbar-actions');
  const dock = document.getElementById('bottom-nav-dock');
  const mainWrap = document.getElementById('main-wrap');

  const isPublicOrAuth = ['landing', 'login', 'register-buyer', 'register-merchant'].includes(state.tab);
  const isMerchantArea = state.tab === 'mitra';

  if (dock) dock.classList.toggle('hidden', isPublicOrAuth || isMerchantArea);
  if (mainWrap) mainWrap.classList.toggle('no-dock', isPublicOrAuth || isMerchantArea);
  document.body.classList.toggle('is-mitra', isMerchantArea);
  document.body.classList.toggle('mitra-sidebar-collapsed', Boolean(isMerchantArea && state.mitraSidebarCollapsed));

  const topbarInner = document.querySelector('.topbar-inner');
  if (topbarInner) {
    let toggleBtn = document.getElementById('btn-mitra-sidebar-toggle');
    if (isMerchantArea) {
      if (!toggleBtn) {
        toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.id = 'btn-mitra-sidebar-toggle';
        toggleBtn.className = 'mitra-sidebar-toggle';
        toggleBtn.setAttribute('aria-label', 'Buka atau tutup menu toko');
        toggleBtn.innerHTML = icon('menu', 20);
        toggleBtn.onclick = () => {
          state.mitraSidebarCollapsed = !state.mitraSidebarCollapsed;
          document.body.classList.toggle('mitra-sidebar-collapsed', state.mitraSidebarCollapsed);
          toggleBtn.setAttribute('aria-expanded', String(!state.mitraSidebarCollapsed));
        };
        topbarInner.insertBefore(toggleBtn, topbarInner.firstChild);
      }
      toggleBtn.classList.remove('hidden');
      toggleBtn.setAttribute('aria-expanded', String(!state.mitraSidebarCollapsed));
    } else if (toggleBtn) {
      toggleBtn.classList.add('hidden');
    }
  }

  if (navCenter) {
    if (isPublicOrAuth) {
      navCenter.innerHTML = `
        <a href="#beranda" class="landing-nav-link" data-nav-route="beranda">Jelajah UMKM</a>
        <a href="#cara-kerja" class="landing-nav-link" data-scroll-sec="cara-kerja">Cara kerja</a>
        <a href="#paket-mitra" class="landing-nav-link" data-scroll-sec="paket-mitra">Paket mitra</a>
        <a href="#pertanyaan" class="landing-nav-link" data-scroll-sec="pertanyaan">Pertanyaan</a>
      `;
    } else {
      navCenter.innerHTML = '';
    }
  }

  if (actions) {
    if (isPublicOrAuth) {
      actions.innerHTML = state.user
        ? `
          <button type="button" class="btn-primary btn-primary-sm" data-nav-route="${state.user.role === 'mitra' ? 'mitra/dashboard' : 'beranda'}">
            ${state.user.role === 'mitra' ? 'Portal Merchant' : 'Masuk Beranda'}
          </button>
          <button type="button" class="btn-outline btn-outline-sm" id="btn-header-logout">Keluar</button>
        `
        : `
          <button type="button" class="btn-ghost-header" data-nav-route="login">Masuk</button>
          <button type="button" class="btn-primary btn-primary-sm" data-nav-route="register-merchant">Daftar merchant</button>
        `;
    } else if (isMerchantArea) {
      const initials = String(state.user?.name || 'M').trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() || '').join('') || 'M';
      actions.innerHTML = `
        <button type="button" class="topbar-user-pill" id="btn-auth-account">
          <span class="topbar-user-avatar">${esc(initials)}</span>
          <span class="topbar-user-name">${esc(state.user?.name || 'Merchant')}</span>
        </button>
      `;
    } else {
      actions.innerHTML = state.user
        ? `
          <button type="button" class="btn-ghost-header" id="btn-auth-account">${esc(state.user.name.split(' ')[0])}</button>
          <button type="button" class="btn-outline btn-outline-sm" id="btn-header-logout">Keluar</button>
        `
        : `
          <button type="button" class="btn-ghost-header" data-nav-route="login">Masuk</button>
          <button type="button" class="btn-primary btn-primary-sm" data-nav-route="register-buyer">Daftar pembeli</button>
        `;
    }
  }

  document.querySelectorAll('#topbar-nav-center [data-nav-route], #topbar-actions [data-nav-route]').forEach((el) => {
    el.onclick = (e) => {
      e.preventDefault();
      navigateTo(el.dataset.navRoute);
    };
  });

  document.querySelectorAll('[data-scroll-sec]').forEach((el) => {
    el.onclick = (e) => {
      e.preventDefault();
      const targetId = el.dataset.scrollSec;
      if (state.tab !== 'landing') {
        navigateTo('landing').then(() => {
          setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' }), 80);
        });
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
    };
  });

  const accBtn = document.getElementById('btn-auth-account');
  if (accBtn) accBtn.onclick = () => openAccountModal();

  const logoutBtn = document.getElementById('btn-header-logout');
  if (logoutBtn) logoutBtn.onclick = confirmLogout;

  updateCartUI();
  if (!isPublicOrAuth && !isMerchantArea) renderBottomNav();
}

function confirmLogout() {
  openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <h2 style="font-size:19px;">Keluar dari akun?</h2>
      <button type="button" class="icon-circle-btn" id="modal-close" aria-label="Tutup">${icon('x', 18)}</button>
    </div>
    <p style="font-size:14px;color:var(--text-secondary);margin-bottom:18px;">
      Anda sedang masuk sebagai <strong>${esc(state.user?.name || 'Pengguna')}</strong>. Anda harus masuk kembali untuk mengakses akun atau Portal Merchant.
    </p>
    <div style="display:flex;gap:10px;">
      <button type="button" class="btn-outline" id="btn-cancel-logout" style="flex:1;">Batal</button>
      <button type="button" class="btn-danger" id="btn-confirm-logout" style="flex:1;">Ya, Keluar</button>
    </div>
  `);
  document.getElementById('modal-close').onclick = closeModal;
  document.getElementById('btn-cancel-logout').onclick = closeModal;
  document.getElementById('btn-confirm-logout').onclick = handleLogout;
}

async function handleLogout() {
  try {
    if (state.token) await api('/api/auth/logout', { method: 'POST' });
  } catch {}
  saveSession('', null);
  state.merchantStores = [];
  state.mitraDetail = null;
  state.orderHistory = [];
  state.stamps = {};
  state.role = 'buyer';
  closeModal();
  showToast('Berhasil keluar dari akun');
  navigateTo('landing');
}

// ---------- SHARED CARD RENDERERS ----------
function renderStatusInline(u) {
  const openNow = Boolean(u.is_open_now);
  const label = openNow ? `Buka · tutup ${formatWib(u.close_time)}` : `Tutup · buka ${formatWib(u.open_time)}`;
  return `<span class="status-dot ${openNow ? 'open' : ''}"></span><span class="tabular">${esc(label)}</span>`;
}

function renderFeaturedCard(u) {
  const photo = getUmkmPhoto(u);
  return `
    <article class="featured-card" data-open-umkm="${u.id}">
      <div class="featured-photo-wrap">
        ${renderPhoto(photo, u.name, '', u.name, 26)}
        ${u.is_featured ? `<span class="badge-unggulan">${icon('sparkles', 12)} Unggulan</span>` : ''}
        <button type="button" class="icon-circle-btn ${u.is_favorite ? 'is-fav' : ''}" data-fav-id="${u.id}" aria-label="${u.is_favorite ? 'Hapus dari favorit' : 'Simpan ke favorit'}">
          ${icon('heart', 17, { fill: u.is_favorite ? 'currentColor' : 'none' })}
        </button>
      </div>
      <div class="featured-card-title">${esc(u.name)}</div>
      <div class="featured-card-sub">${esc(formatCategoryLabel(u.category))} · ${esc(u.district)}</div>
      <div class="meta-inline">
        ${icon('star', 14, { fill: '#E59E2C', stroke: '#E59E2C' })}
        <strong class="tabular" style="color:var(--navy);">${formatRating(u.rating, u.review_count)}</strong>
        <span class="meta-dot">·</span>
        ${renderStatusInline(u)}
      </div>
      ${(u.vouchers || []).length > 0 ? `
        <div class="featured-promo-line">
          ${icon('ticket', 13)}
          <span>${esc(u.vouchers[0].code)} · ${esc(u.vouchers[0].title)}</span>
        </div>
      ` : ''}
    </article>
  `;
}

function renderUmkmRowCard(u, showDistance = false) {
  const photo = getUmkmPhoto(u);
  return `
    <article class="umkm-row-card" data-open-umkm="${u.id}">
      ${renderPhoto(photo, u.name, 'umkm-row-photo', u.name, 18)}
      <div class="umkm-row-body">
        <div class="umkm-row-cat">${esc(formatCategoryLabel(u.category))} · ${esc(u.district)}${showDistance ? ` · ${getDistanceKm(u).toFixed(1).replace('.', ',')} km` : ''}</div>
        <h3 class="umkm-row-title">
          <span>${esc(u.name)}</span>
          ${u.is_verified ? `<span class="verified-icon" title="Terverifikasi LOKALIN">${icon('check-circle', 15)}</span>` : ''}
        </h3>
        <p class="umkm-row-desc">${esc(u.description)}</p>
        <div class="meta-inline" style="margin-top:2px;">
          ${icon('star', 14, { fill: '#E59E2C', stroke: '#E59E2C' })}
          <span class="tabular" style="color:var(--navy);font-weight:600;">${formatRating(u.rating, u.review_count)}</span>
          <span class="tabular" style="color:var(--text-muted);">(${u.review_count || 0})</span>
          <span class="meta-dot">·</span>
          ${renderStatusInline(u)}
        </div>
      </div>
      <button type="button" class="umkm-row-fav ${u.is_favorite ? 'is-fav' : ''}" data-fav-id="${u.id}" aria-label="${u.is_favorite ? 'Hapus dari favorit' : 'Simpan ke favorit'}">
        ${icon('heart', 17, { fill: u.is_favorite ? 'currentColor' : 'none' })}
      </button>
    </article>
  `;
}

function renderActiveFiltersBar(includeJelajah = false) {
  const pills = [];
  if (state.filters.q.trim()) pills.push({ key: 'q', label: `Cari: ${state.filters.q.trim()}` });
  if (state.filters.category !== 'Semua') pills.push({ key: 'category', label: formatCategoryLabel(state.filters.category) });
  if (state.filters.district !== 'Semua Lokasi') pills.push({ key: 'district', label: state.filters.district });
  if (state.filters.needTag !== 'Semua') pills.push({ key: 'needTag', label: formatNeedLabel(state.filters.needTag) });
  if (state.filters.promoOnly) pills.push({ key: 'promoOnly', label: 'Sedang promo' });
  if (includeJelajah && state.filters.openOnly) pills.push({ key: 'openOnly', label: 'Sedang buka' });
  if (includeJelajah && state.filters.nearbyOnly) pills.push({ key: 'nearbyOnly', label: 'Terdekat' });
  if (pills.length === 0) return '';

  return `
    <div class="active-filters-bar" aria-label="Filter aktif">
      ${pills.map((p) => `
        <button type="button" class="active-filter-pill" data-clear-filter="${p.key}">
          <span>${esc(p.label)}</span>
          ${icon('x', 14)}
        </button>
      `).join('')}
      <button type="button" class="btn-text" id="btn-reset-filters">Hapus semua</button>
    </div>
  `;
}

function renderEmptySearchState() {
  return `
    <div class="empty-state-box">
      <div class="empty-icon-circle">${icon('search', 26)}</div>
      <div class="empty-title">UMKM tidak ditemukan</div>
      <p class="empty-desc">Ubah kata kunci pencarian, kategori, atau filter untuk melihat pilihan UMKM Medan lainnya.</p>
      <button type="button" class="btn-primary" id="btn-reset-filters-empty">Tampilkan semua UMKM</button>
    </div>
  `;
}

// ---------- LANDING PAGE ----------
function renderLanding() {
  const previewStore = state.umkmList[1] || state.umkmList[0] || {
    id: 2, name: 'Bika Ambon Bunda Petisah', slug: 'bika-ambon-bunda-petisah', district: 'Medan Petisah', category: 'Oleh-Oleh'
  };
  const miniStores = state.umkmList.slice(0, 3);
  const rawPkgs = state.promoPackages.length > 0 ? state.promoPackages : [
    { code: 'dasar', name: 'Dasar (Gratis)', price: 0, benefits: ['Listing direktori LOKALIN', 'Katalog menu & varian', 'Checkout otomatis ke WhatsApp', '1 toko (tanpa cabang)'] },
    { code: 'naik_kelas', name: 'Usaha Naik Kelas', price: 49000, benefits: ['Badge Unggulan di kartu', 'Prioritas pencarian Medan', 'Insight jam ramai pembeli', 'Maksimal 3 toko (2 cabang)'] },
    { code: 'sultan', name: 'Eksklusif Sultan', price: 149000, benefits: ['Posisi teratas Beranda', 'Slot sponsor rekomendasi pilihan', 'Insight performa lengkap', 'Maksimal 5 toko termasuk cabang'] }
  ];
  const pkgs = rawPkgs.filter((p) => p.code !== 'boost_3d');
  let playHeroOnce = false;
  try {
    if (!sessionStorage.getItem('lokalin_hero_seen')) {
      playHeroOnce = true;
      sessionStorage.setItem('lokalin_hero_seen', '1');
    }
  } catch {}

  return `
    <div class="page-enter">
      <!-- HERO EDITORIAL -->
      <section class="landing-hero ${playHeroOnce ? 'hero-entrance' : ''}">
        <div class="hero-copy-col">
          <h1 class="landing-h1">
            Dari jelajah kuliner Medan, jadi pesanan WhatsApp yang rapi
          </h1>
          <p class="landing-sub">
            Temukan kedai kopi Sidikalang, oleh-oleh Kualanamu, kuliner khas, hingga jasa servis lokal Medan langsung ke WhatsApp kasir tanpa potongan komisi.
          </p>
          <div class="landing-cta-row">
            <button type="button" class="btn-primary" data-nav-route="beranda">
              <span>Jelajah UMKM Medan</span>
              ${icon('chevron-right', 18)}
            </button>
            <button type="button" class="btn-outline" data-nav-route="register-merchant">
              ${icon('store', 18)}
              <span>Daftar merchant UMKM</span>
            </button>
          </div>
          <p class="landing-trust-line">Tanpa komisi transaksi · Langsung ke WhatsApp kasir · Bisa pesan sebagai tamu</p>
        </div>

        <div class="hero-photo-stage">
          <div class="hero-main-photo" data-open-umkm="${previewStore.id}" role="button" tabindex="0" aria-label="Buka ${esc(previewStore.name)}">
            <img src="${esc(getUmkmPhoto(previewStore) || '/images/bika-ambon.jpg')}" alt="${esc(previewStore.name)}" />
          </div>
          <div class="hero-photo-bar">
            <div>
              <div class="hero-photo-meta">${esc(formatCategoryLabel(previewStore.category))} · ${esc(previewStore.district)}</div>
              <div class="hero-photo-title">${esc(previewStore.name)}</div>
            </div>
            <button type="button" class="btn-primary btn-primary-sm" data-open-umkm="${previewStore.id}">Lihat menu</button>
          </div>
          ${miniStores.length > 0 ? `
            <div class="hero-mini-strip">
              ${miniStores.map((s) => `
                <div class="hero-mini-card" data-open-umkm="${s.id}" role="button" tabindex="0">
                  <img src="${esc(getUmkmPhoto(s) || '/images/kopi-medan.jpg')}" alt="${esc(s.name)}" loading="lazy" />
                  <div class="hero-mini-label">${esc(s.name)}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </section>

      <!-- LIVE STATS -->
      <section class="landing-stats-ribbon reveal" aria-label="Statistik langsung LOKALIN">
        <div class="landing-stat-item">
          <span class="landing-stat-num tabular" data-count-to="${state.stats.umkm_count}" data-count-suffix="+">${state.stats.umkm_count}+</span>
          <span class="landing-stat-label">UMKM Aktif Medan</span>
        </div>
        <div class="landing-stat-item">
          <span class="landing-stat-num tabular" data-count-to="${state.stats.menu_count}" data-count-suffix="+">${state.stats.menu_count}+</span>
          <span class="landing-stat-label">Menu &amp; Jasa Katalog</span>
        </div>
        <div class="landing-stat-item">
          <span class="landing-stat-num tabular" data-count-to="${state.stats.district_count}">${state.stats.district_count}</span>
          <span class="landing-stat-label">Kecamatan Terjangkau</span>
        </div>
        <div class="landing-stat-item">
          <span class="landing-stat-num tabular">0%</span>
          <span class="landing-stat-label">Komisi Transaksi</span>
        </div>
      </section>

      <!-- KATEGORI CHIPS HORIZONTAL -->
      <section class="landing-section reveal">
        <div class="sec-head">
          <div>
            <h2 class="sec-title">Kategori UMKM Kota Medan</h2>
            <p class="sec-sub">Mulai dari sarapan pagi di Kesawan hingga oleh-oleh sebelum ke Kualanamu</p>
          </div>
          <button type="button" class="btn-text" data-nav-route="beranda">Buka direktori ${icon('chevron-right', 16)}</button>
        </div>
        <div class="landing-cat-scroll">
          ${CATEGORIES.filter((c) => c.id !== 'Semua').map((c) => {
            const cnt = state.umkmList.filter((u) => u.category === c.id).length;
            return `
              <button type="button" class="landing-cat-chip" data-landing-cat="${esc(c.id)}">
                <img class="landing-cat-thumb" src="${esc(c.img)}" alt="${esc(c.label)}" loading="lazy" />
                <span class="landing-cat-chip-text">
                  <span class="landing-cat-chip-title">${esc(c.label)}</span>
                  <span class="landing-cat-chip-count tabular">${cnt} UMKM</span>
                </span>
              </button>
            `;
          }).join('')}
        </div>
      </section>

      <!-- KENAPA HARUS LOKALIN -->
      <section class="landing-section reveal" id="kenapa-lokalin">
        <div class="sec-head">
          <div>
            <h2 class="sec-title">Kenapa harus LOKALIN</h2>
            <p class="sec-sub">Dibuat khusus untuk membantu UMKM Medan berjualan langsung tanpa potongan komisi</p>
          </div>
        </div>
        <div class="why-grid">
          <div class="why-card">
            <div class="card-icon-badge">${icon('zap', 18)}</div>
            <h3 class="card-title-sm">Tanpa potongan komisi</h3>
            <p class="card-desc-sm">Harga menu sama dengan harga toko. Seluruh pendapatan langsung masuk ke kasir Anda.</p>
          </div>
          <div class="why-card">
            <div class="card-icon-badge">${icon('message-circle', 18)}</div>
            <h3 class="card-title-sm">Rekap order WhatsApp rapi</h3>
            <p class="card-desc-sm">Pembeli memilih varian, catatan, dan jam ambil sendiri sebelum pesan terkirim ke WhatsApp kasir.</p>
          </div>
          <div class="why-card">
            <div class="card-icon-badge">${icon('qr-code', 18)}</div>
            <h3 class="card-title-sm">Etalase dan QR meja</h3>
            <p class="card-desc-sm">Sekali daftar, toko langsung memiliki link katalog digital dan QR Code siap cetak untuk meja kasir.</p>
          </div>
          <div class="why-card">
            <div class="card-icon-badge">${icon('map-pin', 18)}</div>
            <h3 class="card-title-sm">Fokus warga dan wisatawan Medan</h3>
            <p class="card-desc-sm">Pencarian per kecamatan Medan, jam buka WIB, hingga kurasi oleh-oleh dan tempat nugas.</p>
          </div>
        </div>
      </section>

      <!-- CARA KERJA -->
      <section class="landing-section warm-band reveal" id="cara-kerja">
        <div class="sec-head">
          <div>
            <h2 class="sec-title">Cara kerja LOKALIN</h2>
            <p class="sec-sub">Tiga langkah dari memilih menu hingga mengirim pesanan ke WhatsApp kasir</p>
          </div>
        </div>
        <div class="landing-steps-grid">
          <div class="landing-step-card">
            <div class="step-card-top">
              <span class="step-num-line tabular">Langkah 1</span>
              <span class="card-icon-badge">${icon('search', 16)}</span>
            </div>
            <h3 class="card-title-md">Cari sesuai kebutuhan</h3>
            <p class="card-desc-sm">Filter berdasarkan kategori, kecamatan di Medan, status buka sekarang, atau tag seperti sarapan pagi dan spot nugas.</p>
          </div>
          <div class="landing-step-card">
            <div class="step-card-top">
              <span class="step-num-line tabular">Langkah 2</span>
              <span class="card-icon-badge">${icon('shopping-bag', 16)}</span>
            </div>
            <h3 class="card-title-md">Susun keranjang dan voucher</h3>
            <p class="card-desc-sm">Pilih varian, tentukan jam ambil atau pesan antar, dan klaim kode promo toko langsung dari katalog.</p>
          </div>
          <div class="landing-step-card">
            <div class="step-card-top">
              <span class="step-num-line tabular">Langkah 3</span>
              <span class="card-icon-badge">${icon('message-circle', 16)}</span>
            </div>
            <h3 class="card-title-md">Kirim ke WhatsApp kasir</h3>
            <p class="card-desc-sm">Rincian pesanan dan estimasi total tersusun rapi untuk langsung dikonfirmasi dengan penjual.</p>
          </div>
        </div>
      </section>

      <!-- DUA RUANG KERJA -->
      <section class="landing-section reveal">
        <div class="sec-head">
          <div>
            <h2 class="sec-title">Dua ruang kerja yang terpisah rapi</h2>
            <p class="sec-sub">Dirancang untuk warga Medan maupun pemilik usaha lokal</p>
          </div>
        </div>
        <div class="split-role-grid">
          <div class="role-feature-card">
            <div>
              <div class="role-kicker-row">
                <span class="card-icon-badge">${icon('shopping-bag', 18)}</span>
                <span class="role-kicker-label">Untuk pembeli</span>
              </div>
              <h3 class="role-card-title">Temukan UMKM sekitar dan pesan tanpa ribet</h3>
              <p class="card-desc-sm">Simpan UMKM favorit, lihat status buka atau tutup WIB, dan ulangi pesanan lama dalam satu ketukan.</p>
            </div>
            <div class="role-cta-row">
              <button type="button" class="btn-primary" data-nav-route="register-buyer">Daftar sebagai pembeli</button>
              <button type="button" class="btn-outline" data-nav-route="beranda">Jelajah sebagai tamu</button>
            </div>
          </div>

          <div class="role-feature-card merchant-highlight">
            <div>
              <div class="role-kicker-row">
                <span class="card-icon-badge badge-on-navy">${icon('store', 18)}</span>
                <span class="role-kicker-label-gold">Untuk merchant UMKM</span>
              </div>
              <h3 class="role-card-title">Kelola katalog, jam buka, dan ulasan toko</h3>
              <p class="card-desc-sm">Daftarkan usaha Anda agar tampil di direktori Medan, pantau grafik pengunjung toko, dan unduh QR code meja kasir.</p>
            </div>
            <div class="role-cta-row">
              <button type="button" class="btn-primary" data-nav-route="register-merchant">Daftar merchant UMKM</button>
              <button type="button" class="btn-outline btn-outline-on-navy" data-nav-route="login-mitra">Masuk merchant</button>
            </div>
          </div>
        </div>
      </section>

      <!-- PAKET LANGGANAN MITRA (PLAIN COMPARISON) -->
      <section class="landing-section reveal" id="paket-mitra">
        <div class="pro-spotlight-card">
          <div>
            <div class="pro-spotlight-head">
              <span class="pro-kicker">Lokalin Pro untuk merchant</span>
              <span class="pro-pill">Untuk toko yang bertumbuh</span>
            </div>
            <h2 class="pro-headline">Lebih banyak jangkauan.<br/>Lebih terasa milikmu.</h2>
            <ul class="promo-benefit-list">
              <li>${icon('check', 16)}<span>Lencana Unggulan di kartu toko dan posisi prioritas pencarian Medan</span></li>
              <li>${icon('check', 16)}<span>Tampil di slot rekomendasi pilihan (Oleh-oleh Bandara, Spot Nugas, Sarapan)</span></li>
              <li>${icon('check', 16)}<span>Grafik kunjungan profil, jam ramai pembeli, dan kecamatan peminat</span></li>
            </ul>
          </div>
          <div>
            <div class="pro-price-row">
              <div>
                <div class="pro-price-val tabular">Rp49.000</div>
                <div class="pro-price-sub">/bulan · 30 hari</div>
              </div>
              <div>
                <div class="pro-price-val tabular">Rp149.000</div>
                <div class="pro-price-sub">/paket Sultan · 30 hari</div>
              </div>
            </div>
            <button type="button" class="btn-navy btn-full" data-nav-route="register-merchant">
              <span>Mulai gratis atau pilih paket</span>
              ${icon('chevron-right', 16)}
            </button>
            <div class="pro-footnote">
              Mulai dari Rp0 selamanya. Upgrade kapan saja lewat QRIS atau Virtual Account, tanpa perpanjangan otomatis.
            </div>
          </div>
        </div>

        <div class="promo-compare-list">
          ${pkgs.map((pkg) => {
            const isRec = pkg.code === 'naik_kelas';
            return `
              <div class="promo-compare-row ${isRec ? 'recommended' : ''}">
                <div class="promo-compare-info">
                  <div class="promo-compare-name-row">
                    <span class="promo-compare-name">${esc(pkg.name)}</span>
                    ${isRec ? `<span class="promo-compare-tag">Pilihan populer</span>` : ''}
                  </div>
                  <ul class="promo-compare-benefits">
                    ${(pkg.benefits || []).map((b) => `<li>${icon('check', 14)}<span>${esc(b)}</span></li>`).join('')}
                  </ul>
                </div>
                <div class="promo-compare-action">
                  <div class="promo-compare-price tabular">${formatRp(pkg.price)}<span>/bulan</span></div>
                  <button type="button" class="${isRec ? 'btn-primary' : 'btn-outline'} btn-primary-sm" data-nav-route="register-merchant">
                    Daftar merchant
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <!-- FAQ -->
      <section class="landing-section reveal" id="pertanyaan">
        <div class="sec-head">
          <div>
            <h2 class="sec-title">Pertanyaan yang sering diajukan</h2>
            <p class="sec-sub">Informasi singkat untuk pembeli dan pemilik usaha Medan</p>
          </div>
        </div>
        <div class="faq-list">
          <details class="faq-item">
            <summary aria-expanded="false">Bagaimana cara memesan di LOKALIN? ${icon('chevron-down', 18)}</summary>
            <p>Pilih UMKM, tambahkan menu beserta varian ke keranjang, lalu tekan tombol checkout untuk mengirim ringkasan pesanan langsung ke WhatsApp kasir UMKM.</p>
          </details>
          <details class="faq-item">
            <summary aria-expanded="false">Apakah pembeli wajib daftar akun sebelum memesan? ${icon('chevron-down', 18)}</summary>
            <p>Tidak wajib. Pembeli bisa menjelajah dan memesan sebagai tamu, atau mendaftar akun agar favorit dan riwayat pesanan selalu tersimpan.</p>
          </details>
          <details class="faq-item">
            <summary aria-expanded="false">Bagaimana cara mendaftarkan usaha UMKM Medan sebagai merchant? ${icon('chevron-down', 18)}</summary>
            <p>Klik tombol Daftar merchant UMKM, buat akun pemilik dengan kata sandi &amp; verifikasi OTP, lalu lengkapi profil usaha untuk langsung masuk ke Portal Merchant.</p>
          </details>
        </div>
      </section>

      <footer class="landing-footer">
        <div>
          <strong class="footer-brand">LOKALIN<span class="footer-brand-dot">.</span></strong>
          <span class="footer-tagline">Direktori &amp; Katalog UMKM Kota Medan</span>
        </div>
        <div class="footer-links">
          <button type="button" class="btn-text" data-nav-route="beranda">Jelajah UMKM</button>
          <button type="button" class="btn-text" data-nav-route="login">Masuk</button>
          <button type="button" class="btn-text" data-nav-route="register-buyer">Daftar pembeli</button>
          <button type="button" class="btn-text" data-nav-route="register-merchant">Daftar merchant</button>
        </div>
      </footer>
    </div>
  `;
}

// ---------- AUTH PAGES (REAL DB PASSWORD + OTP) ----------
function renderLoginPage() {
  return `
    <div class="page-enter auth-page-wrap">
      <button type="button" class="btn-text" data-nav-route="landing" style="margin-bottom:12px;">
        ${icon('chevron-left', 18)}
        <span>Kembali ke beranda utama</span>
      </button>
      <div class="auth-card">
        <h1 style="font-size:24px;margin-bottom:4px;">Masuk ke LOKALIN</h1>
        <p style="font-size:14px;color:var(--text-secondary);margin-bottom:16px;">Masuk dengan akun LOKALIN Anda untuk melanjutkan.</p>

        <div class="segmented-control" style="width:100%;margin-bottom:12px;">
          <button type="button" class="seg-btn ${state.loginRole === 'buyer' ? 'active' : ''}" data-login-role="buyer">Pembeli</button>
          <button type="button" class="seg-btn ${state.loginRole === 'mitra' ? 'active' : ''}" data-login-role="mitra">Merchant UMKM</button>
        </div>

        <div class="segmented-control" style="width:100%;margin-bottom:16px;">
          <button type="button" class="seg-btn ${state.loginMode === 'password' ? 'active' : ''}" data-login-mode="password">Kata Sandi</button>
          <button type="button" class="seg-btn ${state.loginMode === 'otp' ? 'active' : ''}" data-login-mode="otp">Kode OTP</button>
        </div>

        ${state.authError ? `<div class="form-error-box">${esc(state.authError)}</div>` : ''}

        ${state.loginMode === 'password' ? `
          <form id="form-page-login-password">
            <div class="form-group">
              <label class="form-label" for="login-pw-id">Nomor WhatsApp atau Email</label>
              <input class="form-input" id="login-pw-id" placeholder="0812xxxxxxxx atau nama@email.com" value="${esc(state.authIdentifier)}" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="login-pw-pass">Kata sandi</label>
              <input class="form-input" id="login-pw-pass" type="password" placeholder="Minimal 6 karakter" minlength="6" required />
            </div>
            <button type="submit" class="btn-primary" style="width:100%;">Masuk sebagai ${state.loginRole === 'mitra' ? 'Merchant' : 'Pembeli'}</button>
          </form>
        ` : (state.authStep === 'form' ? `
          <div class="segmented-control" style="width:100%;margin-bottom:14px;">
            <button type="button" class="seg-btn ${state.authMethod === 'wa' ? 'active' : ''}" data-auth-method="wa">WhatsApp OTP</button>
            <button type="button" class="seg-btn ${state.authMethod === 'email' ? 'active' : ''}" data-auth-method="email">Email OTP</button>
          </div>
          <form id="form-page-login">
            <div class="form-group">
              <label class="form-label" for="login-id">${state.authMethod === 'wa' ? 'Nomor WhatsApp terdaftar' : 'Email terdaftar'}</label>
              <input class="form-input" id="login-id" type="${state.authMethod === 'wa' ? 'tel' : 'email'}" placeholder="${state.authMethod === 'wa' ? '0812xxxxxxxx' : 'nama@email.com'}" value="${esc(state.authIdentifier)}" required />
            </div>
            <button type="submit" class="btn-primary" style="width:100%;">Kirim kode OTP</button>
          </form>
        ` : `
          <p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:12px;">
            Masukkan 6 digit kode OTP yang dikirim ke <strong>${esc(state.authIdentifier)}</strong>.
          </p>
          <form id="form-page-otp">
            <div class="form-group">
              <label class="form-label" for="login-otp">Kode OTP (6 digit)</label>
              <input class="form-input otp-code-input tabular" id="login-otp" inputmode="numeric" maxlength="6" placeholder="••••••" autocomplete="one-time-code" required />
            </div>
            <button type="submit" class="btn-primary" style="width:100%;">Verifikasi &amp; Masuk</button>
          </form>
          <div style="display:flex;gap:8px;margin-top:10px;">
            <button type="button" class="btn-outline btn-outline-sm" id="btn-auth-back-form" style="flex:1;">Ganti nomor/email</button>
            <button type="button" class="btn-outline btn-outline-sm" id="btn-resend-otp" style="flex:1;">Kirim ulang OTP</button>
          </div>
        `)}

        <div class="auth-hint-box">
          <strong>Akun Demo Terdaftar:</strong><br/>
          ${state.loginRole === 'mitra'
            ? '<div>Paket Dasar: <code class="tabular">081377124789</code> · Sandi: <code>medan123</code></div><div>Usaha Naik Kelas: <code class="tabular">081260002201</code> · Sandi: <code>medan123</code></div><div>Eksklusif Sultan: <code class="tabular">081260003301</code> · Sandi: <code>medan123</code></div>'
            : 'Pembeli: <code class="tabular">081234567899</code> · Sandi: <code>medan123</code>'}
        </div>

        <div style="margin-top:18px;padding-top:16px;border-top:1px solid var(--hairline);font-size:13px;color:var(--text-secondary);display:flex;flex-direction:column;gap:6px;">
          <div>Belum punya akun pembeli? <button type="button" class="btn-text" data-nav-route="register-buyer" style="min-height:24px;">Daftar sebagai pembeli</button></div>
          <div>Punya usaha di Medan? <button type="button" class="btn-text" data-nav-route="register-merchant" style="min-height:24px;">Daftar merchant UMKM</button></div>
        </div>
      </div>
    </div>
  `;
}

function renderRegisterBuyerPage() {
  return `
    <div class="page-enter auth-page-wrap">
      <button type="button" class="btn-text" data-nav-route="landing" style="margin-bottom:12px;">
        ${icon('chevron-left', 18)}
        <span>Kembali ke beranda utama</span>
      </button>
      <div class="auth-card">
        <h1 style="font-size:24px;margin-bottom:4px;">Daftar sebagai pembeli</h1>
        <p style="font-size:14px;color:var(--text-secondary);margin-bottom:16px;">Simpan UMKM favorit dan riwayat pesanan WhatsApp Anda di Kota Medan.</p>

        ${state.authError ? `<div class="form-error-box">${esc(state.authError)}</div>` : ''}

        ${state.authStep === 'form' ? `
          <form id="form-register-buyer">
            <div class="form-group">
              <label class="form-label" for="rb-name">Nama lengkap</label>
              <input class="form-input" id="rb-name" placeholder="Contoh: Rian Sembiring" value="${esc(state.authName)}" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="rb-phone">Nomor WhatsApp</label>
              <input class="form-input" id="rb-phone" type="tel" placeholder="0812xxxxxxxx" value="${esc(state.authIdentifier)}" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="rb-password">Kata sandi</label>
              <input class="form-input" id="rb-password" type="password" placeholder="Minimal 6 karakter" minlength="6" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="rb-district">Kecamatan domisili</label>
              <select class="form-select" id="rb-district">
                ${DISTRICTS.filter((d) => d !== 'Semua Lokasi').map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join('')}
              </select>
            </div>
            <button type="submit" class="btn-primary" style="width:100%;">Kirim kode OTP</button>
          </form>
        ` : `
          <p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:12px;">
            Masukkan 6 digit kode OTP yang dikirim ke <strong>${esc(state.authIdentifier)}</strong>.
          </p>
          <form id="form-register-buyer-otp">
            <div class="form-group">
              <label class="form-label" for="rb-otp">Kode OTP (6 digit)</label>
              <input class="form-input otp-code-input tabular" id="rb-otp" inputmode="numeric" maxlength="6" placeholder="••••••" autocomplete="one-time-code" required />
            </div>
            <button type="submit" class="btn-primary" style="width:100%;">Selesaikan pendaftaran</button>
          </form>
          <div style="display:flex;gap:8px;margin-top:10px;">
            <button type="button" class="btn-outline btn-outline-sm" id="btn-auth-back-form" style="flex:1;">Ganti nomor</button>
            <button type="button" class="btn-outline btn-outline-sm" id="btn-resend-otp" style="flex:1;">Kirim ulang OTP</button>
          </div>
        `}

        <div style="margin-top:16px;font-size:13px;color:var(--text-secondary);">
          Sudah punya akun? <button type="button" class="btn-text" data-nav-route="login" style="min-height:24px;">Masuk di sini</button>
        </div>
      </div>
    </div>
  `;
}

function getMerchantBranchQuota() {
  const rank = { dasar: 0, naik_kelas: 1, sultan: 2 };
  const maxByTier = { dasar: 1, naik_kelas: 3, sultan: 5 };
  const stores = state.merchantStores || [];
  let tier = state.mitraDetail?.package_tier || 'dasar';
  if (!state.mitraDetail) {
    for (const st of stores) {
      const t = st.package_tier || 'dasar';
      if ((rank[t] ?? 0) > (rank[tier] ?? 0)) tier = t;
    }
  }
  const count = stores.length;
  const maxStores = maxByTier[tier] ?? 1;
  return { count, maxStores, tier, canAdd: count < maxStores };
}

function renderRegisterMerchantPage() {
  const isAuthed = Boolean(state.token && state.user);
  const isExistingMerchant = Boolean(isAuthed && (state.merchantStores || []).length > 0);
  const quota = getMerchantBranchQuota();
  const cancelRoute = isExistingMerchant ? 'mitra/dashboard' : 'landing';
  const cancelLabel = isExistingMerchant ? 'Kembali ke Portal Merchant' : 'Kembali ke beranda utama';

  if (isExistingMerchant && !quota.canAdd) {
    const limitMsg = quota.tier === 'dasar'
      ? 'Paket Dasar (Gratis) hanya mendukung 1 toko tanpa cabang. Upgrade ke Usaha Naik Kelas (maks. 3 toko / 2 cabang) atau Eksklusif Sultan (maks. 5 toko) untuk menambah cabang.'
      : quota.tier === 'naik_kelas'
        ? 'Anda sudah mencapai batas 3 toko (1 utama + 2 cabang) pada paket Usaha Naik Kelas. Upgrade ke Eksklusif Sultan untuk mengelola hingga 5 toko.'
        : 'Anda sudah mencapai batas maksimal 5 toko termasuk cabang pada paket Eksklusif Sultan.';
    return `
      <div class="page-enter auth-page-wrap" style="max-width:540px;">
        <button type="button" class="btn-text" data-nav-route="${cancelRoute}" style="margin-bottom:12px;">
          ${icon('chevron-left', 18)}
          <span>${cancelLabel}</span>
        </button>
        <div class="auth-card">
          <div style="font-size:12px;font-weight:600;color:var(--sienna);margin-bottom:6px;">Batas Paket Cabang</div>
          <h1 style="font-size:24px;margin-bottom:8px;">Kuota cabang penuh (${quota.count}/${quota.maxStores})</h1>
          <p style="font-size:14px;color:var(--text-secondary);margin-bottom:18px;">${esc(limitMsg)}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${quota.tier !== 'sultan' ? `<button type="button" class="btn-primary" data-nav-route="mitra/promosi">Lihat paket promosi</button>` : ''}
            <button type="button" class="btn-outline" data-nav-route="${cancelRoute}">Kembali ke dasbor</button>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="page-enter auth-page-wrap" style="max-width:540px;">
      <button type="button" class="btn-text" data-nav-route="${cancelRoute}" style="margin-bottom:12px;">
        ${icon('chevron-left', 18)}
        <span>${cancelLabel}</span>
      </button>
      <div class="auth-card">
        <div style="font-size:12px;font-weight:600;color:var(--sienna);text-transform:uppercase;letter-spacing:0.04em;margin-bottom:6px;">
          ${isExistingMerchant ? 'Tambah Cabang / Usaha Baru' : (isAuthed ? 'Langkah 2 dari 2 · Data Usaha' : 'Langkah 1 dari 2 · Buat Akun Pemilik')}
        </div>
        <h1 style="font-size:24px;margin-bottom:4px;">${isExistingMerchant ? 'Daftarkan cabang atau usaha baru' : 'Daftar merchant UMKM Medan'}</h1>
        <p style="font-size:14px;color:var(--text-secondary);margin-bottom:16px;">
          ${isAuthed
            ? `Masuk sebagai <strong>${esc(state.user.name)}</strong>. Lengkapi profil usaha untuk menampilkannya di Portal Merchant Anda.`
            : 'Buat akun pemilik dengan kata sandi &amp; verifikasi OTP agar toko terikat aman ke akun Anda.'}
        </p>

        ${state.authError ? `<div class="form-error-box">${esc(state.authError)}</div>` : ''}

        ${!isAuthed ? (
          state.authStep === 'form' ? `
            <form id="form-rm-auth-start">
              <div class="form-group">
                <label class="form-label" for="rm-auth-name">Nama pemilik / pengelola</label>
                <input class="form-input" id="rm-auth-name" placeholder="Contoh: Ibu Sari" value="${esc(state.authName)}" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="rm-auth-phone">Nomor WhatsApp pemilik</label>
                <input class="form-input" id="rm-auth-phone" type="tel" placeholder="0812xxxxxxxx" value="${esc(state.authIdentifier)}" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="rm-auth-password">Kata sandi akun</label>
                <input class="form-input" id="rm-auth-password" type="password" placeholder="Minimal 6 karakter" minlength="6" required />
              </div>
              <button type="submit" class="btn-primary" style="width:100%;">Kirim OTP &amp; Lanjutkan</button>
            </form>
          ` : `
            <p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:12px;">
              Masukkan 6 digit kode OTP yang dikirim ke <strong>${esc(state.authIdentifier)}</strong>.
            </p>
            <form id="form-rm-auth-otp">
              <div class="form-group">
                <label class="form-label" for="rm-otp">Kode OTP (6 digit)</label>
                <input class="form-input otp-code-input tabular" id="rm-otp" inputmode="numeric" maxlength="6" placeholder="••••••" autocomplete="one-time-code" required />
              </div>
              <button type="submit" class="btn-primary" style="width:100%;">Verifikasi &amp; Isi Data Usaha</button>
            </form>
            <div style="display:flex;gap:8px;margin-top:10px;">
              <button type="button" class="btn-outline btn-outline-sm" id="btn-auth-back-form" style="flex:1;">Ganti nomor</button>
              <button type="button" class="btn-outline btn-outline-sm" id="btn-resend-otp" style="flex:1;">Kirim ulang OTP</button>
            </div>
          `
        ) : `
          <form id="form-page-register-merchant">
            <div class="form-group">
              <label class="form-label" for="rm-name">Nama usaha UMKM</label>
              <input class="form-input" id="rm-name" name="name" placeholder="Contoh: Kedai Kopi Kesawan" required />
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div class="form-group">
                <label class="form-label" for="rm-cat">Kategori</label>
                <select class="form-select" id="rm-cat" name="category">
                  ${CATEGORIES.filter((c) => c.id !== 'Semua').map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="rm-dist">Kecamatan di Medan</label>
                <select class="form-select" id="rm-dist" name="district">
                  ${DISTRICTS.filter((d) => d !== 'Semua Lokasi').map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label" for="rm-addr">Alamat lengkap</label>
              <input class="form-input" id="rm-addr" name="address" placeholder="Contoh: Jl. Ahmad Yani No. 18" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="rm-landmark">Patokan lokasi (opsional)</label>
              <input class="form-input" id="rm-landmark" name="landmark" placeholder="Contoh: Dekat Lapangan Merdeka" />
            </div>
            <div class="form-group">
              <label class="form-label" for="rm-wa">Nomor WhatsApp kasir</label>
              <input class="form-input" id="rm-wa" name="whatsapp" type="tel" value="${esc(state.user?.phone || '')}" placeholder="0812xxxxxxxx" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="rm-desc">Deskripsi singkat usaha</label>
              <textarea class="form-textarea" id="rm-desc" name="description" placeholder="Ceritakan produk unggulan usaha Anda" required></textarea>
            </div>
            <div style="display:flex;gap:10px;">
              ${isExistingMerchant ? `<button type="button" class="btn-outline" data-nav-route="mitra/dashboard" style="height:48px;min-width:110px;">Batal</button>` : ''}
              <button type="submit" class="btn-primary" style="flex:1;height:48px;">${isExistingMerchant ? 'Simpan cabang baru' : 'Daftarkan merchant & buka dasbor'}</button>
            </div>
          </form>
        `}

        <div style="margin-top:16px;font-size:13px;color:var(--text-secondary);">
          Sudah terdaftar sebagai merchant? <button type="button" class="btn-text" data-nav-route="login-mitra" style="min-height:24px;">Masuk ke portal merchant</button>
        </div>
      </div>
    </div>
  `;
}

// ---------- BERANDA ----------
function renderBeranda() {
  const filtered = getFilteredUmkmList(false);
  const promoStores = state.umkmList.filter((u) => (u.vouchers || []).length > 0);
  const tierRank = { sultan: 2, naik_kelas: 1, dasar: 0 };
  const paidFeatured = filtered
    .filter((u) => u.package_tier === 'naik_kelas' || u.package_tier === 'sultan')
    .sort((a, b) => ((tierRank[b.package_tier] || 0) - (tierRank[a.package_tier] || 0)) || (Number(b.rating || 0) - Number(a.rating || 0)));
  const hasFilter = Boolean(
    state.filters.q.trim() ||
    state.filters.category !== 'Semua' ||
    state.filters.district !== 'Semua Lokasi' ||
    state.filters.needTag !== 'Semua' ||
    state.filters.promoOnly
  );
  const districtText = state.filters.district === 'Semua Lokasi' ? 'Semua' : state.filters.district;
  const sultanDistrictPick = state.filters.district !== 'Semua Lokasi'
    ? state.umkmList.find((u) => u.district === state.filters.district && u.package_tier === 'sultan')
    : null;
  const recentOrders = (state.user && state.token) ? (state.orderHistory || []).slice(0, 2) : [];

  return `
    <div class="page-enter">
      <section class="home-search-group" aria-label="Pencarian cepat">
        <div class="search-bar-row">
          <div class="search-input-box">
            ${icon('search', 20)}
            <input id="search-input" type="search" placeholder="Cari UMKM atau menu khas Medan..." value="${esc(state.filters.q)}" aria-label="Cari UMKM atau menu" />
          </div>
          <div class="district-picker-row">
            <button type="button" class="district-btn" id="btn-open-district-picker">
              ${icon('map-pin', 15)}
              <span>Kecamatan: ${esc(districtText)}</span>
              ${icon('chevron-down', 15)}
            </button>
          </div>
        </div>

        ${renderActiveFiltersBar(false)}
      </section>

      ${!hasFilter && recentOrders.length > 0 ? `
        <section class="section-block" aria-label="Terakhir kamu pesan">
          <div class="sec-head">
            <h2 class="sec-title">Terakhir kamu pesan</h2>
            <button type="button" class="btn-text" data-jump-tab="riwayat">Semua riwayat ${icon('chevron-right', 16)}</button>
          </div>
          <div class="recent-reorder-strip">
            ${recentOrders.map((h) => `
              <div class="recent-reorder-item">
                <div style="min-width:0;">
                  <div style="font-size:15px;font-weight:600;color:var(--navy);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(h.umkm_name)}</div>
                  <div style="font-size:12px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${(h.items || []).map((it) => `${it.qty}x ${esc(it.name)}`).join(', ')}
                  </div>
                </div>
                <button type="button" class="btn-outline btn-outline-sm" data-reorder-id="${h.id}">Pesan lagi</button>
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}

      ${sultanDistrictPick ? `
        <section class="section-block" aria-label="Pilihan kecamatan">
          <div class="sec-head">
            <h2 class="sec-title">Pilihan di ${esc(state.filters.district)}</h2>
          </div>
          <div class="featured-carousel">
            ${renderFeaturedCard(sultanDistrictPick)}
          </div>
        </section>
      ` : ''}

      ${!hasFilter && promoStores.length > 0 ? `
        <section class="section-block" aria-label="Sedang promo">
          <div class="sec-head">
            <div>
              <h2 class="sec-title">Sedang promo di Medan</h2>
              <p class="sec-sub">Klaim kode diskon langsung di keranjang toko</p>
            </div>
            <button type="button" class="btn-text" id="btn-see-all-promo">Lihat semua ${icon('chevron-right', 16)}</button>
          </div>
          <div class="featured-carousel">
            ${promoStores.map(renderFeaturedCard).join('')}
          </div>
        </section>
      ` : ''}

      ${!hasFilter && paidFeatured.length > 0 ? `
        <section class="section-block" aria-label="Resto Pilihan Lokalin">
          <div class="sec-head">
            <div>
              <h2 class="sec-title">Resto Pilihan Lokalin</h2>
              <p class="sec-sub">Mitra unggulan paket berbayar di Medan</p>
            </div>
            <button type="button" class="btn-text" data-jump-tab="jelajah">Lihat semua ${icon('chevron-right', 16)}</button>
          </div>
          <div class="featured-carousel">
            ${paidFeatured.map(renderFeaturedCard).join('')}
          </div>
        </section>
      ` : ''}

      ${!hasFilter && state.curations.length > 0 ? `
        <section class="section-block" aria-label="Rekomendasi pilihan">
          <div class="sec-head">
            <div>
              <h2 class="sec-title">Rekomendasi pilihan</h2>
              <p class="sec-sub">Pilihan UMKM Medan berdasarkan rating, lokasi, dan favorit pembeli</p>
            </div>
            <button type="button" class="btn-text" data-jump-tab="kurasi">Lihat semua ${icon('chevron-right', 16)}</button>
          </div>
          <div class="curation-grid">
            ${state.curations.map((c) => `
              <button type="button" class="curation-card" data-open-kurasi="${esc(c.slug)}">
                <div>
                  <span class="curation-badge">${esc(c.badge || 'Pilihan Medan')}</span>
                  <div class="curation-card-title" style="margin-top:8px;">${esc(c.title)}</div>
                  <div class="curation-card-sub" style="margin-top:4px;">${esc(c.subtitle)}</div>
                </div>
                <div class="curation-card-meta">Lihat daftar UMKM ${icon('chevron-right', 15)}</div>
              </button>
            `).join('')}
          </div>
        </section>
      ` : ''}

      <section class="section-block" aria-label="Daftar UMKM">
        <div class="sec-head">
          <h2 class="sec-title">${hasFilter ? `Hasil pencarian (${filtered.length})` : `Daftar UMKM (${filtered.length})`}</h2>
        </div>
        ${filtered.length === 0 ? renderEmptySearchState() : `
          <div class="umkm-list-grid">
            ${filtered.map((u) => renderUmkmRowCard(u, false)).join('')}
          </div>
        `}
      </section>
    </div>
  `;
}

// ---------- JELAJAHI (DAFTAR | PETA) ----------
function renderJelajah() {
  const list = getFilteredUmkmList(true);
  const districtText = state.filters.district === 'Semua Lokasi' ? 'Semua' : state.filters.district;
  const activePin = list.find((u) => u.id === state.radarSelectedId) || list[0] || null;
  const maxDist = Math.max(4, ...list.map((u) => getDistanceKm(u)));

  return `
    <div class="page-enter">
      <div class="sec-head" style="margin-bottom:16px;">
        <h1 class="sec-title" style="font-size:24px;">Jelajahi UMKM</h1>
        <div class="segmented-control" role="group" aria-label="Mode tampilan">
          <button type="button" class="seg-btn ${state.jelajahMode === 'list' ? 'active' : ''}" data-jmode="list">Daftar</button>
          <button type="button" class="seg-btn ${state.jelajahMode === 'map' ? 'active' : ''}" data-jmode="map">Peta Radar</button>
        </div>
      </div>

      <section class="home-search-group" style="margin-bottom:20px;">
        <div class="search-bar-row">
          <div class="search-input-box">
            ${icon('search', 20)}
            <input id="search-input" type="search" placeholder="Cari UMKM atau menu..." value="${esc(state.filters.q)}" aria-label="Cari UMKM atau menu" />
          </div>
          <div class="district-picker-row">
            <button type="button" class="district-btn" id="btn-open-district-picker">
              <span>Kecamatan: ${esc(districtText)}</span>
              ${icon('chevron-down', 15)}
            </button>
            <select id="jelajah-sort" class="form-select" style="width:auto;height:40px;min-height:40px;padding:0 32px 0 12px;font-size:14px;" aria-label="Urutkan UMKM">
              <option value="featured" ${state.filters.sort === 'featured' && !state.filters.nearbyOnly ? 'selected' : ''}>Urutkan: Paling sesuai</option>
              <option value="nearby" ${state.filters.sort === 'nearby' || state.filters.nearbyOnly ? 'selected' : ''}>Urutkan: Terdekat</option>
              <option value="rating" ${state.filters.sort === 'rating' && !state.filters.nearbyOnly ? 'selected' : ''}>Urutkan: Rating tertinggi</option>
              <option value="popular" ${state.filters.sort === 'popular' && !state.filters.nearbyOnly ? 'selected' : ''}>Urutkan: Paling ramai</option>
            </select>
            <button type="button" class="need-chip ${state.filters.openOnly ? 'active' : ''}" id="btn-open-only" style="height:40px;">Sedang buka</button>
            <button type="button" class="need-chip ${state.filters.promoOnly ? 'active' : ''}" id="btn-promo-only" style="height:40px;">Sedang promo</button>
          </div>
        </div>
        <div class="chip-scroll" aria-label="Kategori">
          ${CATEGORIES.map((c) => `
            <button type="button" class="cat-chip ${state.filters.category === c.id ? 'active' : ''}" data-cat="${esc(c.id)}">
              ${icon(c.icon, 16)}
              <span>${esc(c.label)}</span>
            </button>
          `).join('')}
        </div>
        <div class="chip-scroll" aria-label="Kebutuhan">
          ${KEBUTUHAN_TAGS.map((tag) => `
            <button type="button" class="need-chip ${state.filters.needTag === tag.id ? 'active' : ''}" data-need="${esc(tag.id)}">
              ${esc(tag.label)}
            </button>
          `).join('')}
        </div>
        ${renderActiveFiltersBar(true)}
      </section>

      ${state.jelajahMode === 'map' ? `
        <div class="map-stage-card">
          <div class="map-grid-lines"></div>
          <div class="map-radar-ring" style="width:140px;height:140px;"></div>
          <div class="map-radar-ring" style="width:260px;height:260px;"></div>
          <div class="map-center-label">${icon('map-pin', 13)} Radar Medan · ${list.length} UMKM</div>
          ${list.map((u) => {
            const coords = getUmkmCoords(u);
            const distKm = getDistanceKm(u);
            const angle = Math.atan2(coords.lat - state.userCoords.lat, coords.lng - state.userCoords.lng);
            const rad = Math.min(34, Math.max(10, (distKm / maxDist) * 32));
            const leftPct = 50 + Math.cos(angle) * rad;
            const topPct = 40 - Math.sin(angle) * rad;
            const isSel = activePin && activePin.id === u.id;
            return `
              <button type="button" class="map-pin-btn ${isSel ? 'selected' : ''}" style="left:${leftPct.toFixed(1)}%;top:${topPct.toFixed(1)}%;" data-radar-pin="${u.id}" aria-label="${esc(u.name)}">
                ${icon('map-pin', 18)}
              </button>
            `;
          }).join('')}

          ${activePin ? `
            <div class="map-bottom-card" data-open-umkm="${activePin.id}" style="cursor:pointer;">
              ${renderPhoto(getUmkmPhoto(activePin), activePin.name, 'cart-thumb', activePin.name, 16)}
              <div style="flex:1;min-width:0;">
                <div style="font-size:15px;font-weight:600;color:var(--navy);">${esc(activePin.name)}</div>
                <div class="meta-inline" style="font-size:12px;">
                  <span class="tabular" style="font-weight:600;color:var(--sienna);">${getDistanceKm(activePin).toFixed(1).replace('.', ',')} km</span>
                  <span class="meta-dot">·</span>
                  ${renderStatusInline(activePin)}
                </div>
              </div>
              <button type="button" class="btn-primary btn-primary-sm" data-open-umkm="${activePin.id}">Lihat menu</button>
            </div>
          ` : ''}
        </div>
      ` : ''}

      ${list.length === 0 ? renderEmptySearchState() : `
        <div class="umkm-list-grid">
          ${list.map((u) => renderUmkmRowCard(u, true)).join('')}
        </div>
      `}
    </div>
  `;
}

// ---------- DETAIL PROFIL UMKM ----------
function getCartQtyForMenu(menuId) {
  return state.cart.items.filter((it) => Number(it.menuId) === Number(menuId)).reduce((s, it) => s + it.qty, 0);
}

function renderDetailUmkm() {
  const u = state.selectedUmkm;
  if (!u) return '';
  const openNow = Boolean(u.is_open_now);
  const allMenus = u.menus || [];
  const needTags = getUmkmNeedTags(u);
  const fullAddress = cleanAddressWithDistrict(u.address, u.district);
  const tabIndex = state.detailTab === 'menu' ? 0 : state.detailTab === 'info' ? 1 : 2;
  const waMsg = `Halo ${u.name}, saya melihat profil usaha Anda di LOKALIN dan ingin bertanya mengenai menu.`;

  return `
    <div class="page-enter">
      <div class="detail-banner-wrap">
        ${renderPhoto(getUmkmPhoto(u), u.name, '', u.name, 38)}
        <button type="button" class="icon-circle-btn detail-banner-back" id="btn-back-beranda" aria-label="Kembali">
          ${icon('chevron-left', 20)}
        </button>
        <button type="button" class="icon-circle-btn detail-banner-fav ${u.is_favorite ? 'is-fav' : ''}" data-fav-id="${u.id}" aria-label="${u.is_favorite ? 'Hapus dari favorit' : 'Simpan ke favorit'}">
          ${icon('heart', 20, { fill: u.is_favorite ? 'currentColor' : 'none' })}
        </button>
        ${u.is_featured ? `<span class="badge-unggulan">${icon('sparkles', 12)} Unggulan</span>` : ''}
      </div>

      <section class="detail-header-info">
        <div class="detail-cat">${esc(formatCategoryLabel(u.category))}</div>
        <div class="detail-title-row">
          <h1 class="detail-title">${esc(u.name)}</h1>
          ${u.is_verified ? `<span class="verified-icon" title="Terverifikasi LOKALIN">${icon('check-circle', 20)}</span>` : ''}
        </div>
        <p class="detail-desc">${esc(u.description)}</p>

        <div class="meta-inline">
          ${icon('star', 16, { fill: '#E59E2C', stroke: '#E59E2C' })}
          <strong class="tabular" style="color:var(--navy);">${formatRating(u.rating, u.review_count)}</strong>
          <span class="tabular" style="color:var(--text-muted);">${u.review_count || 0} ulasan</span>
          <span class="meta-dot">·</span>
          ${renderStatusInline(u)}
        </div>

        <div class="detail-address-block">
          ${icon('map-pin', 18)}
          <div>
            <div>${esc(fullAddress)}</div>
            ${u.landmark ? `<div class="detail-landmark">${esc(u.landmark)}</div>` : ''}
          </div>
        </div>

        ${needTags.length > 0 ? `
          <div class="need-tags-inline">
            ${needTags.map((t) => `<span class="need-tag-quiet">${esc(formatNeedLabel(t))}</span>`).join('')}
          </div>
        ` : ''}

        ${(u.vouchers || []).filter((v) => v.is_active).length > 0 ? `
          <div class="store-voucher-strip">
            ${(u.vouchers || []).filter((v) => v.is_active).map((v) => `
              <button type="button" class="store-voucher-chip" data-copy-voucher="${esc(v.code)}">
                ${icon('ticket', 14)}
                <span><strong>${esc(v.code)}</strong> · ${esc(v.title)}</span>
              </button>
            `).join('')}
          </div>
        ` : ''}

        ${u.package_tier !== 'dasar' ? `
          ${(() => {
            const totalStamps = Number(state.stamps?.[u.id] || 0);
            const cur = totalStamps % 5;
            return `
              <div class="stamp-strip">
                <div class="stamp-dots" aria-label="${cur} dari 5 stempel">
                  ${Array.from({ length: 5 }, (_, i) => `<span class="stamp-dot ${i < cur ? 'filled' : ''}"></span>`).join('')}
                </div>
                <span class="stamp-label tabular">${cur}/5 stempel · 5x selesai gratis 1 menu</span>
              </div>
            `;
          })()}
        ` : ''}

        <div class="detail-actions-row">
          <a class="btn-outline" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(u.name + ' ' + fullAddress + ' Medan')}" target="_blank" rel="noopener">
            ${icon('map-pin', 17)}<span>Rute</span>
          </a>
          <a class="btn-outline" href="tel:${esc(u.phone || u.whatsapp)}">
            ${icon('phone', 17)}<span>Telepon</span>
          </a>
          <a class="btn-outline" href="https://wa.me/${esc(u.whatsapp)}?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener">
            ${icon('message-circle', 17)}<span>Chat WA</span>
          </a>
        </div>
      </section>

      <div class="underline-tabs" style="--tab-index:${tabIndex};" role="tablist">
        <button type="button" class="utab-btn ${state.detailTab === 'menu' ? 'active' : ''}" data-dtab="menu" role="tab">
          <span>Menu</span> <span class="utab-count tabular">(${allMenus.length})</span>
        </button>
        <button type="button" class="utab-btn ${state.detailTab === 'info' ? 'active' : ''}" data-dtab="info" role="tab">
          <span>Tentang &amp; jadwal</span>
        </button>
        <button type="button" class="utab-btn ${state.detailTab === 'ulasan' ? 'active' : ''}" data-dtab="ulasan" role="tab">
          <span>Ulasan</span> <span class="utab-count tabular">(${(u.reviews || []).length})</span>
        </button>
        <div class="utab-indicator" aria-hidden="true"></div>
      </div>

      ${state.detailTab === 'menu' ? `
        ${!openNow ? `
          <div class="closed-notice">
            ${icon('clock', 18)}
            <span>Toko sedang tutup, buka pukul ${esc(formatWib(u.open_time))}. Pesanan tetap bisa disusun untuk pre-order via WhatsApp.</span>
          </div>
        ` : ''}
        ${allMenus.length === 0 ? `
          <div class="empty-state-box">
            <div class="empty-icon-circle">${icon('utensils', 24)}</div>
            <div class="empty-title">Belum ada menu</div>
            <p class="empty-desc">Pemilik toko belum menambahkan daftar menu.</p>
          </div>
        ` : `
          <div class="menu-grid">
            ${allMenus.map((m) => {
              const qty = getCartQtyForMenu(m.id);
              const available = m.is_active !== false;
              const varText = Array.isArray(m.variants) && m.variants.length > 0 ? m.variants.join(' / ') : '';
              return `
                <article class="menu-card ${available ? '' : 'is-inactive'}" ${available ? `data-open-menu="${m.id}"` : ''}>
                  ${renderPhoto(getMenuPhoto(m, u), m.name, 'menu-photo', m.name, 18)}
                  <div class="menu-info">
                    <div>
                      <div class="menu-head-row">
                        <span class="menu-name">${esc(m.name)}</span>
                        ${m.is_bestseller && available ? `<span class="badge-terlaris">Terlaris</span>` : ''}
                        ${!available ? `<span class="need-tag-quiet">Stok habis</span>` : ''}
                      </div>
                      <p class="menu-desc">${esc(m.description)}</p>
                      ${varText ? `<div class="menu-variants">${esc(varText)}</div>` : ''}
                    </div>
                    <div class="menu-bottom-row">
                      <span class="menu-price tabular">${formatRp(m.price)}</span>
                      ${!available ? '' : (qty > 0 ? `
                        <div class="stepper" data-stop-prop="1">
                          <button type="button" data-quick-dec="${m.id}" aria-label="Kurangi jumlah">${icon('minus', 15)}</button>
                          <span class="tabular">${qty}</span>
                          <button type="button" data-open-menu="${m.id}" aria-label="Tambah jumlah">${icon('plus', 15)}</button>
                        </div>
                      ` : `
                        <button type="button" class="btn-primary btn-primary-sm" data-open-menu="${m.id}">
                          ${icon('plus', 15)}<span>Tambah</span>
                        </button>
                      `)}
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        `}
      ` : ''}

      ${state.detailTab === 'info' ? `
        <div class="card-box">
          <h2 class="sec-title" style="font-size:18px;margin-bottom:8px;">Tentang usaha</h2>
          <p style="font-size:14px;color:var(--text-secondary);margin-bottom:20px;">${esc(u.story || u.description)}</p>
          <h3 style="font-size:15px;margin-bottom:10px;">Jam operasional (WIB)</h3>
          ${(u.schedules || []).map((s) => `
            <div class="schedule-row ${s.is_open ? '' : 'disabled'}">
              <span style="font-weight:600;">${esc(s.day_name)}</span>
              <span class="tabular" style="font-size:13px;">
                ${s.is_open ? `${formatWib(s.open_time)} – ${formatWib(s.close_time)}` : 'Tutup'}
              </span>
            </div>
          `).join('')}
          ${(u.special_closures || []).length > 0 ? `
            <h3 style="font-size:15px;margin:16px 0 8px;">Jadwal libur khusus</h3>
            ${u.special_closures.map((c) => `
              <div class="schedule-row disabled">
                <span class="tabular">${esc(c.date)}</span>
                <span style="font-size:13px;">${esc(c.reason || 'Tutup')}</span>
              </div>
            `).join('')}
          ` : ''}
        </div>
      ` : ''}

      ${state.detailTab === 'ulasan' ? `
        <div class="card-box">
          <h2 class="sec-title" style="font-size:18px;margin-bottom:12px;">Tulis ulasan</h2>
          ${state.user && state.user.name ? `
            <p style="font-size:14px;color:var(--text-secondary);margin-bottom:12px;">
              Mengulas sebagai <strong style="color:var(--navy);">${esc(state.user.name)}</strong>
            </p>
            <form id="form-add-review">
              <div class="form-group">
                <label class="form-label" for="rev-rating">Rating</label>
                <select class="form-select tabular" id="rev-rating" name="rating">
                  <option value="5">5,0</option>
                  <option value="4">4,0</option>
                  <option value="3">3,0</option>
                  <option value="2">2,0</option>
                  <option value="1">1,0</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="rev-comment">Ulasan</label>
                <textarea class="form-textarea" id="rev-comment" name="comment" placeholder="Tulis pengalaman pesan di toko ini" required></textarea>
              </div>
              <button type="submit" class="btn-primary">Kirim ulasan</button>
            </form>
          ` : `
            <p style="font-size:14px;color:var(--text-secondary);margin-bottom:12px;">
              Masuk ke akun Anda untuk menulis ulasan dengan nama akun Anda.
            </p>
            <button type="button" class="btn-primary" data-nav-route="login">Masuk</button>
          `}
        </div>
        ${(u.reviews || []).length === 0 ? `
          <div class="empty-state-box">
            <div class="empty-icon-circle">${icon('message-square', 24)}</div>
            <div class="empty-title">Belum ada ulasan</div>
            <p class="empty-desc">Jadilah pembeli pertama yang menulis ulasan untuk toko ini.</p>
          </div>
        ` : (u.reviews || []).map((r) => `
          <div class="card-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong style="font-size:14.5px;color:var(--navy);">${esc(r.author_name)}</strong>
              <span class="meta-inline">
                ${icon('star', 14, { fill: '#E59E2C', stroke: '#E59E2C' })}
                <span class="tabular" style="font-weight:600;color:var(--navy);">${formatRating(r.rating, 1)}</span>
              </span>
            </div>
            <p style="font-size:14px;color:var(--text-secondary);">${esc(r.comment)}</p>
            ${r.reply ? `
              <div style="margin-top:10px;padding:10px 12px;background:var(--sand-light);border-left:3px solid var(--amber);border-radius:10px;font-size:13px;color:var(--text-secondary);">
                <strong style="color:var(--navy);">Tanggapan penjual:</strong> ${esc(r.reply)}
              </div>
            ` : ''}
          </div>
        `).join('')}
      ` : ''}
    </div>
  `;
}

// ---------- KERANJANG & CHECKOUT WA (REAL BACKEND VOUCHER & ORDER) ----------
function getCartTotals() {
  const subtotal = state.cart.items.reduce((s, it) => s + it.qty * it.price, 0);
  const discount = state.cartVoucher ? Math.min(subtotal, Number(state.cartVoucher.discount || 0)) : 0;
  return { subtotal, discount, total: Math.max(0, subtotal - discount) };
}

function buildCartWaPreview() {
  const { discount, total } = getCartTotals();
  const buyer = (state.cartBuyerName || state.user?.name || 'Pembeli LOKALIN').trim();
  const notes = (state.cartNotes || '').trim();
  const effectiveTime = state.cartPickupTime === 'Jam lain'
    ? (state.cartPickupCustom.trim() || 'Sesuai kesepakatan')
    : state.cartPickupTime;
  const lines = state.cart.items.map((it) => {
    const meta = [it.variant, it.note ? `catatan: ${it.note}` : ''].filter(Boolean).join(', ');
    return `• ${it.qty}x ${it.name}${meta ? ` (${meta})` : ''} — ${formatRp(it.qty * it.price)}`;
  });
  return [
    `Halo ${state.cart.umkmName}, saya ${buyer} dari LOKALIN ingin memesan:`,
    '',
    ...lines,
    '',
    `Metode: ${state.cartDelivery} (${effectiveTime})`,
    notes ? `Catatan: ${notes}` : null,
    state.cartVoucher && discount > 0 ? `Voucher: ${state.cartVoucher.code} (-${formatRp(discount)})` : null,
    `Total estimasi: ${formatRp(total)}`
  ].filter((x) => x !== null).join('\n');
}

function renderKeranjang() {
  if (!state.user || !state.token) {
    return `
      <div class="page-enter">
        <div class="sec-head"><h1 class="sec-title" style="font-size:24px;">Keranjang</h1></div>
        <div class="empty-state-box">
          <div class="empty-icon-circle">${icon('shopping-bag', 26)}</div>
          <div class="empty-title">Masuk untuk mulai memesan</div>
          <p class="empty-desc">Silakan masuk atau daftar akun pembeli terlebih dahulu agar keranjang dan riwayat pesanan tersimpan di akun Anda.</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="btn-primary" data-nav-route="login">Masuk</button>
            <button type="button" class="btn-outline" data-nav-route="register-buyer">Daftar pembeli</button>
          </div>
        </div>
      </div>
    `;
  }
  if (state.cart.items.length === 0) {
    return `
      <div class="page-enter">
        <div class="sec-head"><h1 class="sec-title" style="font-size:24px;">Keranjang</h1></div>
        <div class="empty-state-box">
          <div class="empty-icon-circle">${icon('shopping-bag', 26)}</div>
          <div class="empty-title">Keranjang masih kosong</div>
          <p class="empty-desc">Pilih UMKM Medan dan tambahkan menu untuk mulai menyusun pesanan WhatsApp.</p>
          <button type="button" class="btn-primary" data-jump-tab="beranda">Jelajahi UMKM</button>
        </div>
      </div>
    `;
  }

  const { subtotal, discount, total } = getCartTotals();
  const storeObj = state.umkmList.find((u) => Number(u.id) === Number(state.cart.umkmId));
  const isCheckout = state.cartStep === 'checkout';
  const stepIndicator = `
    <div class="checkout-steps" aria-label="Tahap pesanan">
      <div class="checkout-step-item ${!isCheckout ? 'active' : 'done'}">
        <span class="checkout-step-dot tabular">1</span>
        <span>Keranjang</span>
      </div>
      <span class="checkout-step-sep" aria-hidden="true"></span>
      <div class="checkout-step-item ${!isCheckout ? 'active' : 'done'}">
        <span class="checkout-step-dot tabular">2</span>
        <span>Data pemesan</span>
      </div>
      <span class="checkout-step-sep" aria-hidden="true"></span>
      <div class="checkout-step-item ${isCheckout ? 'active' : ''}">
        <span class="checkout-step-dot tabular">3</span>
        <span>Kirim</span>
      </div>
    </div>
  `;

  if (isCheckout) {
    const previewText = buildCartWaPreview();
    return `
      <div class="page-enter">
        <button type="button" class="btn-text" id="btn-back-to-cart" style="margin-bottom:8px;">
          ${icon('chevron-left', 18)}<span>Kembali ke keranjang</span>
        </button>
        ${stepIndicator}
        <div class="sec-head"><h1 class="sec-title">Checkout WhatsApp</h1></div>

        <div class="nota-paper">
          <div class="nota-header-strip">
            <span>Nota pesanan · ${esc(state.cart.umkmName)}</span>
            <span class="tabular">${state.cart.items.reduce((s, it) => s + it.qty, 0)} item</span>
          </div>
          <div class="wa-preview-card">${esc(previewText)}</div>
          <hr class="nota-divider" />
          <div class="nota-row"><span>Subtotal</span><span class="tabular">${formatRp(subtotal)}</span></div>
          ${discount > 0 ? `<div class="nota-row"><span>Diskon (${esc(state.cartVoucher.code)})</span><span class="tabular" style="color:var(--status-open);font-weight:600;">-${formatRp(discount)}</span></div>` : ''}
          <hr class="nota-divider" />
          <div class="nota-total-row">
            <span style="font-weight:600;color:var(--navy);">Total estimasi</span>
            <span class="nota-total-amount tabular">${formatRp(total)}</span>
          </div>
        </div>

        <button type="button" class="btn-wa-final" id="btn-checkout-wa" style="margin-top:20px;">
          ${icon('message-circle', 20)}
          <span>Kirim ke WhatsApp</span>
        </button>
        <p style="text-align:center;font-size:14px;color:var(--text-muted);margin-top:12px;">
          Pesanan dicatat di riwayat Anda dan diteruskan langsung ke WhatsApp penjual.
        </p>
      </div>
    `;
  }

  return `
    <div class="page-enter">
      ${stepIndicator}
      <div class="sec-head">
        <div>
          <h1 class="sec-title">Keranjang</h1>
          <p class="sec-sub">${esc(state.cart.umkmName)}</p>
        </div>
        <button type="button" class="btn-text" id="btn-clear-cart">Kosongkan</button>
      </div>

      <div class="nota-paper" style="margin-bottom:16px;">
        <div class="nota-header-strip">
          <span>Nota pesanan · ${esc(state.cart.umkmName)}</span>
          <span class="tabular">${state.cart.items.reduce((s, it) => s + it.qty, 0)} item</span>
        </div>
        ${state.cart.items.map((it, idx) => `
          <div class="cart-item-row ${idx < 8 ? 'nota-row-enter' : ''}" style="${idx < 8 ? `animation-delay:${idx * 40}ms;` : ''}">
            ${renderPhoto(getMenuPhoto(it, storeObj), it.name, 'cart-thumb', it.name, 15)}
            <div style="flex:1;min-width:0;">
              <div style="font-size:15px;font-weight:600;color:var(--navy);">${esc(it.name)}</div>
              ${it.variant || it.note ? `<div style="font-size:12px;color:var(--text-muted);">${esc([it.variant, it.note].filter(Boolean).join(' · '))}</div>` : ''}
              <div class="stepper" style="margin-top:8px;">
                <button type="button" data-cdec="${idx}" aria-label="Kurangi jumlah">${icon('minus', 15)}</button>
                <span class="tabular">${it.qty}</span>
                <button type="button" data-cinc="${idx}" aria-label="Tambah jumlah">${icon('plus', 15)}</button>
              </div>
            </div>
            <div style="text-align:right;">
              <div class="tabular" style="font-size:15px;font-weight:600;color:var(--sienna);">${formatRp(it.price * it.qty)}</div>
              <button type="button" class="btn-text" data-crem="${idx}" aria-label="Hapus item" style="color:var(--text-muted);min-height:44px;min-width:44px;justify-content:flex-end;">${icon('trash', 16)}</button>
            </div>
          </div>
        `).join('')}
        <hr class="nota-divider" />
        <div class="nota-row"><span>Subtotal</span><span class="tabular">${formatRp(subtotal)}</span></div>
        ${discount > 0 ? `<div class="nota-row"><span>Diskon</span><span class="tabular" style="color:var(--status-open);font-weight:600;">-${formatRp(discount)}</span></div>` : ''}
        <hr class="nota-divider" />
        <div class="nota-total-row">
          <span style="font-weight:600;color:var(--navy);">Total estimasi</span>
          <span class="nota-total-amount tabular">${formatRp(total)}</span>
        </div>
      </div>

      <div class="card-box">
        <div class="form-group">
          <label class="form-label">Metode pengambilan</label>
          <div class="segmented-control" style="width:100%;">
            <button type="button" class="seg-btn ${state.cartDelivery === 'Ambil Sendiri' ? 'active' : ''}" data-deliv="Ambil Sendiri">Ambil sendiri</button>
            <button type="button" class="seg-btn ${state.cartDelivery === 'Pesan Antar' ? 'active' : ''}" data-deliv="Pesan Antar">Pesan antar</button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Jam ambil atau antar</label>
          ${storeObj && !storeObj.is_open_now ? `
            <p style="font-size:12px;color:var(--sienna);margin-bottom:8px;">Toko sedang tutup. Pesanan dijadwalkan untuk jam buka berikutnya.</p>
          ` : ''}
          <div class="chip-scroll">
            ${['Secepatnya', 'Besok pagi', '12.15 WIB', '17.00 WIB', '19.00 WIB', 'Jam lain'].map((t) => `
              <button type="button" class="need-chip ${state.cartPickupTime === t ? 'active' : ''}" data-ptime="${t}">${t}</button>
            `).join('')}
          </div>
          ${state.cartPickupTime === 'Jam lain' ? `
            <input class="form-input" id="cart-pickup-custom" placeholder="Contoh: Besok 09.30 WIB" value="${esc(state.cartPickupCustom)}" style="margin-top:8px;" />
          ` : ''}
        </div>

        <div class="form-group">
          <label class="form-label" for="cart-buyer-name">Nama pemesan</label>
          <input class="form-input" id="cart-buyer-name" value="${esc(state.cartBuyerName)}" placeholder="Masukkan nama Anda" />
        </div>

        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label" for="cart-notes">Catatan pesanan</label>
          <input class="form-input" id="cart-notes" value="${esc(state.cartNotes)}" placeholder="Alamat antar atau permintaan khusus" />
        </div>
      </div>

      <div class="card-box">
        <label class="form-label" for="cart-voucher-input">Kode voucher</label>
        <div style="display:flex;gap:8px;margin-top:8px;">
          <input class="form-input" id="cart-voucher-input" value="${esc(state.cartVoucherInput)}" placeholder="Coba: KOPIMEDAN10 atau MEDANHEMAT" style="text-transform:uppercase;" />
          <button type="button" class="btn-outline" id="btn-apply-voucher" style="height:48px;">Klaim</button>
        </div>
        ${(storeObj?.vouchers || []).length > 0 ? `
          <div class="store-voucher-strip">
            ${(storeObj.vouchers || []).map((v) => `
              <button type="button" class="store-voucher-chip" data-apply-voucher-code="${esc(v.code)}">
                ${icon('ticket', 14)}
                <span><strong>${esc(v.code)}</strong> · ${esc(v.title)}</span>
              </button>
            `).join('')}
          </div>
        ` : ''}
        ${state.cartVoucher && discount > 0 ? `
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding:12px 14px;border-radius:12px;background:var(--amber-wash);border:1px solid var(--amber);font-size:14px;">
            <span style="display:inline-flex;align-items:center;gap:8px;font-weight:600;color:var(--navy);">
              ${icon('ticket', 18)}
              <span>${esc(state.cartVoucher.code)} · ${esc(state.cartVoucher.title || '')}</span>
            </span>
            <span class="tabular" style="font-weight:600;color:var(--sienna);">-${formatRp(discount)}</span>
          </div>
        ` : (state.cartVoucherMsg ? `<div style="font-size:14px;font-weight:500;margin-top:8px;color:${state.cartVoucherErr ? 'var(--danger)' : 'var(--status-open)'};">${esc(state.cartVoucherMsg)}</div>` : '')}
      </div>

      <button type="button" class="btn-primary btn-full" id="btn-go-checkout" style="height:48px;">Lanjut ke checkout WhatsApp</button>
    </div>
  `;
}

// ---------- FAVORIT & RIWAYAT (REAL BACKEND /api/orders) ----------
function renderFavorit() {
  const favs = state.umkmList.filter((u) => u.is_favorite);
  return `
    <div class="page-enter">
      <div class="sec-head"><h1 class="sec-title" style="font-size:24px;">Favorit</h1></div>
      ${favs.length === 0 ? `
        <div class="empty-state-box">
          <div class="empty-icon-circle">${icon('heart', 26)}</div>
          <div class="empty-title">Belum ada UMKM tersimpan</div>
          <p class="empty-desc">Ketuk ikon hati pada kartu UMKM Medan untuk menyimpannya di sini.</p>
          <button type="button" class="btn-primary" data-jump-tab="beranda">Jelajahi UMKM</button>
        </div>
      ` : `
        <div class="umkm-list-grid">${favs.map((u) => renderUmkmRowCard(u, false)).join('')}</div>
      `}
    </div>
  `;
}

function renderRiwayat() {
  const isAuthed = Boolean(state.user && state.token);
  const history = isAuthed ? (state.orderHistory || []) : [];
  return `
    <div class="page-enter">
      <div class="sec-head"><h1 class="sec-title" style="font-size:24px;">Riwayat pesanan</h1></div>
      ${!isAuthed ? `
        <div class="empty-state-box">
          <div class="empty-icon-circle">${icon('receipt', 26)}</div>
          <div class="empty-title">Masuk untuk melihat riwayat pesanan</div>
          <p class="empty-desc">Riwayat pesanan WhatsApp tersimpan di akun Anda agar mudah dipesan lagi.</p>
          <button type="button" class="btn-primary" data-nav-route="login">Masuk</button>
        </div>
      ` : history.length === 0 ? `
        <div class="empty-state-box">
          <div class="empty-icon-circle">${icon('receipt', 26)}</div>
          <div class="empty-title">Belum ada riwayat pesanan</div>
          <p class="empty-desc">Pesanan yang Anda kirim lewat WhatsApp akan otomatis tercatat di sini agar mudah dipesan lagi.</p>
          <button type="button" class="btn-primary" data-jump-tab="beranda">Jelajahi UMKM</button>
        </div>
      ` : `
        <div style="display:flex;flex-direction:column;gap:16px;">
          ${history.map((h) => {
            const statusMap = {
              sent: 'Terkirim ke WhatsApp',
              processing: 'Diproses toko',
              ready: 'Siap diambil',
              completed: 'Selesai'
            };
            const stLabel = statusMap[h.status || 'sent'] || 'Terkirim ke WhatsApp';
            return `
            <div class="nota-paper">
              <div class="nota-header-strip">
                <span>${esc(h.umkm_name)}</span>
                <span class="tabular">${esc(h.pickup_time || 'Secepatnya')}</span>
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-bottom:8px;" class="tabular">
                ${esc(stLabel)} · ${esc(h.delivery_method)}
              </div>
              <div style="font-size:14px;color:var(--text-secondary);margin-bottom:12px;">
                ${(h.items || []).map((it) => `${it.qty}x ${esc(it.name)}`).join(', ')}
              </div>
              <hr class="nota-divider" />
              <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-top:4px;">
                <div class="nota-total-amount tabular" style="font-size:20px;">${formatRp(h.total_amount)}</div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button type="button" class="btn-primary btn-primary-sm" data-reorder-id="${h.id}">Pesan lagi</button>
                  <a class="btn-outline btn-outline-sm" href="https://wa.me/${esc(h.umkm_whatsapp)}?text=${encodeURIComponent(h.wa_message || '')}" target="_blank" rel="noopener">Buka pesan WA</a>
                </div>
              </div>
            </div>
          `;
          }).join('')}
        </div>
      `}
    </div>
  `;
}

// ---------- KURASI TEMATIK (REAL BACKEND) ----------
function renderKurasi() {
  return `
    <div class="page-enter">
      <button type="button" class="btn-text" data-jump-tab="beranda" style="margin-bottom:8px;">
        ${icon('chevron-left', 18)}<span>Kembali ke beranda</span>
      </button>
      <div class="sec-head">
        <div>
          <h1 class="sec-title" style="font-size:26px;">Rekomendasi pilihan Medan</h1>
          <p class="sec-sub">Daftar rekomendasi UMKM Medan pilihan sesuai kebutuhan Anda</p>
        </div>
      </div>
      <div class="curation-grid">
        ${state.curations.map((c) => `
          <button type="button" class="curation-card" data-open-kurasi="${esc(c.slug)}">
            <div>
              <span class="curation-badge">${esc(c.badge || 'Pilihan Medan')}</span>
              <div class="curation-card-title" style="margin-top:8px;">${esc(c.title)}</div>
              <div class="curation-card-sub" style="margin-top:4px;">${esc(c.subtitle)}</div>
            </div>
            <div class="curation-card-meta">Lihat daftar UMKM ${icon('chevron-right', 15)}</div>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

function renderKurasiDetail() {
  const c = state.selectedKurasiDetail;
  if (!c) return '';
  const items = c.items || [];
  return `
    <div class="page-enter">
      <button type="button" class="btn-text" data-jump-tab="kurasi" style="margin-bottom:8px;">
        ${icon('chevron-left', 18)}<span>Semua rekomendasi</span>
      </button>
      <div style="margin-bottom:20px;">
        <span class="curation-badge" style="margin-bottom:8px;">${esc(c.badge || 'Pilihan Medan')}</span>
        <h1 style="font-size:26px;line-height:1.2;margin-bottom:6px;">${esc(c.title)}</h1>
        <p style="font-size:14px;color:var(--text-secondary);">${esc(c.subtitle)}</p>
      </div>
      ${items.length === 0 ? renderEmptySearchState() : `
        <div class="kurasi-cards-grid">
          ${items.map((u) => renderFeaturedCard(u)).join('')}
        </div>
      `}
    </div>
  `;
}

// ---------- PORTAL MITRA ----------
const CHART_SERIES = [
  { key: 'views', cls: 'views', name: 'Profil' },
  { key: 'catalogs', cls: 'catalogs', name: 'Katalog' },
  { key: 'wa_clicks', cls: 'wa', name: 'Klik WA' }
];

function niceChartScale(maxVal) {
  const raw = Math.max(maxVal, 4) / 4;
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const frac = raw / pow;
  const step = (frac <= 1 ? 1 : frac <= 2 ? 2 : frac <= 5 ? 5 : 10) * pow;
  const top = Math.ceil(maxVal / step) * step;
  const ticks = [];
  for (let v = 0; v <= top + 1e-9; v += step) ticks.push(v);
  return { top, ticks };
}

function renderMetricsLineChart(series = []) {
  const pts = Array.isArray(series) ? series : [];
  const num = (p, k) => Number(p?.[k] || 0);
  const hasData = pts.length > 1 && pts.some((p) => CHART_SERIES.some((s) => num(p, s.key) > 0));
  if (!hasData) {
    return `<div class="chart-empty"><p>Belum ada kunjungan. Grafik muncul setelah toko dilihat pembeli.</p></div>`;
  }

  const W = 640, H = 240, padL = 32, padR = 44, padT = 12, padB = 32;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxVal = Math.max(...pts.flatMap((p) => CHART_SERIES.map((s) => num(p, s.key))));
  const { top, ticks } = niceChartScale(maxVal);
  const stepX = plotW / (pts.length - 1);
  const xFor = (i) => padL + i * stepX;
  const yFor = (v) => padT + plotH - (v / top) * plotH;
  const last = pts.length - 1;

  const grid = ticks.map((t) => {
    const y = yFor(t);
    return `
      <line class="chart-grid${t === 0 ? ' is-base' : ''}" x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" />
      <text class="chart-tick" x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end">${t}</text>`;
  }).join('');

  const lines = CHART_SERIES.map((s) => {
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${xFor(i).toFixed(1)},${yFor(num(p, s.key)).toFixed(1)}`).join(' ');
    return `<path class="chart-line cs-${s.cls}" pathLength="1" d="${d}" />`;
  }).join('');

  const ends = CHART_SERIES
    .map((s) => ({ s, v: num(pts[last], s.key), y: yFor(num(pts[last], s.key)) }))
    .sort((a, b) => a.y - b.y);
  let prevY = -Infinity;
  ends.forEach((e) => { e.ly = Math.max(e.y, prevY + 14); prevY = e.ly; });
  const endMarks = ends.map((e) => `
    <circle class="chart-dot cs-${e.s.cls}" cx="${xFor(last).toFixed(1)}" cy="${e.y.toFixed(1)}" r="4" />
    <text class="chart-end" x="${(xFor(last) + 12).toFixed(1)}" y="${(e.ly + 4).toFixed(1)}">${e.v}</text>`).join('');

  const xLabels = pts.map((p, i) => `
    <text class="chart-xlabel${i === last ? ' is-last' : ''}" x="${xFor(i).toFixed(1)}" y="${H - 8}" text-anchor="middle">${esc(p.label)}</text>`).join('');

  const hits = pts.map((p, i) => {
    const x0 = Math.max(0, xFor(i) - stepX / 2);
    const x1 = Math.min(W, xFor(i) + stepX / 2);
    const tip = `${p.label}: ${CHART_SERIES.map((s) => `${s.name} ${num(p, s.key)}`).join(' · ')}`;
    return `<rect class="chart-hit" x="${x0.toFixed(1)}" y="${padT}" width="${(x1 - x0).toFixed(1)}" height="${plotH}" tabindex="0" aria-label="${esc(tip)}" data-tip="${esc(tip)}" data-x-pct="${((xFor(i) / W) * 100).toFixed(2)}" data-y-pct="${((yFor(num(p, 'views')) / H) * 100).toFixed(2)}"></rect>`;
  }).join('');

  return `
    <div class="chart-svg-wrap">
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik tren kunjungan toko ${pts.length} hari terakhir">
        ${grid}${lines}${endMarks}${xLabels}
        <line class="chart-hover-guide" x1="0" y1="${padT}" x2="0" y2="${padT + plotH}" />
        ${hits}
      </svg>
      <div class="chart-tooltip" role="status"></div>
    </div>`;
}

function renderMiniSparklineSvg(series = [], key = 'views', color = '#2F4366') {
  const raw = (series.length ? series : [{ [key]: 0 }, { [key]: 0 }, { [key]: 0 }, { [key]: 0 }, { [key]: 0 }]).map((p) => Number(p[key] || 0));
  const W = 88;
  const H = 34;
  const max = Math.max(4, ...raw);
  const stepX = raw.length > 1 ? W / (raw.length - 1) : W;
  const pts = raw.map((v, i) => [i * stepX, H - 5 - (v / max) * (H - 10)]);
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const area = `${line} L${W},${H} L0,${H} Z`;
  const last = pts[pts.length - 1];
  return `
    <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true" style="flex-shrink:0;">
      <path d="${area}" fill="${color}" fill-opacity="0.10" />
      <path d="${line}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="3" fill="${color}" />
    </svg>
  `;
}

function renderHealthGaugeSvg(score = 80) {
  const s = Math.max(0, Math.min(100, Number(score || 0)));
  const r = 72;
  const cx = 90;
  const cy = 86;
  const halfCirc = Math.PI * r;
  const dashOffset = halfCirc * (1 - s / 100);
  const strokeColor = s >= 80 ? '#146C3E' : s >= 55 ? '#E59E2C' : '#8B3B08';
  return `
    <svg width="180" height="104" viewBox="0 0 180 104" aria-label="Skor kelengkapan toko ${s} persen">
      <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="#EFEDE8" stroke-width="12" stroke-linecap="round" />
      <path class="dash-gauge-arc" d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${strokeColor}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${halfCirc.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}" style="--gauge-circ:${halfCirc.toFixed(1)};--gauge-offset:${dashOffset.toFixed(1)};" />
      <text x="${cx}" y="${cy - 14}" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-size="32" font-weight="600" fill="#1B2538">${s}%</text>
      <text x="${cx}" y="${cy + 10}" text-anchor="middle" font-size="12" fill="#828C9E">/ 100</text>
    </svg>
  `;
}

function renderPeakHoursChartSvg(buckets = []) {
  if (!buckets.length || buckets.every((b) => Number(b.count || 0) === 0)) {
    return '<div class="chart-empty-state" style="padding:16px;">Belum ada pola jam ramai.</div>';
  }
  const maxVal = Math.max(1, ...buckets.map((b) => Number(b.count || 0)));
  const W = 420;
  const H = 150;
  const padL = 32;
  const padR = 16;
  const padT = 18;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const stepX = buckets.length > 1 ? plotW / (buckets.length - 1) : plotW;
  const pts = buckets.map((b, i) => {
    const val = Number(b.count || 0);
    return {
      label: b.label,
      val,
      x: padL + i * stepX,
      y: padT + plotH - (val / maxVal) * plotH
    };
  });
  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)} L${pts[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`;
  const gridLevels = [0, 0.5, 1];

  return `
    <div class="chart-svg-wrap">
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik jam ramai pembeli WIB">
        ${gridLevels.map((g) => {
          const y = padT + plotH * (1 - g);
          const lbl = Math.round(maxVal * g);
          return `
            <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="rgba(27,37,56,0.08)" />
            <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="12" font-weight="400" fill="#828C9E">${lbl}</text>
          `;
        }).join('')}
        <path d="${areaPath}" fill="rgba(229, 158, 44, 0.14)" />
        <path d="${linePath}" fill="none" stroke="#8B3B08" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        ${pts.map((p) => {
          const isPeak = p.val === maxVal && p.val > 0;
          return `
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isPeak ? '4.5' : '3'}" fill="${isPeak ? '#E59E2C' : '#8B3B08'}" stroke="#FFFFFF" stroke-width="1.5" />
            <text x="${p.x.toFixed(1)}" y="${H - 6}" text-anchor="middle" font-size="12" font-weight="400" fill="#828C9E">${esc(p.label)}</text>
            <circle class="chart-hit" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="18" fill="transparent" tabindex="0"
              aria-label="${esc(`${p.label} WIB: ${p.val} aktivitas`)}"
              data-tip="${esc(`${p.label} WIB: ${p.val} aktivitas`)}"
              data-x-pct="${((p.x / W) * 100).toFixed(2)}"
              data-y-pct="${((p.y / H) * 100).toFixed(2)}" />
          `;
        }).join('')}
      </svg>
      <div class="chart-tooltip" role="status"></div>
    </div>
  `;
}

function renderDistrictBarsHtml(topKec = []) {
  if (!topKec.length) return '<div style="font-size:13px;color:var(--text-muted);">Belum ada data kecamatan.</div>';
  const maxCnt = Math.max(1, ...topKec.map((k) => Number(k.cnt || 0)));
  return `
    <div class="insight-bars-list">
      ${topKec.slice(0, 4).map((k) => {
        const cnt = Number(k.cnt || 0);
        const pct = Math.max(8, Math.round((cnt / maxCnt) * 100));
        return `
          <div class="insight-bar-row">
            <div class="insight-bar-head">
              <span>${esc(k.kecamatan)}</span>
              <span class="tabular">${cnt}</span>
            </div>
            <div class="insight-bar-track">
              <div class="insight-bar-fill" style="width:${pct}%;"></div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderMitra() {
  if (!state.token || !state.user) {
    return `
      <div class="page-enter empty-state-box">
        <div class="empty-icon-circle">${icon('shield', 24)}</div>
        <div class="empty-title">Masuk untuk mengakses Portal Merchant</div>
        <p class="empty-desc">Silakan masuk dengan akun Merchant Anda untuk mengelola toko, katalog, dan pesanan.</p>
        <button type="button" class="btn-primary" data-nav-route="login-mitra">Masuk sebagai merchant</button>
      </div>
    `;
  }

  if (state.merchantStores.length === 0) {
    return `
      <div class="page-enter empty-state-box">
        <div class="empty-icon-circle">${icon('store', 24)}</div>
        <div class="empty-title">Anda belum memiliki toko UMKM terdaftar</div>
        <p class="empty-desc">Halo ${esc(state.user.name)}, daftarkan usaha UMKM Medan Anda untuk mulai menerima pesanan via WhatsApp.</p>
        <button type="button" class="btn-primary" data-nav-route="register-merchant">Daftarkan usaha pertama Anda</button>
      </div>
    `;
  }

  const m = state.mitraDetail;
  if (!m) {
    return `
      <div class="card-box" aria-busy="true" aria-label="Memuat data portal merchant">
        <div class="skeleton-block" style="height:24px;width:45%;margin-bottom:16px;"></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px;">
          <div class="skeleton-block" style="height:76px;"></div>
          <div class="skeleton-block" style="height:76px;"></div>
          <div class="skeleton-block" style="height:76px;"></div>
        </div>
        <div class="skeleton-block" style="height:140px;"></div>
      </div>
    `;
  }

  const metrics = state.mitraMetrics || {
    profile_views: m.views_count || 0,
    catalog_views: m.catalog_views || 0,
    wa_clicks: m.wa_clicks || 0,
    orders_count: state.mitraOrders.length,
    active_menus: (m.menus || []).filter((x) => x.is_active).length,
    total_menus: (m.menus || []).length,
    avg_rating: m.rating || 0,
    review_count: m.review_count || 0,
    unreplied_reviews: (m.reviews || []).filter((r) => !r.reply).length,
    health_score: 75,
    health_label: 'Baik',
    chart_series: []
  };
  const unreplied = (m.reviews || []).filter((r) => !r.reply);
  const tier = m.package_tier || 'dasar';
  const tierName = tier === 'sultan' ? 'Eksklusif Sultan' : tier === 'naik_kelas' ? 'Usaha Naik Kelas' : 'Dasar (Gratis)';
  const tierBadgeHtml = tier === 'sultan'
    ? `<span class="mitra-tier-badge tier-sultan">${icon('award', 13)} <span>Eksklusif Sultan</span></span>`
    : tier === 'naik_kelas'
      ? `<span class="mitra-tier-badge tier-naik-kelas">${icon('trending-up', 13)} <span>Unggulan · Naik Kelas</span></span>`
      : `<span class="mitra-tier-badge tier-dasar"><span>Dasar · Gratis</span></span>`;
  const isPaidTier = tier === 'naik_kelas' || tier === 'sultan';
  const pkgs = state.promoPackages.length > 0 ? state.promoPackages : [];
  const topMenu = (m.menus || []).find((x) => x.is_bestseller && x.is_active) || (m.menus || [])[0] || null;
  const highlightImg = topMenu ? getMenuPhoto(topMenu, m) : getUmkmPhoto(m);
  const catRatio = metrics.profile_views > 0 ? Math.min(100, Math.round((metrics.catalog_views / metrics.profile_views) * 100)) : 0;
  const waRatio = metrics.profile_views > 0 ? Math.min(100, Math.round((metrics.wa_clicks / metrics.profile_views) * 100)) : 0;
  const activeMenuSlots = metrics.total_menus > 0 ? Math.round((metrics.active_menus / metrics.total_menus) * 10) : 0;
  const photoMenuSlots = metrics.total_menus > 0 ? Math.round(((metrics.photo_menus || 0) / metrics.total_menus) * 10) : 0;

  const activeTabObj = MITRA_TABS.find((t) => t.id === state.mitraSubTab) || MITRA_TABS[0];
  const hasStorePhoto = Boolean(m.image_url);
  const hasEnoughMenus = metrics.active_menus >= 3;
  const hasStory = Boolean((m.story || '').trim());

  return `
    <div class="mitra-shell" data-tier="${esc(tier)}">
      <aside class="mitra-sidebar" aria-label="Navigasi Portal Merchant">
        <div>
          <div class="mitra-sidebar-store">
            <div class="mitra-sidebar-store-row">
              <div class="dash-store-mark">${icon(tier === 'sultan' ? 'award' : 'store', 16)}</div>
              <div style="min-width:0;">
                <div class="mitra-sidebar-store-name">${esc(m.name)}</div>
                <div class="mitra-sidebar-tier-text">${esc(tierName)}</div>
              </div>
            </div>
          </div>

          <div class="mitra-sidebar-label" style="margin-top:12px;">Menu toko</div>
          <nav class="mitra-nav-list">
            ${MITRA_TABS.map((t) => {
              const isAct = state.mitraSubTab === t.id;
              return `
                <button type="button" class="mitra-nav-item ${isAct ? 'active' : ''}" data-mitra-tab="${t.id}" ${isAct ? 'aria-current="page"' : ''}>
                  ${icon(t.icon, 18)}
                  <span>${esc(t.label)}</span>
                </button>
              `;
            }).join('')}
          </nav>
        </div>

        <div class="mitra-sidebar-footer">
          ${(() => {
            const q = getMerchantBranchQuota();
            if (q.tier === 'dasar') {
              return `<button type="button" class="mitra-nav-item" id="btn-add-branch-locked">
                ${icon('lock', 18)}
                <span>Cabang (paket berbayar)</span>
              </button>`;
            }
            return q.canAdd
              ? `<button type="button" class="mitra-nav-item" data-nav-route="register-merchant">
                  ${icon('plus', 18)}
                  <span>Tambah cabang (${q.count}/${q.maxStores})</span>
                </button>`
              : `<button type="button" class="mitra-nav-item" id="btn-add-branch-locked">
                  ${icon('lock', 18)}
                  <span>Cabang penuh (${q.count}/${q.maxStores})</span>
                </button>`;
          })()}
          <button type="button" class="mitra-nav-item" id="btn-sidebar-logout" style="color:var(--danger);">
            ${icon('log-out', 18)}
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      <div class="mitra-main page-enter">
        <!-- Clean Workspace Header -->
        <div class="dash-header-bar">
          <div>
            <h1 class="dash-page-title">${esc(activeTabObj.label)}</h1>
            <div class="dash-page-sub">
              ${state.mitraSubTab === 'profil'
                ? `Perbarui informasi ${esc(m.name)} yang tampil di halaman pembeli`
                : `<span>${esc(m.name)}, ${esc(m.district)}</span>
                   <span class="dash-verified-inline">${icon('check-circle', 14)} <span>Terverifikasi WhatsApp</span></span>`}
            </div>
          </div>
          <div class="dash-controls">
            ${state.merchantStores.length > 1 ? `
              <select id="mitra-store-select" class="form-select dash-store-select" aria-label="Pilih toko Anda">
                ${state.merchantStores.map((u) => `<option value="${u.id}" ${Number(u.id) === Number(state.mitraUmkmId) ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}
              </select>
            ` : ''}
            ${state.mitraSubTab === 'dashboard' ? `<span class="dash-date-label">${icon('calendar', 15)} <span>30 hari terakhir</span></span>` : ''}
          </div>
        </div>

      ${state.mitraSubTab === 'dashboard' ? `
        ${(() => {
          const daysLeft = m.featured_until ? Math.max(0, Math.ceil((new Date(m.featured_until) - Date.now()) / 86400000)) : null;
          const daysText = daysLeft !== null ? ` · Sisa ${daysLeft} hari` : '';
          if (tier === 'sultan') {
            return `
              <div class="tier-spotlight-banner">
                <span class="tier-spotlight-text">${icon('award', 16)} <span>Posisi teratas Beranda, slot sponsor kurasi, dan insight lengkap</span></span>
                <span class="tier-quota-text tabular">${state.merchantStores.length}/5 toko${daysText}</span>
              </div>
            `;
          }
          if (tier === 'naik_kelas') {
            return `
              <div class="tier-spotlight-banner">
                <span class="tier-spotlight-text">${icon('trending-up', 16)} <span>Lencana Unggulan, prioritas pencarian Medan, dan insight jam ramai</span></span>
                <span class="tier-quota-text tabular">${state.merchantStores.length}/3 toko${daysText}</span>
              </div>
            `;
          }
          if (m.is_featured && daysLeft !== null && daysLeft > 0) {
            return `
              <div class="tier-spotlight-banner">
                <span class="tier-spotlight-text">${icon('zap', 16)} <span>Boost Akhir Pekan aktif · prioritas pencarian Medan</span></span>
                <span class="tier-quota-text tabular">Sisa ${daysLeft} hari</span>
              </div>
            `;
          }
          return '';
        })()}

        <!-- Top Row: 3 KPI Cards -->
        <div class="dash-kpi-grid">
          <div class="dash-kpi-card">
            <div class="dash-kpi-top">
              <span>Tayangan profil</span>
              <span class="dash-kpi-icon-muted">${icon('eye', 16)}</span>
            </div>
            <div class="dash-kpi-val tabular" data-kpi-count="${Number(metrics.profile_views || 0)}">${Number(metrics.profile_views || 0).toLocaleString('id-ID')}</div>
            <div class="dash-kpi-delta ${metrics.profile_views > 0 ? '' : 'neutral'} tabular">
              ${metrics.profile_views > 0 ? 'Aktif dilihat' : 'Belum ada tayangan'}
            </div>
          </div>

          <div class="dash-kpi-card">
            <div class="dash-kpi-top">
              <span>Kunjungan katalog</span>
              <span class="dash-kpi-icon-muted">${icon('shopping-bag', 16)}</span>
            </div>
            <div class="dash-kpi-val tabular" data-kpi-count="${Number(metrics.catalog_views || 0)}">${Number(metrics.catalog_views || 0).toLocaleString('id-ID')}</div>
            <div class="dash-kpi-delta ${catRatio > 0 ? '' : 'neutral'} tabular">
              ${catRatio}% dari tayangan
            </div>
          </div>

          <div class="dash-kpi-card">
            <div class="dash-kpi-top">
              <span>Klik order WhatsApp</span>
              <span class="dash-kpi-icon-muted">${icon('message-circle', 16)}</span>
            </div>
            <div class="dash-kpi-val tabular" data-kpi-count="${Number(metrics.wa_clicks || 0)}">${Number(metrics.wa_clicks || 0).toLocaleString('id-ID')}</div>
            <div class="dash-kpi-delta ${waRatio > 0 ? '' : 'neutral'} tabular">
              ${waRatio}% konversi
            </div>
          </div>
        </div>

        <!-- Middle Asymmetric Grid: Photo Highlight | Timeline & Checklist | Health Gauge + 2x2 -->
        <div class="dash-mid-grid">
          <div class="dash-photo-card ${highlightImg ? '' : 'is-empty'}">
            ${highlightImg
              ? `<img src="${esc(highlightImg)}" alt="${esc(m.name)}" />
                 <div class="dash-photo-scrim">
                   <div class="dash-photo-kicker">${topMenu ? 'Menu unggulan toko' : 'Etalase toko'}</div>
                   <div class="dash-photo-title">${esc(topMenu ? topMenu.name : m.name)}</div>
                   <div class="dash-photo-sub tabular">${topMenu ? formatRp(topMenu.price) : `${esc(m.district)} · ${esc(formatCategoryLabel(m.category))}`}</div>
                   <button type="button" class="btn-primary btn-primary-sm btn-full" data-mitra-tab="katalog">Kelola katalog menu</button>
                 </div>`
              : `<div class="dash-photo-empty-body">
                   <div class="dash-photo-empty-mark" aria-hidden="true">${esc(getInitials(m.name))}</div>
                   <div class="dash-photo-empty-meta">${icon('store', 16)} <span>${esc(formatCategoryLabel(m.category))}</span></div>
                   <div class="dash-photo-empty-title">${esc(m.name)}</div>
                   <button type="button" class="btn-primary btn-primary-sm btn-full" data-mitra-tab="katalog">Kelola katalog menu</button>
                 </div>`
            }
          </div>

          <div class="dash-card">
            <div class="dash-card-head dash-card-head-spaced">
              <h2 class="dash-card-title">Aktivitas dan order terbaru</h2>
              <button type="button" class="btn-text dash-card-link" id="btn-jump-katalog">Kelola menu</button>
            </div>
            <div class="dash-timeline">
                ${state.mitraOrders.length === 0 ? `
                  <div class="dash-tl-item">
                    <span class="dash-tl-dot navy"></span>
                    <div>
                      <div style="font-size:13.5px;font-weight:500;">Toko aktif di direktori Medan</div>
                      <div style="font-size:12.5px;color:var(--text-muted);">Belum ada pesanan WhatsApp masuk hari ini.</div>
                    </div>
                  </div>
                ` : state.mitraOrders.slice(0, 2).map((o, idx) => `
                  <div class="dash-tl-item">
                    <span class="dash-tl-dot ${idx === 0 ? 'green' : 'amber'}"></span>
                    <div style="flex:1;min-width:0;">
                      <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
                        <span style="font-size:14px;font-weight:500;color:var(--text-primary);">${esc(o.buyer_name)}</span>
                        <span class="tabular" style="font-size:14px;font-weight:600;color:var(--sienna);">${formatRp(o.total_amount)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:4px;flex-wrap:wrap;">
                        <span style="font-size:12px;color:var(--text-muted);">${esc(o.delivery_method)} · ${esc(o.pickup_time || 'Secepatnya')}</span>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <select class="dash-order-status-select" data-order-status="${o.id}" aria-label="Ubah status pesanan">
                            <option value="sent" ${(o.status || 'sent') === 'sent' ? 'selected' : ''}>Terkirim WA</option>
                            <option value="processing" ${o.status === 'processing' ? 'selected' : ''}>Diproses</option>
                            <option value="ready" ${o.status === 'ready' ? 'selected' : ''}>Siap diambil</option>
                            <option value="completed" ${o.status === 'completed' ? 'selected' : ''}>Selesai</option>
                          </select>
                          <button type="button" class="btn-outline btn-outline-sm" data-copy-order-msg="${o.id}" style="min-height:28px;padding:0 8px;font-size:12px;">Salin info</button>
                        </div>
                      </div>
                    </div>
                  </div>
                `).join('')}
                <div class="dash-tl-item">
                  <span class="dash-tl-dot ${metrics.unreplied_reviews > 0 ? 'sienna' : 'green'}"></span>
                  <div>
                    <div style="font-size:13.5px;font-weight:500;">${metrics.unreplied_reviews > 0 ? `${metrics.unreplied_reviews} ulasan menunggu balasan` : 'Semua ulasan sudah ditanggapi'}</div>
                    <div style="font-size:12px;color:var(--text-muted);">Pantau kepuasan pembeli di tab Ulasan.</div>
                  </div>
                </div>
              </div>
            <div class="dash-checklist">
              <div class="dash-checklist-title">Kelengkapan toko</div>
              <button type="button" class="dash-check-row" data-mitra-tab="profil">
                <span>Foto sampul &amp; cerita usaha</span>
                <span class="dash-check-pill ${hasStorePhoto && hasStory ? 'done' : ''}">${hasStorePhoto && hasStory ? 'Lengkap' : 'Lengkapi'}</span>
              </button>
              <button type="button" class="dash-check-row" data-mitra-tab="katalog">
                <span>Minimal 3 menu aktif (${metrics.active_menus}/3)</span>
                <span class="dash-check-pill ${hasEnoughMenus ? 'done' : ''}">${hasEnoughMenus ? 'Lengkap' : 'Tambah'}</span>
              </button>
            </div>
          </div>

          <div class="dash-card">
            <div class="dash-card-head">
              <h2 class="dash-card-title">Kelengkapan toko</h2>
            </div>
            <div class="dash-gauge-wrap">
              ${renderHealthGaugeSvg(metrics.health_score)}
              ${(() => {
                const sc = Number(metrics.health_score || 0);
                const bandCls = sc >= 80 ? 'band-high' : sc >= 55 ? 'band-mid' : 'band-low';
                return `<span class="dash-status-pill ${bandCls}">${esc(metrics.health_label || (sc >= 80 ? 'Baik' : sc >= 55 ? 'Cukup' : 'Perlu dilengkapi'))}</span>`;
              })()}
            </div>
          </div>
        </div>

        <div class="dash-card dash-summary-card">
          <h2 class="dash-card-title">Ringkasan toko</h2>
          <div class="dash-mini-4">
            <div class="dash-mini-box">
              <div class="dash-mini-lbl">Menu aktif</div>
              <div class="dash-mini-val tabular">${metrics.active_menus}/${metrics.total_menus}</div>
            </div>
            <div class="dash-mini-box">
              <div class="dash-mini-lbl">Order WA</div>
              <div class="dash-mini-val tabular">${metrics.orders_count}</div>
              <div class="dash-mini-sub tabular">${formatRp(metrics.total_revenue || 0)}</div>
            </div>
            <div class="dash-mini-box">
              <div class="dash-mini-lbl">Rating</div>
              <div class="dash-mini-val tabular">${formatRating(metrics.avg_rating, metrics.review_count)}</div>
            </div>
            <div class="dash-mini-box">
              <div class="dash-mini-lbl">Ulasan</div>
              <div class="dash-mini-val tabular">${metrics.review_count}</div>
            </div>
          </div>
        </div>

        <!-- Bottom Grid: Main 7-Day Trend Chart (Paid) / Locked (Free) + Menu Capacity & QR Kasir -->
        <div class="dash-bottom-grid">
          ${isPaidTier ? `
            <div class="dash-card">
              <div class="dash-card-head" style="flex-wrap:wrap;">
                <div>
                  <h2 class="dash-card-title">Tren kunjungan toko (7 hari)</h2>
                  <div style="font-size:12px;color:var(--text-muted);">Profil, katalog, dan klik pesanan WhatsApp</div>
                </div>
                <div class="chart-legend">
                  <span class="legend-item"><span class="legend-dot" style="background:#2F4366;"></span> Profil</span>
                  <span class="legend-item"><span class="legend-dot" style="background:#E59E2C;"></span> Katalog</span>
                  <span class="legend-item"><span class="legend-dot" style="background:#8B3B08;"></span> Klik WA</span>
                </div>
              </div>
              ${renderMetricsLineChart(metrics.chart_series)}
              ${state.mitraInsights && !state.mitraInsights.locked && state.mitraInsights.data?.has_data ? (() => {
                const ins = state.mitraInsights.data;
                const topItem = (ins.top_ordered_menus || [])[0] || null;
                const peakChips = (ins.peak_hours || []).length ? ins.peak_hours : ['Belum ada pola'];
                const kecChips = (ins.top_kecamatan || []).length ? ins.top_kecamatan.map((x) => x.kecamatan) : ['Belum tersedia'];
                const baseTip = String(ins.action_tip || '').replace(/^Rata-rata belanja Rp[\d.]+\.\s*/i, '');
                const sultanExtra = tier === 'sultan'
                  ? ` (${Number(ins.voucher_used_total || 0)}x voucher diklaim · ${Number(ins.repeat_buyers || 0)} pelanggan ulang)`
                  : '';
                return `
                  <section class="insight-block" aria-labelledby="insight-title">
                    <h3 id="insight-title" class="insight-title">Ringkasan performa</h3>
                    <dl class="insight-grid">
                      <div class="insight-item">
                        <dt>Jam ramai dicari</dt>
                        <dd><ul class="insight-chips">${peakChips.map((h) => `<li class="tabular">${esc(h)}</li>`).join('')}</ul></dd>
                      </div>
                      <div class="insight-item">
                        <dt>Kecamatan peminat utama</dt>
                        <dd><ul class="insight-chips">${kecChips.map((k) => `<li>${esc(k)}</li>`).join('')}</ul></dd>
                      </div>
                      <div class="insight-item">
                        <dt>Menu paling laku</dt>
                        <dd class="insight-value">${esc(topItem ? topItem.name : 'Belum ada order')}</dd>
                        ${topItem ? `<dd class="insight-sub tabular">${Number(topItem.qty || 0)}x terjual</dd>` : ''}
                      </div>
                      <div class="insight-item">
                        <dt>Rata-rata order</dt>
                        <dd class="insight-value tabular">${ins.avg_order_value > 0 ? formatRp(ins.avg_order_value) : 'Belum ada order'}</dd>
                        ${ins.avg_order_value > 0 ? `<dd class="insight-sub">${ins.pickup_pct}% ambil</dd>` : ''}
                      </div>
                    </dl>
                    ${baseTip ? `
                      <div class="insight-tip">
                        ${icon('sparkles', 16)}
                        <p>${esc(baseTip + sultanExtra)}</p>
                      </div>
                    ` : ''}
                  </section>
                `;
              })() : `
                <section class="insight-block" aria-labelledby="insight-title">
                  <h3 id="insight-title" class="insight-title">Ringkasan performa</h3>
                  <p style="font-size:14px;color:var(--text-secondary);">
                    Insight jam ramai pembeli dan kecamatan peminat aktif untuk paket ${esc(tierName)}, dan akan terisi otomatis seiring kunjungan pembeli.
                  </p>
                </section>
              `}
            </div>
          ` : `
            <div class="dash-card dash-locked-card">
              <div>
                <div class="mitra-tier-badge tier-dasar" style="margin-bottom:10px;">${icon('lock', 13)} <span>Khusus paket berbayar</span></div>
                <h2 class="dash-card-title" style="margin-bottom:6px;">Tren kunjungan &amp; insight pembeli</h2>
                <p style="font-size:14px;color:var(--text-secondary);max-width:56ch;">
                  Toko Anda sudah dilihat <strong class="tabular" style="color:var(--navy);">${Number(metrics.profile_views || 0).toLocaleString('id-ID')} kali</strong> dengan <strong class="tabular" style="color:var(--sienna);">${Number(metrics.wa_clicks || 0).toLocaleString('id-ID')} klik WhatsApp</strong>. Buka grafik tren 7 hari, jam ramai pembeli, kecamatan peminat, dan voucher toko di paket Usaha Naik Kelas.
                </p>
              </div>
              <div>
                <button type="button" class="btn-primary btn-primary-sm" data-mitra-tab="promosi">Lihat paket promosi</button>
              </div>
            </div>
          `}

          <div class="dash-card" style="justify-content:space-between;">
            <div>
              <h2 class="dash-card-title" style="margin-bottom:12px;">Katalog dan QR meja kasir</h2>
              <div class="seg-bar-row" style="margin-bottom:12px;">
                <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--text-secondary);">
                  <span>Menu aktif</span>
                  <span class="tabular">${metrics.active_menus} dari ${metrics.total_menus}</span>
                </div>
                <div class="seg-bar-pills">
                  ${Array.from({ length: 10 }, (_, i) => `<span class="seg-bar-cell ${i < activeMenuSlots ? 'filled' : ''}"></span>`).join('')}
                </div>
              </div>
              <div class="seg-bar-row" style="margin-bottom:16px;">
                <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--text-secondary);">
                  <span>Menu berfoto</span>
                  <span class="tabular">${metrics.photo_menus || 0} dari ${metrics.total_menus}</span>
                </div>
                <div class="seg-bar-pills">
                  ${Array.from({ length: 10 }, (_, i) => `<span class="seg-bar-cell ${i < photoMenuSlots ? 'filled navy' : ''}"></span>`).join('')}
                </div>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:12px;padding-top:12px;border-top:1px solid var(--hairline);">
              <img src="/api/umkm/${m.id}/qrcode" alt="QR Code ${esc(m.name)}" width="72" height="72" style="border:1px solid var(--hairline);border-radius:8px;background:#FFFFFF;" />
              <div style="flex:1;min-width:0;">
                <div style="font-size:13px;font-weight:500;color:var(--text-primary);">QR etalase toko</div>
                <div style="font-size:12px;color:var(--text-muted);margin-bottom:8px;">Cetak untuk meja kasir</div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <a class="btn-outline btn-outline-sm" href="/api/umkm/${m.id}/qrcode?download=1" download="qr-${esc(m.slug || 'toko')}.svg">
                    ${icon('download', 15)}<span>Unduh QR</span>
                  </a>
                  <button type="button" class="btn-outline btn-outline-sm" id="btn-print-qr-card">
                    <span>Cetak kartu meja</span>
                  </button>
                  <button type="button" class="btn-outline btn-outline-sm" id="btn-copy-bio-link">
                    <span>Salin link bio</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        ${isPaidTier && state.mitraInsights && !state.mitraInsights.locked && state.mitraInsights.data?.has_data ? (() => {
          const ins = state.mitraInsights.data;
          const orderedRows = (ins.top_ordered_menus || []).length > 0
            ? ins.top_ordered_menus
            : (ins.top_menus || []).map((tm) => ({ name: tm.name, qty: 0 }));
          return `
            <div class="dash-analytics-grid">
              <div class="dash-card">
                <div class="dash-card-head">
                  <div>
                    <h2 class="dash-card-title">Grafik jam ramai pembeli (WIB)</h2>
                    <div style="font-size:12px;color:var(--text-muted);">Arahkan kursor ke titik grafik untuk melihat angka</div>
                  </div>
                </div>
                ${renderPeakHoursChartSvg(ins.hourly_buckets || [])}
              </div>
              <div class="dash-card">
                <div class="dash-card-head">
                  <h2 class="dash-card-title">Tabel menu paling laku</h2>
                </div>
                ${orderedRows.length > 0 ? `
                  <div class="branch-compare-table-wrap" style="margin-top:0;">
                    <table class="branch-compare-table">
                      <thead>
                        <tr>
                          <th>Menu</th>
                          <th>Terjual</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${orderedRows.map((row, idx) => `
                          <tr class="${idx === 0 && row.qty > 0 ? 'is-current' : ''}">
                            <td><strong>${esc(row.name)}</strong></td>
                            <td class="tabular" style="font-weight:600;color:var(--sienna);">${row.qty > 0 ? `${row.qty} porsi` : 'Unggulan'}</td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                ` : '<p style="font-size:13px;color:var(--text-muted);">Belum ada data menu terjual.</p>'}
              </div>
            </div>
          `;
        })() : ''}

        ${tier === 'sultan' ? `
          <div class="dash-card" style="margin-top:16px;">
            <div class="dash-card-head" style="flex-wrap:wrap;gap:12px;">
              <div>
                <h2 class="dash-card-title">Rekap cabang &amp; laporan omzet</h2>
                <div style="font-size:12px;color:var(--text-muted);">Khusus Eksklusif Sultan · perbandingan performa &amp; omzet antar cabang</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${(state.mitraBranchSummary || []).length > 0 ? `
                  <button type="button" class="btn-primary btn-primary-sm" id="btn-export-branches-csv">
                    ${icon('download', 15)}<span>Export laporan semua cabang</span>
                  </button>
                ` : ''}
                <button type="button" class="btn-outline btn-outline-sm" id="btn-export-orders-csv">
                  ${icon('download', 15)}<span>Export order toko ini (${state.mitraOrders.length})</span>
                </button>
              </div>
            </div>
            ${(state.mitraBranchSummary || []).length > 1 ? `
              <div class="branch-compare-table-wrap">
                <table class="branch-compare-table">
                  <thead>
                    <tr>
                      <th>Cabang</th>
                      <th>Tayangan</th>
                      <th>Katalog</th>
                      <th>Klik WA</th>
                      <th>Order WA</th>
                      <th>Omzet WA</th>
                      <th>Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${(state.mitraBranchSummary || []).map((b, idx) => `
                      <tr class="${Number(b.id) === Number(m.id) ? 'is-current' : ''}">
                        <td>
                          <strong>${esc(b.name)}</strong>
                          ${idx === 0 && Number(b.total_revenue || 0) > 0 ? `<span class="badge-terlaris" style="margin-left:6px;">Paling untung</span>` : ''}
                          <div style="font-size:12px;color:var(--text-muted);">${esc(b.district)}</div>
                        </td>
                        <td class="tabular">${Number(b.views_count || 0).toLocaleString('id-ID')}</td>
                        <td class="tabular">${Number(b.catalog_views || 0).toLocaleString('id-ID')}</td>
                        <td class="tabular">${Number(b.wa_clicks || 0).toLocaleString('id-ID')}</td>
                        <td class="tabular">${Number(b.orders_count || 0)}</td>
                        <td class="tabular" style="font-weight:600;color:var(--sienna);">${formatRp(b.total_revenue || 0)}</td>
                        <td class="tabular">${formatRating(b.rating, b.review_count)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            ` : `
              <p style="font-size:13px;color:var(--text-secondary);">Tambahkan cabang dari menu sidebar untuk melihat tabel perbandingan antar cabang di sini.</p>
            `}
          </div>
        ` : ''}
      ` : ''}

      ${state.mitraSubTab === 'katalog' ? `
        <div class="sec-head">
          <h2 class="sec-title">Katalog menu (${(m.menus || []).length})</h2>
          <button type="button" class="btn-primary btn-primary-sm" id="btn-add-menu">
            ${icon('plus', 16)}<span>Tambah menu</span>
          </button>
        </div>
        ${(m.menus || []).length === 0 ? `
          <div class="empty-state-box">
            <div class="empty-icon-circle">${icon('utensils', 26)}</div>
            <div class="empty-title">Belum ada menu di katalog</div>
            <p class="empty-desc">Tambahkan menu pertama Anda agar pembeli bisa langsung memesan ke WhatsApp.</p>
            <button type="button" class="btn-primary" id="btn-add-menu-empty">${icon('plus', 16)} Tambah menu pertama</button>
          </div>
        ` : (m.menus || []).map((it) => `
          <div class="mitra-catalog-row">
            ${renderPhoto(getMenuPhoto(it, m), it.name, 'mitra-menu-thumb', it.name, 14)}
            <div style="flex:1;min-width:0;">
              <div style="font-size:15px;font-weight:600;color:var(--navy);">${esc(it.name)}</div>
              <div class="tabular" style="font-size:13.5px;color:var(--sienna);font-weight:600;">${formatRp(it.price)}</div>
            </div>
            <button type="button" class="btn-outline btn-outline-sm" data-toggle-menu="${it.id}" data-active="${it.is_active ? '1' : '0'}">${it.is_active ? 'Aktif' : 'Stok habis'}</button>
            <button type="button" class="icon-circle-btn" data-edit-menu="${it.id}" aria-label="Edit harga">${icon('edit', 16)}</button>
            <button type="button" class="icon-circle-btn" data-del-menu="${it.id}" aria-label="Hapus menu">${icon('trash', 16)}</button>
          </div>
        `).join('')}
      ` : ''}

      ${state.mitraSubTab === 'jadwal' ? `
        <div class="card-box">
          <div class="sec-head" style="margin-bottom:12px;">
            <h2 class="sec-title">Jam buka mingguan (WIB)</h2>
            <button type="button" class="btn-text" id="btn-apply-all-days">Terapkan Senin ke semua hari</button>
          </div>
          <form id="form-schedules">
            ${(m.schedules || []).map((s) => `
              <div class="schedule-row ${s.is_open ? '' : 'disabled'}" data-day-row="${s.day_index}">
                <label style="display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;">
                  <input type="checkbox" class="sched-toggle" data-day="${s.day_index}" ${s.is_open ? 'checked' : ''} />
                  <span>${esc(s.day_name)}</span>
                </label>
                <div style="display:flex;align-items:center;gap:6px;">
                  <input type="time" class="form-input sched-open tabular" data-day="${s.day_index}" value="${esc(s.open_time)}" ${s.is_open ? '' : 'disabled'} style="min-height:36px;padding:4px 8px;width:112px;" />
                  <span>–</span>
                  <input type="time" class="form-input sched-close tabular" data-day="${s.day_index}" value="${esc(s.close_time)}" ${s.is_open ? '' : 'disabled'} style="min-height:36px;padding:4px 8px;width:112px;" />
                </div>
              </div>
            `).join('')}
            <button type="submit" class="btn-primary" style="width:100%;margin-top:10px;">Simpan jam buka</button>
          </form>
        </div>

        <div class="card-box">
          <h3 style="font-size:16px;color:var(--navy);margin-bottom:10px;">Jadwal Libur Khusus</h3>
          <form id="form-special-closure" style="display:grid;grid-template-columns:1fr 1.5fr auto;gap:8px;align-items:end;">
            <div>
              <label class="form-label" for="sc-date">Tanggal</label>
              <input class="form-input" id="sc-date" name="date" type="date" required />
            </div>
            <div>
              <label class="form-label" for="sc-reason">Alasan</label>
              <input class="form-input" id="sc-reason" name="reason" placeholder="Contoh: Libur Lebaran" required />
            </div>
            <button type="submit" class="btn-navy" style="height:44px;">Simpan</button>
          </form>
          ${(m.special_closures || []).length > 0 ? `
            <div style="margin-top:12px;">
              ${m.special_closures.map((c) => `
                <div class="schedule-row disabled">
                  <span class="tabular" style="font-weight:600;">${esc(c.date)}</span>
                  <span style="font-size:13px;">${esc(c.reason)}</span>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      ` : ''}

      ${state.mitraSubTab === 'ulasan' ? `
        <div class="sec-head">
          <h2 class="sec-title">Ulasan pembeli</h2>
          <div class="segmented-control">
            <button type="button" class="seg-btn ${state.reviewFilter === 'unreplied' ? 'active' : ''}" data-rfilter="unreplied">Belum dibalas (${unreplied.length})</button>
            <button type="button" class="seg-btn ${state.reviewFilter === 'all' ? 'active' : ''}" data-rfilter="all">Semua (${(m.reviews || []).length})</button>
          </div>
        </div>
        ${((state.reviewFilter === 'unreplied' ? unreplied : (m.reviews || []))).length === 0 ? `
          <div class="empty-state-box">
            <div class="empty-icon-circle">${icon('message-square', 26)}</div>
            <div class="empty-title">${state.reviewFilter === 'unreplied' ? 'Semua ulasan sudah dibalas' : 'Belum ada ulasan pembeli'}</div>
            <p class="empty-desc">Ulasan dari pembeli akan muncul di sini agar Anda bisa menanggapinya secara publik.</p>
          </div>
        ` : ((state.reviewFilter === 'unreplied' ? unreplied : (m.reviews || []))).map((r) => `
          <div class="card-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong style="font-size:14.5px;color:var(--navy);">${esc(r.author_name)}</strong>
              <span class="meta-inline">
                ${r.reply ? `<span class="badge-terlaris">Sudah dibalas</span>` : ''}
                ${icon('star', 14, { fill: '#E59E2C', stroke: '#E59E2C' })}
                <span class="tabular" style="font-weight:600;">${formatRating(r.rating, 1)}</span>
              </span>
            </div>
            <p style="font-size:14px;color:var(--text-secondary);margin-bottom:10px;">${esc(r.comment)}</p>
            ${r.reply ? `
              <div style="margin-bottom:10px;padding:10px 12px;background:var(--sand-light);border-left:3px solid var(--amber);border-radius:10px;font-size:13px;">
                <strong>Balasan Anda:</strong> ${esc(r.reply)}
              </div>
            ` : ''}
            <form data-reply-form="${r.id}" style="display:flex;gap:8px;">
              <input class="form-input" name="reply" placeholder="${r.reply ? 'Perbarui tanggapan...' : 'Tulis tanggapan publik...'}" value="${esc(r.reply || '')}" required />
              <button type="submit" class="btn-primary btn-primary-sm" style="height:44px;">${r.reply ? 'Perbarui' : 'Kirim'}</button>
            </form>
          </div>
        `).join('')}
      ` : ''}

      ${state.mitraSubTab === 'promosi' ? `
        <div class="sec-head">
          <div>
            <h2 class="sec-title">Paket promosi merchant</h2>
            <p class="sec-sub">Upgrade berbayar melalui checkout QRIS / Virtual Account</p>
          </div>
        </div>
        <div class="promo-grid">
          ${(() => {
            const tierRank = { dasar: 0, naik_kelas: 1, sultan: 2 };
            const currentRank = tierRank[tier] ?? 0;
            return pkgs.filter((p) => p.code !== 'boost_3d').map((pkg) => {
              const pkgRank = tierRank[pkg.code] ?? 0;
              const active = m.package_tier === pkg.code;
              const isLower = pkgRank < currentRank;
              const isRec = pkg.code === 'naik_kelas' && !active && !isLower;
              return `
                <div class="promo-card ${active ? 'active' : ''} ${isRec ? 'recommended' : ''}">
                  <div>
                    ${isRec ? `<div style="font-size:12px;font-weight:600;color:var(--sienna);margin-bottom:4px;">Pilihan populer</div>` : ''}
                    <div style="font-size:17px;font-weight:600;color:var(--navy);">${esc(pkg.name)}</div>
                    <div class="tabular" style="font-size:24px;font-weight:600;color:var(--sienna);margin-top:4px;">
                      ${formatRp(pkg.price)}<span style="font-size:12px;color:var(--text-muted);font-weight:400;"> / ${pkg.duration_days || 30} hari</span>
                    </div>
                  </div>
                  <ul class="promo-benefit-list">
                    ${(pkg.benefits || []).map((b) => `<li>${icon('check-circle', 16)}<span>${esc(b)}</span></li>`).join('')}
                  </ul>
                  ${active
                    ? `<div style="font-size:13px;font-weight:600;color:var(--navy);padding-top:6px;display:inline-flex;align-items:center;gap:6px;">${icon('check-circle', 16)}<span>Paket aktif saat ini</span></div>`
                    : isLower
                      ? `<div style="font-size:13px;color:var(--text-muted);padding-top:6px;">Sudah tercakup di paket Anda</div>`
                      : `<button type="button" class="btn-primary" data-buy-pkg="${esc(pkg.code)}" style="width:100%;">
                          Checkout &amp; Upgrade
                        </button>`
                  }
                </div>
              `;
            }).join('');
          })()}
        </div>

        ${(() => {
          const boostPkg = pkgs.find((p) => p.code === 'boost_3d');
          if (tier !== 'dasar' || !boostPkg) return '';
          return `
            <div class="boost-addon-strip">
              <div>
                <div style="font-size:14px;font-weight:600;color:var(--navy);">Belum siap langganan bulanan? Coba ${esc(boostPkg.name)}</div>
                <div style="font-size:13px;color:var(--text-secondary);">Tampil di posisi Unggulan selama ${boostPkg.duration_days || 3} hari saat ramai akhir pekan.</div>
              </div>
              <button type="button" class="btn-outline btn-outline-sm" data-buy-pkg="boost_3d">
                Coba ${formatRp(boostPkg.price)} / ${boostPkg.duration_days || 3} hari
              </button>
            </div>
          `;
        })()}

        <div class="card-box" style="margin-top:20px;">
          <h3 style="font-size:16px;color:var(--navy);margin-bottom:8px;">Insight performa usaha</h3>
          ${!state.mitraInsights || state.mitraInsights.locked ? `
            <p style="font-size:13.5px;color:var(--text-secondary);">
              ${esc(state.mitraInsights?.message || 'Upgrade ke Usaha Naik Kelas atau Eksklusif Sultan untuk membuka insight performa usaha.')}
            </p>
          ` : (!state.mitraInsights.data?.has_data ? `
            <p style="font-size:13.5px;color:var(--text-secondary);">
              Paket insight sudah aktif! Data jam ramai dan kecamatan peminat akan terisi otomatis setelah toko mulai dikunjungi pembeli.
            </p>
          ` : `
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;font-size:13.5px;">
              <div>
                <div style="color:var(--text-muted);">Jam ramai dicari</div>
                <div class="tabular" style="font-weight:600;color:var(--navy);margin-top:3px;">${esc((state.mitraInsights.data.peak_hours || []).join(' · '))}</div>
              </div>
              <div>
                <div style="color:var(--text-muted);">Kecamatan peminat utama</div>
                <div style="font-weight:600;color:var(--navy);margin-top:3px;">${esc((state.mitraInsights.data.top_kecamatan || []).map((x) => x.kecamatan).join(', '))}</div>
              </div>
            </div>
          `)}
        </div>
        <div class="card-box" style="margin-top:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
            <div>
              <h3 style="font-size:16px;color:var(--navy);">Voucher promo toko</h3>
              <p style="font-size:13px;color:var(--text-muted);">
                ${tier === 'dasar'
                  ? 'Buat kode diskon sendiri untuk menarik pembeli checkout'
                  : tier === 'naik_kelas'
                    ? `Paket Usaha Naik Kelas: maksimal 2 voucher aktif (${(m.vouchers || []).filter((v) => v.is_active).length}/2 terpakai)`
                    : 'Paket Eksklusif Sultan: voucher toko tanpa batas'}
              </p>
            </div>
          </div>
          ${tier === 'dasar' ? `
            <p style="font-size:14px;color:var(--text-secondary);">
              Pembuatan voucher promo toko tersedia mulai dari paket Usaha Naik Kelas (maks. 2 voucher) dan Eksklusif Sultan (tanpa batas).
            </p>
          ` : `
            ${(m.vouchers || []).length > 0 ? `
              <div class="mitra-voucher-list">
                ${(m.vouchers || []).map((v) => `
                  <div class="mitra-voucher-row">
                    <div>
                      <div style="font-size:14px;font-weight:600;color:var(--navy);">${esc(v.code)} · ${esc(v.title)}</div>
                      <div style="font-size:12px;color:var(--text-muted);" class="tabular">
                        ${v.discount_type === 'percent' ? `Diskon ${v.discount_value}%` : `Potongan ${formatRp(v.discount_value)}`}
                        · Min. ${formatRp(v.min_order)} · Terpakai ${v.used_count}/${v.quota}
                      </div>
                    </div>
                    <button type="button" class="icon-circle-btn" data-del-voucher="${v.id}" aria-label="Hapus voucher">${icon('trash', 15)}</button>
                  </div>
                `).join('')}
              </div>
            ` : ''}
            <form id="form-add-voucher" class="mitra-voucher-form">
              <div class="form-group">
                <label class="form-label" for="v-code">Kode promo</label>
                <input class="form-input" id="v-code" name="code" placeholder="KOPIMEDAN10" style="text-transform:uppercase;" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="v-title">Judul promo</label>
                <input class="form-input" id="v-title" name="title" placeholder="Diskon spesial akhir pekan" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="v-type">Tipe diskon</label>
                <select class="form-select" id="v-type" name="discount_type">
                  <option value="fixed">Potongan Rp</option>
                  <option value="percent">Persen (%)</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="v-val">Nilai diskon</label>
                <input class="form-input tabular" id="v-val" name="discount_value" type="number" min="1" placeholder="5000" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="v-min">Min. belanja (Rp)</label>
                <input class="form-input tabular" id="v-min" name="min_order" type="number" min="0" value="0" />
              </div>
              <div class="form-group">
                <label class="form-label" for="v-quota">Kuota pemakaian</label>
                <input class="form-input tabular" id="v-quota" name="quota" type="number" min="1" value="50" />
              </div>
              <div style="grid-column:1 / -1;">
                <button type="submit" class="btn-primary btn-primary-sm">Tambah voucher toko</button>
              </div>
            </form>
          `}
        </div>
      ` : ''}

      ${state.mitraSubTab === 'profil' ? `
        <div class="card-box">
          <form id="form-mitra-profile">
            <div class="form-group">
              <label class="form-label">Foto sampul toko</label>
              <label class="upload-dropzone" for="mitra-photo-file">
                <div class="upload-preview-thumb" id="mitra-photo-preview">
                  ${getUmkmPhoto(m) ? `<img src="${esc(getUmkmPhoto(m))}" alt="${esc(m.name)}" />` : icon('upload', 18)}
                </div>
                <div style="flex:1;min-width:0;">
                  <div style="font-size:13px;font-weight:500;color:var(--text-primary);" id="mitra-photo-label">
                    ${m.image_url ? 'Ganti foto sampul toko' : 'Pilih foto dari perangkat'}
                  </div>
                  <div style="font-size:12px;color:var(--text-muted);">Format JPG, PNG, atau WEBP (maks 3 MB)</div>
                </div>
              </label>
              <input type="file" id="mitra-photo-file" accept="image/png,image/jpeg,image/webp" class="hidden" />
              <input type="hidden" name="image_url" id="mitra-photo-url" value="${esc(m.image_url || '')}" />
            </div>

            <div class="form-group">
              <label class="form-label" for="mp-name">Nama usaha</label>
              <input class="form-input" id="mp-name" name="name" value="${esc(m.name)}" required />
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;">
              <div class="form-group">
                <label class="form-label" for="mp-category">Kategori</label>
                <select class="form-select" id="mp-category" name="category">
                  ${CATEGORIES.filter((c) => c.id !== 'Semua').map((c) => `<option value="${esc(c.id)}" ${m.category === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="mp-district">Kecamatan</label>
                <select class="form-select" id="mp-district" name="district">
                  ${DISTRICTS.filter((d) => d !== 'Semua Lokasi').map((d) => `<option value="${esc(d)}" ${m.district === d ? 'selected' : ''}>${esc(d)}</option>`).join('')}
                </select>
              </div>
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;">
              <div class="form-group">
                <label class="form-label" for="mp-whatsapp">WhatsApp kasir</label>
                <input class="form-input tabular" id="mp-whatsapp" name="whatsapp" value="${esc(m.whatsapp || '')}" placeholder="0812..." required />
              </div>
              <div class="form-group">
                <label class="form-label" for="mp-phone">Nomor telepon</label>
                <input class="form-input tabular" id="mp-phone" name="phone" value="${esc(m.phone || m.whatsapp || '')}" placeholder="0812..." />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="mp-address">Alamat lengkap</label>
              <input class="form-input" id="mp-address" name="address" value="${esc(m.address || '')}" required />
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;">
              <div class="form-group">
                <label class="form-label" for="mp-landmark">Patokan lokasi</label>
                <input class="form-input" id="mp-landmark" name="landmark" value="${esc(m.landmark || '')}" placeholder="Contoh: Seberang Masjid Raya" />
              </div>
              <div class="form-group">
                <label class="form-label" for="mp-price">Kisaran harga</label>
                <input class="form-input" id="mp-price" name="price_range" value="${esc(m.price_range || '')}" placeholder="Rp15.000 – Rp45.000" />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="mp-desc">Deskripsi singkat</label>
              <textarea class="form-textarea" id="mp-desc" name="description" rows="2" required>${esc(m.description || '')}</textarea>
            </div>

            <div class="form-group">
              <label class="form-label" for="mp-story">Cerita usaha</label>
              <textarea class="form-textarea" id="mp-story" name="story" rows="3" placeholder="Ceritakan keunggulan atau sejarah usaha Anda">${esc(m.story || '')}</textarea>
            </div>

            <div style="display:flex;justify-content:flex-end;">
              <button type="submit" class="btn-primary" id="btn-save-mitra-profile">Simpan perubahan</button>
            </div>
          </form>
        </div>
      ` : ''}
      </div>
    </div>
  `;
}

// ---------- MODALS ----------
function openModal(html) {
  const bd = document.getElementById('modal-backdrop');
  const sh = document.getElementById('modal-sheet');
  sh.innerHTML = `<div class="sheet-handle" aria-hidden="true"></div>${html}`;
  bd.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.add('hidden');
}

function openAccountModal() {
  if (!state.user) return navigateTo('login');
  openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <h2 style="font-size:19px;">Akun LOKALIN</h2>
      <button type="button" class="icon-circle-btn" id="modal-close" aria-label="Tutup">${icon('x', 18)}</button>
    </div>
    <div class="card-box" style="background:var(--sand-light);">
      <div style="font-size:16px;font-weight:600;color:var(--navy);">${esc(state.user.name)}</div>
      <div style="font-size:13px;color:var(--text-secondary);">${esc(state.user.phone || state.user.email || '')}</div>
      <div style="font-size:12px;font-weight:600;color:var(--sienna);margin-top:4px;text-transform:uppercase;">Peran: ${esc(state.user.role)}</div>
    </div>
    <button type="button" class="btn-outline" id="btn-logout-user" style="width:100%;">Keluar dari akun</button>
  `);
  document.getElementById('modal-close').onclick = closeModal;
  document.getElementById('btn-logout-user').onclick = confirmLogout;
}

function openDistrictPickerModal() {
  openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <h2 style="font-size:19px;">Pilih kecamatan Medan</h2>
      <button type="button" class="icon-circle-btn" id="modal-close" aria-label="Tutup">${icon('x', 18)}</button>
    </div>
    <div style="display:flex;flex-direction:column;gap:6px;">
      ${DISTRICTS.map((d) => `
        <button type="button" class="variant-radio-row ${state.filters.district === d ? 'selected' : ''}" data-pick-district="${esc(d)}">
          <span>${d === 'Semua Lokasi' ? 'Semua kecamatan' : esc(d)}</span>
          ${state.filters.district === d ? icon('check', 18) : ''}
        </button>
      `).join('')}
    </div>
  `);
  document.getElementById('modal-close').onclick = closeModal;
  document.querySelectorAll('[data-pick-district]').forEach((btn) => {
    btn.onclick = async () => {
      state.filters.district = btn.dataset.pickDistrict;
      closeModal();
      await fetchUmkmList();
      render();
    };
  });
}

function openMenuItemModal(menuId) {
  const u = state.selectedUmkm;
  const m = (u?.menus || []).find((x) => Number(x.id) === Number(menuId));
  if (!m) return;

  const variants = Array.isArray(m.variants) && m.variants.length > 0 ? m.variants : ['Reguler'];
  let selectedVar = variants[0];
  let qty = 1;

  openModal(`
    <div style="display:flex;gap:14px;align-items:center;margin-bottom:14px;">
      ${renderPhoto(getMenuPhoto(m, u), m.name, 'mitra-menu-thumb', m.name, 18)}
      <div style="flex:1;min-width:0;">
        <h2 style="font-size:19px;line-height:1.2;">${esc(m.name)}</h2>
        <div class="tabular" style="font-size:16px;font-weight:600;color:var(--sienna);margin-top:2px;">${formatRp(m.price)}</div>
      </div>
      <button type="button" class="icon-circle-btn" id="modal-close" aria-label="Tutup">${icon('x', 18)}</button>
    </div>
    ${m.description ? `<p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:14px;">${esc(m.description)}</p>` : ''}

    <div class="form-group">
      <label class="form-label">Pilihan varian</label>
      <div id="var-radio-list">
        ${variants.map((v, i) => `
          <button type="button" class="variant-radio-row ${i === 0 ? 'selected' : ''}" data-var="${esc(v)}" style="width:100%;">
            <span>${esc(v)}</span>
            <span class="tabular" style="font-size:12.5px;color:var(--text-muted);">+Rp0</span>
          </button>
        `).join('')}
      </div>
    </div>

    <div class="form-group">
      <label class="form-label" for="item-note-input">Catatan (opsional)</label>
      <input class="form-input" id="item-note-input" placeholder="Contoh: es sedikit atau sambal pisah" />
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin:14px 0;">
      <span class="form-label">Jumlah</span>
      <div class="stepper stepper-lg">
        <button type="button" id="m-dec" aria-label="Kurangi jumlah">${icon('minus', 18)}</button>
        <span id="m-qty" class="tabular">1</span>
        <button type="button" id="m-inc" aria-label="Tambah jumlah">${icon('plus', 18)}</button>
      </div>
    </div>

    <button type="button" class="btn-primary tabular" id="m-add-btn" style="width:100%;height:48px;">
      Tambah ke keranjang · ${formatRp(m.price)}
    </button>
  `);

  document.getElementById('modal-close').onclick = closeModal;
  document.querySelectorAll('#var-radio-list .variant-radio-row').forEach((btn) => {
    btn.onclick = () => {
      selectedVar = btn.dataset.var;
      document.querySelectorAll('#var-radio-list .variant-radio-row').forEach((b) => b.classList.toggle('selected', b === btn));
    };
  });
  const syncBtn = () => {
    document.getElementById('m-qty').textContent = qty;
    document.getElementById('m-add-btn').textContent = `Tambah ke keranjang · ${formatRp(m.price * qty)}`;
  };
  document.getElementById('m-dec').onclick = () => { if (qty > 1) { qty--; syncBtn(); } };
  document.getElementById('m-inc').onclick = () => { if (qty < 99) { qty++; syncBtn(); } };
  document.getElementById('m-add-btn').onclick = async () => {
    if (!state.user || !state.token) {
      closeModal();
      showToast('Silakan masuk terlebih dahulu untuk menambahkan menu ke keranjang');
      navigateTo('login');
      return;
    }
    const note = document.getElementById('item-note-input').value.trim();
    if (state.cart.umkmId && Number(state.cart.umkmId) !== Number(u.id) && state.cart.items.length > 0) {
      if (!confirm(`Keranjang berisi menu dari ${state.cart.umkmName}. Ganti ke ${u.name}?`)) return;
      state.cart.items = [];
      state.cartVoucher = null;
    }
    state.cart.umkmId = u.id;
    state.cart.umkmName = u.name;
    state.cart.whatsapp = u.whatsapp;
    const existing = state.cart.items.find((it) => Number(it.menuId) === Number(m.id) && it.variant === selectedVar && it.note === note);
    if (existing) existing.qty += qty;
    else state.cart.items.push({ menuId: m.id, name: m.name, price: m.price, variant: selectedVar, note, qty });
    await syncCartToServer();
    const addBtn = document.getElementById('m-add-btn');
    if (addBtn) {
      addBtn.textContent = 'Ditambahkan';
      addBtn.disabled = true;
    }
    showToast(`${qty}x ${m.name} ditambahkan ke keranjang`);
    render();
    setTimeout(() => closeModal(), 450);
  };
}

function openAddMenuModal() {
  let uploadedImageUrl = '';
  openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <h2 style="font-size:18px;">Tambah menu baru</h2>
      <button type="button" class="icon-circle-btn" id="modal-close" aria-label="Tutup">${icon('x', 18)}</button>
    </div>
    <form id="form-add-menu">
      <div class="form-group">
        <label class="form-label">Foto menu (opsional)</label>
        <label class="upload-dropzone" for="add-menu-file">
          <div class="upload-preview-thumb" id="add-menu-preview">${icon('upload', 18)}</div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:13px;font-weight:500;color:var(--text-primary);" id="add-menu-file-label">Pilih foto dari perangkat</div>
            <div style="font-size:12px;color:var(--text-muted);">Format JPG, PNG, atau WEBP (maks 3 MB)</div>
          </div>
        </label>
        <input type="file" id="add-menu-file" accept="image/png,image/jpeg,image/webp" class="hidden" />
      </div>
      <div class="form-group"><label class="form-label">Nama menu</label><input class="form-input" name="name" required /></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div class="form-group"><label class="form-label">Harga (Rp)</label><input class="form-input tabular" type="number" name="price" min="0" required /></div>
        <div class="form-group"><label class="form-label">Kategori</label><input class="form-input" name="category" value="Menu" /></div>
      </div>
      <div class="form-group"><label class="form-label">Varian (pisahkan koma)</label><input class="form-input" name="variants" placeholder="Dingin, Panas" /></div>
      <div class="form-group"><label class="form-label">Deskripsi</label><textarea class="form-textarea" name="description"></textarea></div>
      <button type="submit" class="btn-primary" id="btn-save-add-menu" style="width:100%;">Simpan menu</button>
    </form>
  `);
  document.getElementById('modal-close').onclick = closeModal;
  document.getElementById('add-menu-file').onchange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const lbl = document.getElementById('add-menu-file-label');
    const prev = document.getElementById('add-menu-preview');
    lbl.textContent = 'Mengunggah foto...';
    try {
      uploadedImageUrl = await uploadMenuImageFile(file);
      prev.innerHTML = `<img src="${esc(uploadedImageUrl)}" alt="Pratinjau menu" />`;
      lbl.textContent = file.name;
    } catch (err) {
      lbl.textContent = 'Pilih foto dari perangkat';
      showToast(err.message);
    }
  };
  document.getElementById('form-add-menu').onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    try {
      await api(`/api/umkm/${state.mitraUmkmId}/menus`, {
        method: 'POST',
        body: JSON.stringify({
          name: fd.get('name'),
          price: Number(fd.get('price')),
          category: fd.get('category'),
          image_url: uploadedImageUrl,
          variants: String(fd.get('variants') || '').split(',').map((s) => s.trim()).filter(Boolean),
          description: fd.get('description')
        })
      });
      await loadMerchantStoresAndData();
      closeModal();
      showToast('Menu baru berhasil disimpan');
      render();
    } catch (err) {
      showToast(err.message);
    }
  };
}

function openEditMenuModal(menuId) {
  const item = (state.mitraDetail?.menus || []).find((x) => Number(x.id) === Number(menuId));
  if (!item) return;
  let uploadedImageUrl = item.image_url || '';
  const currentImg = getMenuPhoto(item, state.mitraDetail);

  openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <h2 style="font-size:18px;">Ubah menu</h2>
      <button type="button" class="icon-circle-btn" id="modal-close" aria-label="Tutup">${icon('x', 18)}</button>
    </div>
    <form id="form-edit-menu">
      <div class="form-group">
        <label class="form-label">Foto menu</label>
        <label class="upload-dropzone" for="edit-menu-file">
          <div class="upload-preview-thumb" id="edit-menu-preview">
            ${currentImg ? `<img src="${esc(currentImg)}" alt="${esc(item.name)}" />` : icon('upload', 18)}
          </div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:13px;font-weight:500;color:var(--text-primary);" id="edit-menu-file-label">Ganti foto menu</div>
            <div style="font-size:12px;color:var(--text-muted);">Format JPG, PNG, atau WEBP (maks 3 MB)</div>
          </div>
        </label>
        <input type="file" id="edit-menu-file" accept="image/png,image/jpeg,image/webp" class="hidden" />
      </div>
      <div class="form-group"><label class="form-label">Nama menu</label><input class="form-input" name="name" value="${esc(item.name)}" required /></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div class="form-group"><label class="form-label">Harga (Rp)</label><input class="form-input tabular" type="number" name="price" min="0" value="${Number(item.price)}" required /></div>
        <div class="form-group"><label class="form-label">Kategori</label><input class="form-input" name="category" value="${esc(item.category || 'Menu')}" /></div>
      </div>
      <div class="form-group"><label class="form-label">Varian (pisahkan koma)</label><input class="form-input" name="variants" value="${esc((item.variants || []).join(', '))}" /></div>
      <div class="form-group"><label class="form-label">Deskripsi</label><textarea class="form-textarea" name="description">${esc(item.description || '')}</textarea></div>
      <button type="submit" class="btn-primary" style="width:100%;">Simpan perubahan</button>
    </form>
  `);
  document.getElementById('modal-close').onclick = closeModal;
  document.getElementById('edit-menu-file').onchange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const lbl = document.getElementById('edit-menu-file-label');
    const prev = document.getElementById('edit-menu-preview');
    lbl.textContent = 'Mengunggah foto...';
    try {
      uploadedImageUrl = await uploadMenuImageFile(file);
      prev.innerHTML = `<img src="${esc(uploadedImageUrl)}" alt="Pratinjau menu" />`;
      lbl.textContent = file.name;
    } catch (err) {
      lbl.textContent = 'Ganti foto menu';
      showToast(err.message);
    }
  };
  document.getElementById('form-edit-menu').onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    try {
      await api(`/api/menus/${menuId}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: fd.get('name'),
          price: Number(fd.get('price')),
          category: fd.get('category'),
          image_url: uploadedImageUrl,
          variants: String(fd.get('variants') || '').split(',').map((s) => s.trim()).filter(Boolean),
          description: fd.get('description')
        })
      });
      await loadMerchantStoresAndData();
      closeModal();
      showToast('Perubahan menu disimpan');
      render();
    } catch (err) {
      showToast(err.message);
    }
  };
}

function openPromoCheckoutModal(pkg) {
  let payMethod = 'QRIS';
  let invoice = null;

  const renderStep = () => {
    if (!invoice) {
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h2 style="font-size:19px;">Checkout Paket Promosi</h2>
          <button type="button" class="icon-circle-btn" id="modal-close" aria-label="Tutup">${icon('x', 18)}</button>
        </div>
        <div class="card-box" style="background:var(--sand-light);">
          <div style="font-weight:600;color:var(--navy);">${esc(pkg.name)}</div>
          <div class="tabular" style="font-size:22px;font-weight:800;color:var(--sienna);margin-top:2px;">${formatRp(pkg.price)}</div>
          <div style="font-size:12.5px;color:var(--text-secondary);">Berlaku ${pkg.duration_days || 30} hari untuk ${esc(state.mitraDetail?.name || '')}</div>
        </div>
        <div class="form-group">
          <label class="form-label">Metode Pembayaran</label>
          ${['QRIS', 'BCA Virtual Account', 'Mandiri Virtual Account'].map((m) => `
            <button type="button" class="variant-radio-row ${payMethod === m ? 'selected' : ''}" data-pay-method="${m}" style="width:100%;">
              <span>${m}</span>
              ${payMethod === m ? icon('check', 16) : ''}
            </button>
          `).join('')}
        </div>
        <button type="button" class="btn-primary" id="btn-create-invoice" style="width:100%;">Buat Tagihan Pembayaran</button>
      `);
      document.getElementById('modal-close').onclick = closeModal;
      document.querySelectorAll('[data-pay-method]').forEach((b) => {
        b.onclick = () => { payMethod = b.dataset.payMethod; renderStep(); };
      });
      document.getElementById('btn-create-invoice').onclick = async () => {
        try {
          const res = await api('/api/promo/checkout', {
            method: 'POST',
            body: JSON.stringify({ umkm_id: state.mitraUmkmId, package_code: pkg.code, method: payMethod })
          });
          invoice = res.data;
          renderStep();
        } catch (err) {
          showToast(err.message);
        }
      };
      return;
    }

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h2 style="font-size:19px;">Selesaikan Pembayaran</h2>
        <button type="button" class="icon-circle-btn" id="modal-close" aria-label="Tutup">${icon('x', 18)}</button>
      </div>
      <div class="card-box" style="background:var(--sand-light);">
        <div style="font-size:12px;color:var(--text-muted);">No. Referensi</div>
        <div class="tabular" style="font-weight:600;color:var(--navy);margin-bottom:8px;">${esc(invoice.gateway_ref)}</div>
        <div style="font-size:12px;color:var(--text-muted);">Total Tagihan (${esc(invoice.method)})</div>
        <div class="tabular" style="font-size:24px;font-weight:800;color:var(--sienna);">${formatRp(invoice.amount)}</div>
      </div>
      <p style="font-size:13px;color:var(--text-secondary);margin-bottom:16px;">
        Status: <strong>Menunggu Pembayaran</strong>. Selesaikan pembayaran melalui metode pilihan Anda, lalu klik konfirmasi di bawah untuk mengaktifkan paket.
      </p>
      <button type="button" class="btn-primary" id="btn-confirm-webhook" style="width:100%;">Konfirmasi Pembayaran Lunas</button>
    `);
    document.getElementById('modal-close').onclick = closeModal;
    document.getElementById('btn-confirm-webhook').onclick = async () => {
      try {
        await api('/api/promo/webhook', {
          method: 'POST',
          body: JSON.stringify({ gateway_ref: invoice.gateway_ref, status: 'paid' })
        });
        await loadMerchantStoresAndData();
        await fetchUmkmList();
        closeModal();
        showToast(`Pembayaran lunas. Paket ${pkg.name} aktif.`);
        render();
      } catch (err) {
        showToast(err.message);
      }
    };
  };
  renderStep();
}

// ---------- SCROLL REVEAL & STATS COUNT-UP OBSERVER ----------
let revealObserver = null;
let statsCounted = false;
function animateStatsCountUp() {
  if (statsCounted) return;
  statsCounted = true;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const nums = document.querySelectorAll('[data-count-to]');
  nums.forEach((el) => {
    const target = parseInt(el.dataset.countTo, 10);
    if (!Number.isFinite(target) || target <= 0) return;
    const suffix = el.dataset.countSuffix || '';
    const start = performance.now();
    const duration = 700;
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

function initScrollReveal() {
  if (revealObserver) revealObserver.disconnect();
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    animateStatsCountUp();
    return;
  }
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        if (entry.target.classList.contains('landing-stats-ribbon')) {
          animateStatsCountUp();
        }
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  els.forEach((el) => revealObserver.observe(el));
}

// ---------- RENDER & EVENT BINDINGS ----------
let lastRenderedTab = null;
function render() {
  const root = document.getElementById('view-container');
  const isRefresh = state.tab === lastRenderedTab;
  root.classList.toggle('is-refresh', isRefresh);

  if (state.tab === 'landing') root.innerHTML = renderLanding();
  else if (state.tab === 'login') root.innerHTML = renderLoginPage();
  else if (state.tab === 'register-buyer') root.innerHTML = renderRegisterBuyerPage();
  else if (state.tab === 'register-merchant') root.innerHTML = renderRegisterMerchantPage();
  else if (state.tab === 'beranda') root.innerHTML = renderBeranda();
  else if (state.tab === 'jelajah') root.innerHTML = renderJelajah();
  else if (state.tab === 'keranjang') root.innerHTML = renderKeranjang();
  else if (state.tab === 'favorit') root.innerHTML = renderFavorit();
  else if (state.tab === 'riwayat') root.innerHTML = renderRiwayat();
  else if (state.tab === 'kurasi') root.innerHTML = renderKurasi();
  else if (state.tab === 'kurasi-detail') root.innerHTML = renderKurasiDetail();
  else if (state.tab === 'detail') root.innerHTML = renderDetailUmkm();
  else if (state.tab === 'mitra') root.innerHTML = renderMitra();

  lastRenderedTab = state.tab;
  bindViewEvents();
  updateCartUI();
  initScrollReveal();
  if (!isRefresh && state.tab === 'mitra' && state.mitraSubTab === 'dashboard') {
    animateDashboardKpis();
  }
}

let kpiAnimatedOnce = false;
function animateDashboardKpis() {
  if (kpiAnimatedOnce) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = document.querySelectorAll('[data-kpi-count]');
  if (!els.length) return;
  kpiAnimatedOnce = true;
  els.forEach((el) => {
    const target = Number(el.dataset.kpiCount || 0);
    if (!Number.isFinite(target) || target <= 0) return;
    const start = performance.now();
    const duration = 600;
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('id-ID');
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

function bindViewEvents() {
  document.querySelectorAll('#view-container [data-nav-route]').forEach((el) => {
    el.onclick = (e) => {
      e.preventDefault();
      navigateTo(el.dataset.navRoute);
    };
  });

  document.querySelectorAll('.faq-item').forEach((det) => {
    det.ontoggle = () => {
      const sum = det.querySelector('summary');
      if (sum) sum.setAttribute('aria-expanded', det.open ? 'true' : 'false');
    };
  });

  document.querySelectorAll('[data-landing-cat]').forEach((btn) => {
    btn.onclick = async () => {
      state.filters.category = btn.dataset.landingCat;
      await fetchUmkmList();
      navigateTo('beranda');
    };
  });

  // Auth controls
  document.querySelectorAll('[data-login-role]').forEach((btn) => {
    btn.onclick = () => { state.loginRole = btn.dataset.loginRole; state.authStep = 'form'; state.authError = ''; render(); };
  });

  document.querySelectorAll('[data-login-mode]').forEach((btn) => {
    btn.onclick = () => { state.loginMode = btn.dataset.loginMode; state.authStep = 'form'; state.authError = ''; hideOtpSimBanner(); render(); };
  });

  document.querySelectorAll('[data-auth-method]').forEach((btn) => {
    btn.onclick = () => { state.authMethod = btn.dataset.authMethod; state.authError = ''; render(); };
  });

  const backAuthForm = document.getElementById('btn-auth-back-form');
  if (backAuthForm) backAuthForm.onclick = () => { state.authStep = 'form'; state.authError = ''; hideOtpSimBanner(); render(); };

  const resendOtpBtn = document.getElementById('btn-resend-otp');
  if (resendOtpBtn) {
    resendOtpBtn.onclick = async () => {
      state.authError = '';
      const purpose = state.tab === 'login' ? 'login' : 'register';
      const role = state.tab === 'login' ? state.loginRole : (state.tab === 'register-merchant' ? 'mitra' : 'buyer');
      try {
        const res = await api('/api/auth/request-otp', {
          method: 'POST',
          body: JSON.stringify({ method: state.authMethod, identifier: state.authIdentifier, purpose, role })
        });
        if (res.data?.dev_otp) showOtpSimBanner(state.authMethod, res.data.identifier, res.data.dev_otp);
        showToast('Kode OTP baru telah dikirim');
      } catch (err) {
        state.authError = err.message;
        render();
      }
    };
  }

  // Login with Password (DB-backed scrypt check)
  const pageLoginPwForm = document.getElementById('form-page-login-password');
  if (pageLoginPwForm) {
    pageLoginPwForm.onsubmit = async (e) => {
      e.preventDefault();
      state.authError = '';
      const idVal = document.getElementById('login-pw-id').value.trim();
      const pwVal = document.getElementById('login-pw-pass').value;
      const method = idVal.includes('@') ? 'email' : 'wa';
      state.authIdentifier = idVal;
      try {
        const res = await api('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({
            method,
            identifier: idVal,
            password: pwVal,
            role: state.loginRole,
            client_id: state.clientId
          })
        });
        saveSession(res.data.token, res.data.user);
        showToast(`Selamat datang, ${res.data.user.name}.`);
        navigateTo(state.loginRole === 'mitra' ? 'mitra' : 'beranda');
      } catch (err) {
        state.authError = err.message;
        render();
      }
    };
  }

  // Login OTP step 1
  const pageLoginForm = document.getElementById('form-page-login');
  if (pageLoginForm) {
    pageLoginForm.onsubmit = async (e) => {
      e.preventDefault();
      state.authError = '';
      const idVal = document.getElementById('login-id').value.trim();
      state.authIdentifier = idVal;
      try {
        const res = await api('/api/auth/request-otp', {
          method: 'POST',
          body: JSON.stringify({ method: state.authMethod, identifier: idVal, purpose: 'login', role: state.loginRole })
        });
        state.authStep = 'otp';
        if (res.data?.dev_otp) showOtpSimBanner(state.authMethod, res.data.identifier, res.data.dev_otp);
        render();
      } catch (err) {
        state.authError = err.message;
        render();
      }
    };
  }

  // Login OTP step 2
  const pageOtpForm = document.getElementById('form-page-otp');
  if (pageOtpForm) {
    pageOtpForm.onsubmit = async (e) => {
      e.preventDefault();
      state.authError = '';
      const code = document.getElementById('login-otp').value.trim();
      try {
        const res = await api('/api/auth/verify-otp', {
          method: 'POST',
          body: JSON.stringify({
            method: state.authMethod,
            identifier: state.authIdentifier,
            code,
            purpose: 'login',
            role: state.loginRole,
            client_id: state.clientId
          })
        });
        saveSession(res.data.token, res.data.user);
        hideOtpSimBanner();
        state.authStep = 'form';
        showToast(`Selamat datang, ${res.data.user.name}.`);
        navigateTo(state.loginRole === 'mitra' ? 'mitra' : 'beranda');
      } catch (err) {
        state.authError = err.message;
        render();
      }
    };
  }

  // Register buyer step 1 & 2
  const regBuyerForm = document.getElementById('form-register-buyer');
  if (regBuyerForm) {
    regBuyerForm.onsubmit = async (e) => {
      e.preventDefault();
      state.authError = '';
      state.authName = document.getElementById('rb-name').value.trim();
      state.authIdentifier = document.getElementById('rb-phone').value.trim();
      state.authPassword = document.getElementById('rb-password').value;
      state.authMethod = 'wa';
      try {
        const res = await api('/api/auth/request-otp', {
          method: 'POST',
          body: JSON.stringify({ method: 'wa', identifier: state.authIdentifier, purpose: 'register', role: 'buyer' })
        });
        state.authStep = 'otp';
        if (res.data?.dev_otp) showOtpSimBanner('wa', res.data.identifier, res.data.dev_otp);
        render();
      } catch (err) {
        state.authError = err.message;
        render();
      }
    };
  }

  const regBuyerOtpForm = document.getElementById('form-register-buyer-otp');
  if (regBuyerOtpForm) {
    regBuyerOtpForm.onsubmit = async (e) => {
      e.preventDefault();
      state.authError = '';
      const code = document.getElementById('rb-otp').value.trim();
      try {
        const res = await api('/api/auth/verify-otp', {
          method: 'POST',
          body: JSON.stringify({
            name: state.authName,
            method: 'wa',
            identifier: state.authIdentifier,
            password: state.authPassword,
            code,
            purpose: 'register',
            role: 'buyer',
            client_id: state.clientId
          })
        });
        saveSession(res.data.token, res.data.user);
        hideOtpSimBanner();
        state.authStep = 'form';
        state.authPassword = '';
        showToast('Akun pembeli berhasil didaftarkan.');
        navigateTo('beranda');
      } catch (err) {
        state.authError = err.message;
        render();
      }
    };
  }

  // Register Merchant Step 1 (Auth + OTP)
  const rmAuthStart = document.getElementById('form-rm-auth-start');
  if (rmAuthStart) {
    rmAuthStart.onsubmit = async (e) => {
      e.preventDefault();
      state.authError = '';
      state.authName = document.getElementById('rm-auth-name').value.trim();
      state.authIdentifier = document.getElementById('rm-auth-phone').value.trim();
      state.authPassword = document.getElementById('rm-auth-password').value;
      state.authMethod = 'wa';
      try {
        const res = await api('/api/auth/request-otp', {
          method: 'POST',
          body: JSON.stringify({ method: 'wa', identifier: state.authIdentifier, purpose: 'register', role: 'mitra' })
        });
        state.authStep = 'otp';
        if (res.data?.dev_otp) showOtpSimBanner('wa', res.data.identifier, res.data.dev_otp);
        render();
      } catch (err) {
        state.authError = err.message;
        render();
      }
    };
  }

  const rmAuthOtp = document.getElementById('form-rm-auth-otp');
  if (rmAuthOtp) {
    rmAuthOtp.onsubmit = async (e) => {
      e.preventDefault();
      state.authError = '';
      const code = document.getElementById('rm-otp').value.trim();
      try {
        const res = await api('/api/auth/verify-otp', {
          method: 'POST',
          body: JSON.stringify({
            name: state.authName,
            method: 'wa',
            identifier: state.authIdentifier,
            password: state.authPassword,
            code,
            purpose: 'register',
            role: 'mitra',
            client_id: state.clientId
          })
        });
        saveSession(res.data.token, res.data.user);
        hideOtpSimBanner();
        state.authStep = 'form';
        state.authPassword = '';
        showToast('Akun terverifikasi. Lengkapi data usaha Anda.');
        render();
      } catch (err) {
        state.authError = err.message;
        render();
      }
    };
  }

  // Register Merchant Step 2 (Create Store)
  const regMerchForm = document.getElementById('form-page-register-merchant');
  if (regMerchForm) {
    regMerchForm.onsubmit = async (e) => {
      e.preventDefault();
      state.authError = '';
      const fd = new FormData(regMerchForm);
      try {
        const res = await api('/api/umkm', {
          method: 'POST',
          body: JSON.stringify({
            name: fd.get('name'),
            category: fd.get('category'),
            district: fd.get('district'),
            address: fd.get('address'),
            landmark: fd.get('landmark'),
            whatsapp: fd.get('whatsapp'),
            description: fd.get('description')
          })
        });
        if (state.user) {
          saveSession(state.token, { ...state.user, role: 'mitra' });
        }
        state.mitraUmkmId = res.data.id;
        await Promise.all([fetchUmkmList(), fetchPlatformStats()]);
        showToast('Usaha UMKM Anda berhasil didaftarkan.');
        navigateTo('mitra/dashboard');
      } catch (err) {
        state.authError = err.message;
        render();
      }
    };
  }

  // Search & filters
  const searchEl = document.getElementById('search-input');
  if (searchEl) {
    searchEl.oninput = (e) => {
      state.filters.q = e.target.value;
      clearTimeout(bindViewEvents._st);
      bindViewEvents._st = setTimeout(async () => {
        await fetchUmkmList();
        render();
        const again = document.getElementById('search-input');
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      }, 220);
    };
  }

  const distBtn = document.getElementById('btn-open-district-picker');
  if (distBtn) distBtn.onclick = openDistrictPickerModal;

  document.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.onclick = async () => {
      state.filters.category = btn.dataset.cat;
      await fetchUmkmList();
      render();
    };
  });

  document.querySelectorAll('[data-need]').forEach((btn) => {
    btn.onclick = () => {
      const next = btn.dataset.need;
      state.filters.needTag = state.filters.needTag === next ? 'Semua' : next;
      render();
    };
  });

  document.querySelectorAll('[data-clear-filter]').forEach((btn) => {
    btn.onclick = async () => {
      const k = btn.dataset.clearFilter;
      let refetch = false;
      if (k === 'q') { state.filters.q = ''; refetch = true; }
      else if (k === 'category') { state.filters.category = 'Semua'; refetch = true; }
      else if (k === 'district') { state.filters.district = 'Semua Lokasi'; refetch = true; }
      else if (k === 'needTag') state.filters.needTag = 'Semua';
      else if (k === 'promoOnly') state.filters.promoOnly = false;
      else if (k === 'openOnly') state.filters.openOnly = false;
      else if (k === 'nearbyOnly') state.filters.nearbyOnly = false;
      if (refetch) await fetchUmkmList();
      render();
    };
  });

  const resetHandler = async () => {
    state.filters = { q: '', category: 'Semua', district: 'Semua Lokasi', needTag: 'Semua', openOnly: false, nearbyOnly: false, promoOnly: false, sort: 'featured' };
    await fetchUmkmList();
    render();
  };
  const r1 = document.getElementById('btn-reset-filters');
  if (r1) r1.onclick = resetHandler;
  const r2 = document.getElementById('btn-reset-filters-empty');
  if (r2) r2.onclick = resetHandler;

  const openOnlyBtn = document.getElementById('btn-open-only');
  if (openOnlyBtn) openOnlyBtn.onclick = () => { state.filters.openOnly = !state.filters.openOnly; render(); };

  const nearbyBtn = document.getElementById('btn-nearby-only');
  if (nearbyBtn) nearbyBtn.onclick = () => { state.filters.nearbyOnly = !state.filters.nearbyOnly; render(); };

  const jelajahSort = document.getElementById('jelajah-sort');
  if (jelajahSort) {
    jelajahSort.onchange = () => {
      state.filters.sort = jelajahSort.value;
      state.filters.nearbyOnly = jelajahSort.value === 'nearby';
      render();
    };
  }

  const promoOnlyBtn = document.getElementById('btn-promo-only');
  if (promoOnlyBtn) promoOnlyBtn.onclick = () => { state.filters.promoOnly = !state.filters.promoOnly; render(); };

  const seeAllPromoBtn = document.getElementById('btn-see-all-promo');
  if (seeAllPromoBtn) seeAllPromoBtn.onclick = () => { state.filters.promoOnly = true; navigateTo('jelajah'); };

  document.querySelectorAll('[data-jmode]').forEach((btn) => {
    btn.onclick = () => { state.jelajahMode = btn.dataset.jmode; render(); };
  });

  document.querySelectorAll('[data-radar-pin]').forEach((btn) => {
    btn.onclick = () => { state.radarSelectedId = Number(btn.dataset.radarPin); render(); };
  });

  document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
    btn.onclick = () => navigateTo(btn.dataset.jumpTab);
  });

  document.querySelectorAll('[data-open-kurasi]').forEach((btn) => {
    btn.onclick = () => openKurasiDetail(btn.dataset.openKurasi);
  });

  document.querySelectorAll('[data-fav-id]').forEach((btn) => {
    btn.onclick = (e) => toggleFavorite(Number(btn.dataset.favId), e);
  });

  document.querySelectorAll('[data-open-umkm]').forEach((el) => {
    el.onclick = () => openUmkmDetail(Number(el.dataset.openUmkm));
  });

  const backBtn = document.getElementById('btn-back-beranda');
  if (backBtn) backBtn.onclick = () => navigateTo(state.lastBuyerTab || 'beranda');

  document.querySelectorAll('[data-dtab]').forEach((b) => {
    b.onclick = () => { state.detailTab = b.dataset.dtab; render(); };
  });

  document.querySelectorAll('[data-stop-prop]').forEach((el) => {
    el.onclick = (e) => e.stopPropagation();
  });

  document.querySelectorAll('[data-open-menu]').forEach((b) => {
    b.onclick = (e) => { e.stopPropagation(); openMenuItemModal(Number(b.dataset.openMenu)); };
  });

  document.querySelectorAll('[data-quick-dec]').forEach((b) => {
    b.onclick = async (e) => {
      e.stopPropagation();
      const menuId = Number(b.dataset.quickDec);
      const idx = state.cart.items.findIndex((it) => Number(it.menuId) === menuId);
      if (idx >= 0) {
        if (state.cart.items[idx].qty > 1) state.cart.items[idx].qty--;
        else state.cart.items.splice(idx, 1);
        if (!state.cart.items.length) state.cart = { umkmId: null, umkmName: '', whatsapp: '', items: [] };
        await syncCartToServer();
        render();
      }
    };
  });

  // Review submit
  const revForm = document.getElementById('form-add-review');
  if (revForm && state.selectedUmkm) {
    revForm.onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(revForm);
      try {
        await api(`/api/umkm/${state.selectedUmkm.id}/reviews`, {
          method: 'POST',
          body: JSON.stringify({
            author_name: String(state.user?.name || '').trim() || 'Warga Medan',
            rating: Number(fd.get('rating')),
            comment: String(fd.get('comment') || '').trim()
          })
        });
        showToast('Ulasan terkirim');
        await openUmkmDetail(state.selectedUmkm.id, 'ulasan');
        await fetchUmkmList();
      } catch (err) {
        showToast(err.message);
      }
    };
  }

  // Cart bindings
  document.querySelectorAll('[data-cdec]').forEach((b) => {
    b.onclick = async () => {
      const i = Number(b.dataset.cdec);
      if (state.cart.items[i].qty > 1) state.cart.items[i].qty--;
      else state.cart.items.splice(i, 1);
      if (!state.cart.items.length) {
        state.cart = { umkmId: null, umkmName: '', whatsapp: '', items: [] };
        state.cartVoucher = null;
      }
      await syncCartToServer();
      render();
    };
  });
  document.querySelectorAll('[data-cinc]').forEach((b) => {
    b.onclick = async () => {
      state.cart.items[Number(b.dataset.cinc)].qty++;
      await syncCartToServer();
      render();
    };
  });
  document.querySelectorAll('[data-crem]').forEach((b) => {
    b.onclick = async () => {
      state.cart.items.splice(Number(b.dataset.crem), 1);
      if (!state.cart.items.length) {
        state.cart = { umkmId: null, umkmName: '', whatsapp: '', items: [] };
        state.cartVoucher = null;
      }
      await syncCartToServer();
      render();
    };
  });
  const clearCartBtn = document.getElementById('btn-clear-cart');
  if (clearCartBtn) {
    clearCartBtn.onclick = async () => {
      state.cart = { umkmId: null, umkmName: '', whatsapp: '', items: [] };
      state.cartVoucher = null;
      await syncCartToServer();
      render();
    };
  }
  document.querySelectorAll('[data-deliv]').forEach((b) => {
    b.onclick = () => { state.cartDelivery = b.dataset.deliv; render(); };
  });
  document.querySelectorAll('[data-ptime]').forEach((b) => {
    b.onclick = () => { state.cartPickupTime = b.dataset.ptime; render(); };
  });
  const cName = document.getElementById('cart-buyer-name');
  if (cName) cName.oninput = (e) => { state.cartBuyerName = e.target.value; };
  const cNotes = document.getElementById('cart-notes');
  if (cNotes) cNotes.oninput = (e) => { state.cartNotes = e.target.value; };
  const cCustom = document.getElementById('cart-pickup-custom');
  if (cCustom) cCustom.oninput = (e) => { state.cartPickupCustom = e.target.value; };
  const cVouch = document.getElementById('cart-voucher-input');
  if (cVouch) cVouch.oninput = (e) => { state.cartVoucherInput = e.target.value.toUpperCase(); };

  // REAL Backend Voucher Validation
  const applyVBtn = document.getElementById('btn-apply-voucher');
  if (applyVBtn) {
    applyVBtn.onclick = async () => {
      const code = (state.cartVoucherInput || '').trim().toUpperCase();
      const { subtotal } = getCartTotals();
      if (!code) {
        state.cartVoucher = null;
        state.cartVoucherMsg = 'Masukkan kode voucher terlebih dahulu';
        state.cartVoucherErr = true;
        render();
        return;
      }
      try {
        const res = await api('/api/vouchers/validate', {
          method: 'POST',
          body: JSON.stringify({ code, umkm_id: state.cart.umkmId, subtotal })
        });
        state.cartVoucher = res.data;
        state.cartVoucherMsg = '';
        state.cartVoucherErr = false;
        showToast(`Voucher ${res.data.code} diterapkan.`);
        render();
      } catch (err) {
        state.cartVoucher = null;
        state.cartVoucherMsg = err.message;
        state.cartVoucherErr = true;
        render();
      }
    };
  }

  const goCheckoutBtn = document.getElementById('btn-go-checkout');
  if (goCheckoutBtn) goCheckoutBtn.onclick = () => { state.cartStep = 'checkout'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const backToCartBtn = document.getElementById('btn-back-to-cart');
  if (backToCartBtn) backToCartBtn.onclick = () => { state.cartStep = 'cart'; render(); };

  // REAL Backend Order Creation
  const checkoutWaBtn = document.getElementById('btn-checkout-wa');
  if (checkoutWaBtn) {
    checkoutWaBtn.onclick = async () => {
      const effectiveTime = state.cartPickupTime === 'Jam lain' ? (state.cartPickupCustom || 'Sesuai kesepakatan') : state.cartPickupTime;
      try {
        const res = await api('/api/orders', {
          method: 'POST',
          body: JSON.stringify({
            umkm_id: state.cart.umkmId,
            client_id: getActiveScopeId(),
            buyer_name: state.cartBuyerName || state.user?.name || 'Pembeli LOKALIN',
            delivery_method: state.cartDelivery,
            pickup_time: effectiveTime,
            voucher_code: state.cartVoucher?.code || null,
            notes: state.cartNotes,
            items: state.cart.items
          })
        });
        state.cart = { umkmId: null, umkmName: '', whatsapp: '', items: [] };
        state.cartVoucher = null;
        state.cartStep = 'cart';
        await syncCartToServer();
        await fetchOrderHistory();
        window.open(res.data.wa_url, '_blank', 'noopener');
        showToast('Pesanan siap dikirim ke WhatsApp & tersimpan di riwayat.');
        navigateTo('riwayat');
      } catch (err) {
        showToast(err.message);
      }
    };
  }

  // REAL Backend Reorder
  document.querySelectorAll('[data-reorder-id]').forEach((btn) => {
    btn.onclick = async () => {
      try {
        const res = await api(`/api/orders/${btn.dataset.reorderId}/reorder`, { method: 'POST' });
        const d = res.data;
        state.cart = {
          umkmId: d.umkm_id,
          umkmName: d.umkm_name,
          whatsapp: d.whatsapp,
          items: d.items || []
        };
        state.cartStep = 'cart';
        await syncCartToServer();
        showToast(`Keranjang diisi ulang dari ${d.umkm_name}`);
        navigateTo('keranjang');
      } catch (err) {
        showToast(err.message);
      }
    };
  });

  // Mitra bindings
  const storeSel = document.getElementById('mitra-store-select');
  if (storeSel) {
    storeSel.onchange = async (e) => {
      state.mitraUmkmId = Number(e.target.value);
      await loadMerchantStoresAndData();
      render();
    };
  }

  const verifyBtn = document.getElementById('btn-submit-verification');
  if (verifyBtn) {
    verifyBtn.onclick = async () => {
      try {
        const res = await api(`/api/umkm/${state.mitraUmkmId}/verification`, {
          method: 'POST',
          body: JSON.stringify({ file_name: 'foto-depan-toko.jpg', note: 'Pengajuan verifikasi merchant' })
        });
        await loadMerchantStoresAndData();
        showToast(res.is_verified ? 'Toko Anda telah terverifikasi.' : 'Pengajuan verifikasi terkirim (menunggu peninjauan).');
        render();
      } catch (err) {
        showToast(err.message);
      }
    };
  }

  const jumpKatalogBtn = document.getElementById('btn-jump-katalog');
  if (jumpKatalogBtn) jumpKatalogBtn.onclick = () => navigateTo('mitra/katalog');

  document.querySelectorAll('[data-mitra-tab]').forEach((btn) => {
    btn.onclick = () => {
      state.mitraSubTab = btn.dataset.mitraTab;
      navigateTo(`mitra/${state.mitraSubTab}`);
    };
  });

  const addBranchLockedBtn = document.getElementById('btn-add-branch-locked');
  if (addBranchLockedBtn) {
    addBranchLockedBtn.onclick = () => {
      const q = getMerchantBranchQuota();
      showToast(
        q.tier === 'dasar'
          ? 'Paket Dasar hanya mendukung 1 toko. Upgrade paket untuk menambah cabang'
          : q.tier === 'naik_kelas'
            ? 'Batas 3 toko (2 cabang) tercapai. Upgrade ke Sultan untuk hingga 5 toko'
            : 'Batas maksimal 5 toko termasuk cabang sudah tercapai'
      );
      if (q.tier !== 'sultan') navigateTo('mitra/promosi');
    };
  }

  const sidebarLogoutBtn = document.getElementById('btn-sidebar-logout');
  if (sidebarLogoutBtn) sidebarLogoutBtn.onclick = confirmLogout;

  const addMenuBtn = document.getElementById('btn-add-menu');
  if (addMenuBtn) addMenuBtn.onclick = openAddMenuModal;
  const addMenuEmpty = document.getElementById('btn-add-menu-empty');
  if (addMenuEmpty) addMenuEmpty.onclick = openAddMenuModal;

  document.querySelectorAll('[data-toggle-menu]').forEach((b) => {
    b.onclick = async () => {
      try {
        const nextActive = b.dataset.active !== '1';
        await api(`/api/menus/${b.dataset.toggleMenu}`, { method: 'PATCH', body: JSON.stringify({ is_active: nextActive }) });
        await loadMerchantStoresAndData();
        showToast(nextActive ? 'Menu diaktifkan' : 'Menu ditandai stok habis');
        render();
      } catch (err) { showToast(err.message); }
    };
  });

  document.querySelectorAll('[data-edit-menu]').forEach((b) => {
    b.onclick = () => openEditMenuModal(Number(b.dataset.editMenu));
  });

  document.querySelectorAll('[data-copy-voucher]').forEach((b) => {
    b.onclick = async () => {
      const code = b.dataset.copyVoucher;
      state.cartVoucherInput = code;
      try { await navigator.clipboard?.writeText(code); } catch {}
      showToast(`Kode ${code} disalin untuk keranjang`);
    };
  });

  document.querySelectorAll('[data-apply-voucher-code]').forEach((b) => {
    b.onclick = () => {
      const code = b.dataset.applyVoucherCode;
      state.cartVoucherInput = code;
      const inp = document.getElementById('cart-voucher-input');
      if (inp) inp.value = code;
      document.getElementById('btn-apply-voucher')?.click();
    };
  });

  document.querySelectorAll('[data-copy-order-msg]').forEach((b) => {
    b.onclick = async () => {
      const id = Number(b.dataset.copyOrderMsg);
      const ord = (state.mitraOrders || []).find((o) => Number(o.id) === id);
      if (!ord) return;
      const statusLabels = { sent: 'tercatat', processing: 'sedang diproses', ready: 'siap diambil atau diantar', completed: 'selesai' };
      const stText = statusLabels[ord.status || 'sent'] || 'sedang diproses';
      const msg = `Halo ${ord.buyer_name}, pesanan Anda di ${state.mitraDetail?.name || 'toko kami'} saat ini ${stText}.`;
      try { await navigator.clipboard?.writeText(msg); } catch {}
      showToast('Pesan status disalin untuk dikirim ke pembeli');
    };
  });

  document.querySelectorAll('.chart-svg-wrap').forEach((wrap) => {
    const tip = wrap.querySelector('.chart-tooltip');
    const guide = wrap.querySelector('.chart-hover-guide');
    if (!tip) return;
    const showTip = (pt) => {
      tip.textContent = pt.dataset.tip || '';
      const wrapRect = wrap.getBoundingClientRect();
      const xPct = Number(pt.dataset.xPct);
      const yPct = Number(pt.dataset.yPct);
      let left;
      let top;
      if (Number.isFinite(xPct) && Number.isFinite(yPct)) {
        left = (xPct / 100) * wrapRect.width;
        top = Math.max(4, (yPct / 100) * wrapRect.height - 38);
      } else {
        const ptRect = pt.getBoundingClientRect();
        left = ptRect.left - wrapRect.left + ptRect.width / 2;
        top = Math.max(4, ptRect.top - wrapRect.top - 34);
      }
      const halfTip = Math.min(130, (tip.offsetWidth || 180) / 2 + 8);
      left = Math.max(halfTip, Math.min(wrapRect.width - halfTip, left));
      tip.style.left = `${left}px`;
      tip.style.top = `${top}px`;
      tip.classList.add('is-open');
      if (guide && Number.isFinite(xPct)) {
        const svg = wrap.querySelector('.chart-svg');
        const vb = svg?.viewBox?.baseVal;
        if (vb && vb.width) {
          const gx = ((xPct / 100) * vb.width).toFixed(1);
          guide.setAttribute('x1', gx);
          guide.setAttribute('x2', gx);
          guide.classList.add('is-open');
        }
      }
    };
    const hideTip = () => {
      tip.classList.remove('is-open');
      if (guide) guide.classList.remove('is-open');
    };
    wrap.addEventListener('mouseleave', hideTip);
    wrap.querySelectorAll('.chart-hit').forEach((pt) => {
      pt.addEventListener('mouseenter', () => showTip(pt));
      pt.addEventListener('focus', () => showTip(pt));
      pt.addEventListener('blur', hideTip);
    });
  });

  const copyBioBtn = document.getElementById('btn-copy-bio-link');
  if (copyBioBtn && state.mitraDetail) {
    copyBioBtn.onclick = async () => {
      const url = `${window.location.origin}/toko/${state.mitraDetail.slug}`;
      try { await navigator.clipboard?.writeText(url); } catch {}
      showToast('Link etalase toko disalin');
    };
  }

  document.querySelectorAll('[data-order-status]').forEach((sel) => {
    sel.onchange = async () => {
      const id = Number(sel.dataset.orderStatus);
      const status = sel.value;
      try {
        await api(`/api/orders/${id}/status`, {
          method: 'PATCH',
          body: JSON.stringify({ status })
        });
        const ord = (state.mitraOrders || []).find((o) => Number(o.id) === id);
        if (ord) ord.status = status;
        showToast('Status pesanan diperbarui');
      } catch (err) {
        showToast(err.message);
      }
    };
  });

  const printQrBtn = document.getElementById('btn-print-qr-card');
  if (printQrBtn && state.mitraDetail) {
    printQrBtn.onclick = () => {
      const m = state.mitraDetail;
      const qrSrc = `${window.location.origin}/api/umkm/${m.id}/qrcode`;
      const win = window.open('', '_blank', 'width=480,height=640');
      if (!win) return showToast('Izinkan popup browser untuk mencetak kartu meja');
      win.document.write(`<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>Kartu Meja QR - ${esc(m.name)}</title>
        <style>
          body { font-family: 'Figtree', sans-serif; margin: 0; padding: 32px; display: flex; justify-content: center; background: #F6F5F2; color: #1B2538; }
          .tent { width: 320px; background: #FFFFFF; border: 1px solid rgba(27,37,56,0.14); border-radius: 16px; padding: 28px 24px; text-align: center; }
          .brand { font-weight: 700; font-size: 16px; color: #2F4366; margin-bottom: 16px; }
          .brand span { color: #E59E2C; }
          h1 { font-size: 22px; margin: 0 0 4px; color: #1B2538; }
          .dist { font-size: 13px; color: #525D70; margin-bottom: 20px; }
          .qr { width: 200px; height: 200px; margin: 0 auto 16px; border: 1px solid rgba(27,37,56,0.1); border-radius: 12px; padding: 8px; background: #FFFFFF; }
          .cta { font-size: 14px; font-weight: 600; color: #8B3B08; margin-bottom: 4px; }
          .sub { font-size: 12px; color: #828C9E; }
          @media print { body { background: #FFFFFF; padding: 0; } .tent { border: 1px solid #CCC; } }
        </style></head><body>
        <div class="tent">
          <div class="brand">LOKALIN<span>.</span></div>
          <h1>${esc(m.name)}</h1>
          <div class="dist">${esc(m.district)}, Medan</div>
          <img class="qr" src="${qrSrc}" alt="QR ${esc(m.name)}" onload="setTimeout(() => window.print(), 200)" />
          <div class="cta">Scan untuk lihat menu &amp; pesan</div>
          <div class="sub">Langsung terhubung ke WhatsApp kasir toko</div>
        </div>
      </body></html>`);
      win.document.close();
    };
  }

  const exportBranchesBtn = document.getElementById('btn-export-branches-csv');
  if (exportBranchesBtn) {
    exportBranchesBtn.onclick = () => {
      const branches = state.mitraBranchSummary || [];
      if (!branches.length) return showToast('Data cabang belum tersedia');
      const escCsv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const header = ['Peringkat', 'Cabang', 'Kecamatan', 'Tayangan', 'Katalog', 'Klik WA', 'Order WA', 'Omzet WA (Rp)', 'Rating', 'Ulasan'];
      const rows = branches.map((b, i) => [
        i + 1,
        b.name || '',
        b.district || '',
        Number(b.views_count || 0),
        Number(b.catalog_views || 0),
        Number(b.wa_clicks || 0),
        Number(b.orders_count || 0),
        Number(b.total_revenue || 0),
        Number(b.rating || 0),
        Number(b.review_count || 0)
      ]);
      const totals = branches.reduce((acc, b) => {
        acc.views += Number(b.views_count || 0);
        acc.catalogs += Number(b.catalog_views || 0);
        acc.wa += Number(b.wa_clicks || 0);
        acc.orders += Number(b.orders_count || 0);
        acc.rev += Number(b.total_revenue || 0);
        acc.reviews += Number(b.review_count || 0);
        return acc;
      }, { views: 0, catalogs: 0, wa: 0, orders: 0, rev: 0, reviews: 0 });
      rows.push(['TOTAL', `${branches.length} cabang`, '', totals.views, totals.catalogs, totals.wa, totals.orders, totals.rev, '', totals.reviews]);
      const csv = [header, ...rows].map((r) => r.map(escCsv).join(',')).join('\r\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `laporan-semua-cabang-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Laporan semua cabang diunduh');
    };
  }

  const exportCsvBtn = document.getElementById('btn-export-orders-csv');
  if (exportCsvBtn) {
    exportCsvBtn.onclick = () => {
      const orders = state.mitraOrders || [];
      if (!orders.length) return showToast('Belum ada pesanan untuk diexport');
      const escCsv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const header = ['Tanggal', 'Toko', 'Pembeli', 'Metode', 'Jam', 'Total', 'Status'];
      const rows = orders.map((o) => [
        o.created_at || '',
        state.mitraDetail?.name || '',
        o.buyer_name || '',
        o.delivery_method || '',
        o.pickup_time || '',
        o.total_amount || 0,
        o.status || 'sent'
      ]);
      const csv = [header, ...rows].map((r) => r.map(escCsv).join(',')).join('\r\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `rekap-order-${state.mitraDetail?.slug || 'toko'}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Rekap order CSV diunduh');
    };
  }

  const addVoucherForm = document.getElementById('form-add-voucher');
  if (addVoucherForm && state.mitraUmkmId) {
    addVoucherForm.onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(addVoucherForm);
      try {
        await api(`/api/umkm/${state.mitraUmkmId}/vouchers`, {
          method: 'POST',
          body: JSON.stringify({
            code: fd.get('code'),
            title: fd.get('title'),
            discount_type: fd.get('discount_type'),
            discount_value: Number(fd.get('discount_value')),
            min_order: Number(fd.get('min_order') || 0),
            quota: Number(fd.get('quota') || 50)
          })
        });
        await loadMerchantStoresAndData();
        showToast('Voucher toko ditambahkan');
        render();
      } catch (err) {
        showToast(err.message);
      }
    };
  }

  document.querySelectorAll('[data-del-voucher]').forEach((b) => {
    b.onclick = async () => {
      if (!confirm('Hapus voucher ini?')) return;
      try {
        await api(`/api/vouchers/${b.dataset.delVoucher}`, { method: 'DELETE' });
        await loadMerchantStoresAndData();
        showToast('Voucher dihapus');
        render();
      } catch (err) {
        showToast(err.message);
      }
    };
  });

  document.querySelectorAll('[data-del-menu]').forEach((b) => {
    b.onclick = async () => {
      if (!confirm('Hapus menu ini dari katalog?')) return;
      try {
        await api(`/api/menus/${b.dataset.delMenu}`, { method: 'DELETE' });
        await loadMerchantStoresAndData();
        showToast('Menu dihapus');
        render();
      } catch (err) { showToast(err.message); }
    };
  });

  const applyAllDays = document.getElementById('btn-apply-all-days');
  if (applyAllDays) {
    applyAllDays.onclick = () => {
      const monOpen = document.querySelector('.sched-open[data-day="0"]')?.value || '08:00';
      const monClose = document.querySelector('.sched-close[data-day="0"]')?.value || '22:00';
      document.querySelectorAll('.sched-open').forEach((el) => { el.value = monOpen; });
      document.querySelectorAll('.sched-close').forEach((el) => { el.value = monClose; });
      showToast('Jam Senin diterapkan ke semua hari');
    };
  }

  document.querySelectorAll('.sched-toggle').forEach((cb) => {
    cb.onchange = () => {
      const day = cb.dataset.day;
      const row = document.querySelector(`[data-day-row="${day}"]`);
      const openIn = document.querySelector(`.sched-open[data-day="${day}"]`);
      const closeIn = document.querySelector(`.sched-close[data-day="${day}"]`);
      if (row) row.classList.toggle('disabled', !cb.checked);
      if (openIn) openIn.disabled = !cb.checked;
      if (closeIn) closeIn.disabled = !cb.checked;
    };
  });

  const schedForm = document.getElementById('form-schedules');
  if (schedForm) {
    schedForm.onsubmit = async (e) => {
      e.preventDefault();
      const schedules = [0, 1, 2, 3, 4, 5, 6].map((day) => ({
        day_index: day,
        is_open: Boolean(document.querySelector(`.sched-toggle[data-day="${day}"]`)?.checked),
        open_time: document.querySelector(`.sched-open[data-day="${day}"]`)?.value || '08:00',
        close_time: document.querySelector(`.sched-close[data-day="${day}"]`)?.value || '22:00'
      }));
      try {
        await api(`/api/umkm/${state.mitraUmkmId}/schedules`, { method: 'PUT', body: JSON.stringify({ schedules }) });
        await loadMerchantStoresAndData();
        showToast('Jam buka disimpan');
        render();
      } catch (err) { showToast(err.message); }
    };
  }

  const scForm = document.getElementById('form-special-closure');
  if (scForm) {
    scForm.onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(scForm);
      try {
        await api(`/api/umkm/${state.mitraUmkmId}/special-closures`, {
          method: 'POST',
          body: JSON.stringify({ date: fd.get('date'), reason: fd.get('reason') })
        });
        await loadMerchantStoresAndData();
        showToast('Jadwal libur khusus ditambahkan');
        render();
      } catch (err) { showToast(err.message); }
    };
  }

  document.querySelectorAll('[data-rfilter]').forEach((b) => {
    b.onclick = () => { state.reviewFilter = b.dataset.rfilter; render(); };
  });

  document.querySelectorAll('[data-reply-form]').forEach((form) => {
    form.onsubmit = async (e) => {
      e.preventDefault();
      const reply = String(new FormData(form).get('reply') || '').trim();
      if (!reply) return;
      try {
        await api(`/api/reviews/${form.dataset.replyForm}/reply`, { method: 'PATCH', body: JSON.stringify({ reply }) });
        await loadMerchantStoresAndData();
        showToast('Tanggapan ulasan tersimpan');
        render();
      } catch (err) { showToast(err.message); }
    };
  });

  document.querySelectorAll('[data-buy-pkg]').forEach((b) => {
    b.onclick = async () => {
      const code = b.dataset.buyPkg;
      const pkg = state.promoPackages.find((p) => p.code === code);
      if (!pkg) return;
      if (Number(pkg.price) === 0) {
        try {
          await api(`/api/umkm/${state.mitraUmkmId}/package`, { method: 'PATCH', body: JSON.stringify({ package_tier: 'dasar' }) });
          await loadMerchantStoresAndData();
          await fetchUmkmList();
          showToast('Paket dikembalikan ke Dasar');
          render();
        } catch (err) { showToast(err.message); }
      } else {
        openPromoCheckoutModal(pkg);
      }
    };
  });

  const mitraPhotoInput = document.getElementById('mitra-photo-file');
  if (mitraPhotoInput) {
    mitraPhotoInput.onchange = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const lbl = document.getElementById('mitra-photo-label');
      const prev = document.getElementById('mitra-photo-preview');
      const hiddenUrl = document.getElementById('mitra-photo-url');
      if (lbl) lbl.textContent = 'Mengunggah foto...';
      try {
        const uploadedUrl = await uploadMenuImageFile(file);
        if (hiddenUrl) hiddenUrl.value = uploadedUrl;
        if (prev) prev.innerHTML = `<img src="${esc(uploadedUrl)}" alt="Pratinjau foto toko" />`;
        if (lbl) lbl.textContent = file.name;
      } catch (err) {
        if (lbl) lbl.textContent = 'Pilih foto dari perangkat';
        showToast(err.message);
      }
    };
  }

  const mitraProfileForm = document.getElementById('form-mitra-profile');
  if (mitraProfileForm) {
    mitraProfileForm.onsubmit = async (e) => {
      e.preventDefault();
      const saveBtn = document.getElementById('btn-save-mitra-profile');
      if (saveBtn) saveBtn.disabled = true;
      const fd = new FormData(mitraProfileForm);
      try {
        await api(`/api/umkm/${state.mitraUmkmId}`, {
          method: 'PATCH',
          body: JSON.stringify({
            name: fd.get('name'),
            category: fd.get('category'),
            district: fd.get('district'),
            whatsapp: fd.get('whatsapp'),
            phone: fd.get('phone'),
            address: fd.get('address'),
            landmark: fd.get('landmark'),
            price_range: fd.get('price_range'),
            description: fd.get('description'),
            story: fd.get('story'),
            image_url: fd.get('image_url')
          })
        });
        await loadMerchantStoresAndData();
        await fetchUmkmList();
        showToast('Profil toko diperbarui');
        navigateTo('mitra/dashboard');
      } catch (err) {
        showToast(err.message);
      } finally {
        if (saveBtn) saveBtn.disabled = false;
      }
    };
  }
}

// ---------- URL HASH ROUTING & INIT ----------
let ignoreHashChange = false;
function setHashSilent(route) {
  const target = `#${route}`;
  if (window.location.hash !== target) {
    ignoreHashChange = true;
    window.location.hash = target;
    setTimeout(() => { ignoreHashChange = false; }, 30);
  }
}

async function navigateTo(route, updateHash = true) {
  state.authStep = 'form';
  state.authError = '';
  state.authIdentifier = '';
  state.authName = '';
  hideOtpSimBanner();

  let clean = String(route || 'landing').replace(/^#/, '');

  // Strict Workspace Role Isolation:
  // Merchant stays in Portal Merchant (plus register-merchant for adding a branch).
  // Buyer stays in Buyer Workspace (cannot access Portal Merchant).
  if (state.user?.role === 'mitra') {
    const allowedMitra = clean === 'mitra' || clean.startsWith('mitra/') || clean === 'register-merchant';
    if (!allowedMitra) {
      if (['login', 'login-mitra', 'register-buyer', 'beranda', 'jelajah', 'keranjang', 'favorit', 'riwayat'].includes(clean)) {
        showToast('Anda masih masuk sebagai Merchant. Keluar terlebih dahulu untuk masuk sebagai Pembeli.');
      }
      clean = `mitra/${state.mitraSubTab || 'dashboard'}`;
    }
  } else if (state.user?.role === 'buyer') {
    const blockedForBuyer =
      clean === 'mitra' ||
      clean.startsWith('mitra/') ||
      ['register-merchant', 'login', 'login-mitra', 'register-buyer'].includes(clean);
    if (blockedForBuyer) {
      showToast('Anda masuk sebagai Pembeli. Keluar terlebih dahulu untuk masuk sebagai Merchant.');
      clean = 'beranda';
    }
  } else if (clean === 'mitra' || clean.startsWith('mitra/')) {
    clean = 'login-mitra';
  }

  if (clean.startsWith('umkm/')) {
    const id = Number(clean.split('/')[1]);
    if (id) return openUmkmDetail(id);
  }
  if (clean.startsWith('kurasi/')) {
    const slug = clean.split('/')[1];
    if (slug) return openKurasiDetail(slug);
  }

  if (clean === 'login-mitra') {
    state.loginRole = 'mitra';
    state.tab = 'login';
  } else if (clean === 'login') {
    state.loginRole = 'buyer';
    state.tab = 'login';
  } else if (clean === 'mitra' || clean.startsWith('mitra/')) {
    const sub = clean.split('/')[1];
    if (sub && MITRA_TABS.some((t) => t.id === sub)) state.mitraSubTab = sub;
    state.role = 'mitra';
    state.tab = 'mitra';
    if (updateHash) setHashSilent(`mitra/${state.mitraSubTab}`);
    syncHeaderAndNav();
    await loadMerchantStoresAndData();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  } else if (['landing', 'register-buyer', 'register-merchant'].includes(clean)) {
    state.tab = clean;
  } else {
    state.role = 'buyer';
    state.tab = ['beranda', 'jelajah', 'keranjang', 'favorit', 'riwayat', 'kurasi'].includes(clean) ? clean : 'beranda';
    if (state.tab === 'keranjang') state.cartStep = 'cart';
    if (state.tab === 'riwayat') await fetchOrderHistory();
  }

  if (updateHash) setHashSilent(clean);
  syncHeaderAndNav();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('hashchange', () => {
  if (ignoreHashChange) return;
  const h = window.location.hash.replace('#', '') || 'landing';
  navigateTo(h, false);
});

document.getElementById('btn-home-logo').onclick = () => {
  if (state.user?.role === 'mitra') return navigateTo('mitra/dashboard');
  if (state.user?.role === 'buyer') return navigateTo('beranda');
  return navigateTo('landing');
};
document.getElementById('btn-sticky-cart').onclick = () => navigateTo('keranjang');
document.getElementById('modal-backdrop').onclick = (e) => {
  if (e.target.id === 'modal-backdrop') closeModal();
};

(async function init() {
  // Restore & validate session with backend /api/auth/me
  if (state.token) {
    try {
      const me = await api('/api/auth/me');
      if (me.data) {
        saveSession(state.token, me.data);
      } else {
        saveSession('', null);
      }
    } catch {
      saveSession('', null);
    }
  }

  await Promise.all([
    fetchPlatformStats(),
    fetchUmkmList(),
    fetchCurations(),
    fetchPromoPackages(),
    ...(state.token && state.user ? [fetchOrderHistory(), fetchStamps()] : [])
  ]);
  await loadCartFromServer();

  const tokoMatch = window.location.pathname.match(/^\/toko\/([a-z0-9-]+)$/i);
  if (tokoMatch) {
    const found = state.umkmList.find((u) => u.slug === tokoMatch[1]);
    if (found) {
      await openUmkmDetail(found.id);
      return;
    }
  }

  const initialHash = window.location.hash.replace('#', '') || 'landing';
  await navigateTo(initialHash, false);
})();
