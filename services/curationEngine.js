const { computeIsOpenNow } = require('./openStatus');

function expirePromotions(db) {
  const nowIso = new Date().toISOString();
  const info = db.prepare(`
    UPDATE umkm
    SET is_featured = 0, package_tier = 'dasar'
    WHERE is_featured = 1 AND featured_until IS NOT NULL AND featured_until < ?
  `).run(nowIso);
  return info.changes || 0;
}

function getCurationList(db) {
  const rows = db.prepare('SELECT * FROM curation_collections WHERE is_active = 1 ORDER BY sort_order ASC, id ASC').all();
  return rows.map((r) => {
    let rules = {};
    try { rules = JSON.parse(r.rules_json || '{}'); } catch { rules = {}; }
    return { ...r, rules };
  });
}

function getCurationDetail(db, slug, clientId = 'guest') {
  expirePromotions(db);
  const cur = db.prepare('SELECT * FROM curation_collections WHERE slug = ? AND is_active = 1').get(slug);
  if (!cur) return null;

  let rules = {};
  try { rules = JSON.parse(cur.rules_json || '{}'); } catch { rules = {}; }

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

  let matched = rows.map((r) => ({
    ...r,
    tags: tagsStmt.all(r.id).map((t) => t.label),
    is_open_now: computeIsOpenNow(r.open_time, r.close_time, schedStmt.all(r.id), closureStmt.all(r.id)),
    is_verified: Boolean(r.is_verified),
    is_featured: Boolean(r.is_featured),
    is_favorite: Boolean(r.is_favorite)
  }));

  if (rules.tag) matched = matched.filter((u) => u.tags.includes(rules.tag));
  if (rules.minRating) matched = matched.filter((u) => Number(u.rating) >= Number(rules.minRating));
  if (rules.district) matched = matched.filter((u) => u.district === rules.district);

  const tierWeight = { sultan: 3, naik_kelas: 2, dasar: 1 };
  const nowIso = new Date().toISOString();
  const isActiveSponsor = (u) => Boolean(u.is_featured) && (!u.featured_until || u.featured_until >= nowIso);

  // Rank: active sponsor & package tier first, then rating + wa_clicks + views
  matched.sort((a, b) =>
    (Number(isActiveSponsor(b)) - Number(isActiveSponsor(a))) ||
    ((tierWeight[b.package_tier] || 1) - (tierWeight[a.package_tier] || 1)) ||
    (Number(b.rating) - Number(a.rating)) ||
    (Number(b.wa_clicks || 0) - Number(a.wa_clicks || 0)) ||
    (Number(b.views_count || 0) - Number(a.views_count || 0))
  );

  return {
    ...cur,
    rules,
    sponsors: matched.filter(isActiveSponsor),
    items: matched
  };
}

module.exports = { getCurationList, getCurationDetail, expirePromotions };
