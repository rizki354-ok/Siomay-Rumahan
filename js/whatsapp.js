// ===============================
// STEP 6: WHATSAPP AUTO CHAT (Conversion Core)
// File: js/whatsapp.js
// ===============================
// GANTI dengan nomor WhatsApp bisnis (format internasional, tanpa +)
const WA_NUMBER = '6281234567890';

function buildMessage(custom = '') {
  return encodeURIComponent(
    `Halo kak 👋
` +
    `Saya mau PO siomay untuk besok ya.

` +
    `Nama: 
` +
    `Alamat: 
` +
    `Paket: ${custom}

` +
    `Terima kasih `
  );
}

function goWhatsApp(customMessage = '') {
  const url = `https://wa.me/${WA_NUMBER}?text=${buildMessage(customMessage)}`;
  window.open(url, '_blank');
}

// Hook semua tombol WA
document.querySelectorAll('.btn-wa, .btn-wa-large, .floating-wa').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const paket = btn.getAttribute('data-paket') || '';
    goWhatsApp(paket);
  });
});