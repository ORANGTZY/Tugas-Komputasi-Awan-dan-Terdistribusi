// Konfigurasi terpusat (Twelve-Factor III: Config) - semua nilai yang berbeda antar lingkungan
// dibaca dari environment variable. File .env hanya dipakai saat pengembangan lokal (tidak di-commit).
require('dotenv').config();

const env = process.env.NODE_ENV || 'development';
const isProd = env === 'production';

const config = {
  env,
  isProd,
  port: Number(process.env.PORT) || 3000,
  corsOrigin: process.env.CORS_ORIGIN || '*',
  tokenSecret: process.env.TOKEN_SECRET,
  tokenTtlSec: Number(process.env.TOKEN_TTL_SEC) || 8 * 3600,
};

if (!config.tokenSecret) {
  // Produksi wajib punya rahasia sendiri; development boleh memakai nilai bawaan.
  if (isProd) throw new Error('TOKEN_SECRET wajib diisi saat NODE_ENV=production.');
  config.tokenSecret = 'parkirin-dev-secret-hanya-untuk-lokal';
}

module.exports = config;
