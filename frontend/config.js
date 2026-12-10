// Konfigurasi front-end per lingkungan (Twelve-Factor III: Config).
// Lingkungan dipilih otomatis dari hostname, sehingga TIDAK perlu mengubah kode saat pindah lingkungan.
// Untuk produksi (Vercel), isi `production.api` dengan alamat API ber-HTTPS.
var CONFIG = {
  development: { api: 'http://localhost:3000' },
  production:  { api: '' }  // '' = satu origin, atau https://api.contoh.com
};
var host = location.hostname;
var isLocal = host === 'localhost' || host === '127.0.0.1' || host === '';
window.PARKIRIN_ENV = isLocal ? 'development' : 'production';
window.PARKIRIN_API = CONFIG[window.PARKIRIN_ENV].api;
