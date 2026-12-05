function normalizeWaPhone(raw) {
  let digits = String(raw || '').replace(/[^\d]/g, '');
  if (digits.startsWith('0')) digits = '62' + digits.slice(1);
  if (!digits.startsWith('62') && digits.length >= 9) digits = '62' + digits;
  return digits;
}

function buildWaOrderMessage({
  umkmName,
  buyerName,
  items,
  deliveryMethod,
  pickupTime = 'Secepatnya',
  notes = '',
  voucherCode = null,
  discount = 0,
  totalAmount
}) {
  const lines = (items || []).map((it) => {
    const meta = [it.variant, it.note ? `cat: ${it.note}` : ''].filter(Boolean).join(', ');
    const metaTxt = meta ? ` (${meta})` : '';
    return `• ${it.qty}x ${it.name}${metaTxt} — Rp${(it.qty * it.price).toLocaleString('id-ID')}`;
  });

  return [
    `Halo *${umkmName}*, saya *${buyerName}* dari aplikasi *LOKALIN* mau pesan:`,
    '',
    ...lines,
    '',
    `Metode: *${deliveryMethod}* (${pickupTime})`,
    notes ? `Catatan: ${notes}` : null,
    voucherCode ? `Voucher: *${voucherCode}* (-Rp${Number(discount || 0).toLocaleString('id-ID')})` : null,
    `Estimasi Total: *Rp${Number(totalAmount || 0).toLocaleString('id-ID')}*`,
    '',
    'Mohon konfirmasi ketersediaan & estimasi waktu siap ya kak!'
  ].filter((l) => l !== null).join('\n');
}

function buildWaUrl(phone, message) {
  const waPhone = normalizeWaPhone(phone);
  return `https://wa.me/${waPhone}?text=${encodeURIComponent(message)}`;
}

module.exports = { normalizeWaPhone, buildWaOrderMessage, buildWaUrl };
