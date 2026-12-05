function getJakartaNowParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(date);
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const dayMap = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };
  return {
    dateStr: `${map.year}-${map.month}-${map.day}`,
    dayIndex: dayMap[map.weekday] ?? 0,
    hhmm: `${map.hour}:${map.minute}`
  };
}

function computeIsOpenNow(openTime, closeTime, schedules = [], specialClosures = [], now = new Date()) {
  const { dateStr, dayIndex, hhmm } = getJakartaNowParts(now);

  const closureToday = specialClosures.find((c) => c.date === dateStr && Number(c.is_closed) !== 0);
  if (closureToday) return false;

  let effOpen = openTime;
  let effClose = closeTime;

  const today = schedules.find((s) => Number(s.day_index) === dayIndex);
  if (today) {
    if (!Number(today.is_open)) return false;
    effOpen = today.open_time || effOpen;
    effClose = today.close_time || effClose;
  }

  if (!effOpen || !effClose) return true;
  return effOpen <= effClose
    ? (hhmm >= effOpen && hhmm <= effClose)
    : (hhmm >= effOpen || hhmm <= effClose);
}

function computeOpenStatus(openTime, closeTime, schedules = [], specialClosures = [], now = new Date()) {
  const { dateStr, dayIndex } = getJakartaNowParts(now);
  const closureToday = specialClosures.find((c) => c.date === dateStr && Number(c.is_closed) !== 0);
  if (closureToday) {
    return {
      is_open_now: false,
      label: closureToday.reason ? `Tutup (${closureToday.reason})` : 'Tutup (Jadwal Khusus)',
      reason: closureToday.reason || 'Jadwal khusus'
    };
  }

  const isOpen = computeIsOpenNow(openTime, closeTime, schedules, specialClosures, now);
  const today = schedules.find((s) => Number(s.day_index) === dayIndex);
  const effOpen = today?.open_time || openTime || '08:00';
  const effClose = today?.close_time || closeTime || '22:00';

  if (today && !Number(today.is_open)) {
    return { is_open_now: false, label: 'Tutup hari ini', reason: 'Libur rutin' };
  }

  return {
    is_open_now: isOpen,
    label: isOpen ? `Buka (${effOpen}–${effClose} WIB)` : `Tutup • Buka ${effOpen} WIB`,
    reason: null
  };
}

module.exports = { getJakartaNowParts, computeIsOpenNow, computeOpenStatus };
