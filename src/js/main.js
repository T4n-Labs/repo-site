/**
 * ============================================================
 * T4n OS — Shared Helper JS (main.js)
 * ============================================================
 * Catatan Maintainer:
 * - Kode ini berisi logika universal yang dipakai di semua halaman.
 * - REPO_BASE diarahkan ke endpoint Cloudflare Worker / JSON repo.
 * - Sistem caching dipindah dari sessionStorage ke localStorage 
 *   dengan TTL 1 Jam untuk meminimalisir request ke endpoint 
 *   (mencegah limit request Cloudflare Worker).
 * ============================================================
 */

// Konstanta Arsitektur yang didukung
const ARCHS = [
  'x86_64', 'x86_64-musl',
  'aarch64', 'aarch64-musl',
  'armv6l', 'armv6l-musl',
  'armv7l', 'armv7l-musl',
  'i686'
];

const REPO_BASE = 'https://repo.t4nlabs.web.id/json';
const GITHUB_TEMPLATE_BASE = 'https://github.com/T4n-Labs/repo-t4nos/blob/main/pkg-template';

// Waktu cache di localStorage: 1 jam dalam milidetik (3.600.000 ms)
const CACHE_TTL = 3600000;

/**
 * Deteksi libc dari nama arch
 * @param {string} arch - nama arsitektur (e.g., 'x86_64-musl')
 * @returns {string} 'musl' atau 'glibc'
 */
function getLibc(arch) {
  return (arch && arch.includes('musl')) ? 'musl' : 'glibc';
}

/**
 * Format bytes ke human-readable
 * @param {number|null|undefined} bytes - ukuran file dalam bytes
 * @returns {string} ukuran yang sudah diformat (e.g., '1.5 MB')
 */
function formatSize(bytes) {
  if (bytes === null || bytes === undefined) return 'N/A';
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return (bytes / Math.pow(1024, i)).toFixed(2) + ' ' + units[i];
}

/**
 * Pisahkan version & revision (XBPS format: "1.0.0_2")
 * @param {string} version - string versi XBPS
 * @returns {object} { version: string, revision: string }
 */
// function parseVersionRev(version) {
//   if (!version) return { version: '-', revision: '1' };
//   const idx = String(version).indexOf('_');
//   if (idx === -1) return { version: String(version), revision: '1' };
//   return {
//     version: String(version).substring(0, idx),
//     revision: String(version).substring(idx + 1)
//   };
// }

/**
 * Escape HTML untuk mencegah XSS
 * @param {string|null|undefined} str - string yang akan di-escape
 * @returns {string} string aman HTML
 */
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Fetch packages.json dengan Sistem Caching localStorage TTL
 * Mengurangi beban request ke Cloudflare Worker / API.
 * @param {string} arch - nama arsitektur
 * @returns {Promise<Array>} array daftar paket
 */
async function fetchPackages(arch) {
  const cacheKey = `t4nos_pkgs_${arch}`;
  const now = Date.now();
  
  // 1. Cek cache di localStorage
  const cachedRaw = localStorage.getItem(cacheKey);
  if (cachedRaw) {
    try {
      const cached = JSON.parse(cachedRaw);
      if (cached.timestamp && (now - cached.timestamp < CACHE_TTL)) {
        return cached.data;
      }
    } catch (e) { /* Abaikan jika JSON rusak */ }
  }

  // 2. Fetch ke endpoint jika cache tidak ada / expired
  const url = `${REPO_BASE}/${arch}/packages.json`;
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`HTTP ${resp.status} — ${resp.statusText}`);
  const data = await resp.json();
  
  const list = Array.isArray(data) ? data : (data.packages || data.packages_json || []);
  
  // 3. Simpan ke localStorage
  try {
    localStorage.setItem(cacheKey, JSON.stringify({
      timestamp: now,
      data: list
    }));
  } catch (e) { /* Handle storage penuh */ }
  
  return list;
}