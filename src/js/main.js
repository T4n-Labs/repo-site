/**
 * ============================================================
 * T4n OS — Shared Helper JS (main.js)
 * ============================================================
 * Catatan Maintainer:
 * - Kode universal yang dipakai di semua halaman.
 * - REPO_BASE diarahkan ke endpoint Cloudflare Worker / JSON repo.
 * - Sistem caching localStorage TTL 1 jam.
 * - Cache Busting: URL fetch ditambahkan parameter ?t= (timestamp)
 *   agar browser/Cloudflare tidak menyajikan data JSON yang basi.
 * - i18n support: English (default) + Indonesian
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

const CACHE_TTL = 3600000;  // 1 jam (dalam milidetik)
const FETCH_TIMEOUT = 15000; // 15 detik

function getLibc(arch) {
    return (arch && arch.includes('musl')) ? 'musl' : 'glibc';
}

function formatSize(bytes) {
    if (bytes === null || bytes === undefined) return 'N/A';
    if (bytes === 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return (bytes / Math.pow(1024, i)).toFixed(2) + ' ' + units[i];
}

function parseVersionRev(version) {
    if (!version) return { version: '-', revision: '1' };
    const s = String(version);
    const idx = s.lastIndexOf('_');
    if (idx === -1) return { version: s, revision: '1' };
    const rev = s.substring(idx + 1);
    return /^\d+$/.test(rev)
        ? { version: s.substring(0, idx), revision: rev }
        : { version: s, revision: '1' };
}

function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

async function fetchPackages(arch) {
    const cacheKey = `t4nos_pkgs_${arch}`;
    const now = Date.now();

    // 1. Cek cache localStorage terlebih dahulu
    const cachedRaw = localStorage.getItem(cacheKey);
    if (cachedRaw) {
        try {
            const cached = JSON.parse(cachedRaw);
            if (cached.timestamp && (now - cached.timestamp < CACHE_TTL)) {
                return cached.data;
            }
        } catch (e) { 
            // Abaikan jika cache rusak, lanjut fetch dari network
        }
    }

    // 2. Cache Busting: Tambahkan parameter waktu (menit) agar Cloudflare/Browser selalu fetch data terbaru
    const url = `${REPO_BASE}/${arch}/packages.json?t=${Math.floor(now / 60000)}`;
    
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT);

    try {
        const resp = await fetch(url, { signal: ctrl.signal });
        if (!resp.ok) {
            if (resp.status === 404) {
                throw new Error(`packages.json untuk ${arch} belum tersedia (404)`);
            }
            throw new Error(`HTTP ${resp.status} — ${resp.statusText}`);
        }
        
        const data = await resp.json();
        const list = Array.isArray(data) ? data : (data.packages || data.packages_json || []);

        // 3. Simpan data terbaru ke cache
        try {
            localStorage.setItem(cacheKey, JSON.stringify({ timestamp: now, data: list }));
        } catch (e) { 
            // Abaikan jika storage browser penuh
        }
        return list;
    } catch (err) {
        if (err.name === 'AbortError') {
            throw new Error(`Timeout ${FETCH_TIMEOUT / 1000}s — server tidak merespons`);
        }
        throw err;
    } finally {
        clearTimeout(timer);
    }
}

/**
 * Initialize i18n on page load
 */
function initI18n() {
    if (typeof applyTranslations === 'function') {
        applyTranslations();
    }
    if (typeof renderLangSwitcher === 'function') {
        renderLangSwitcher();
    }
}