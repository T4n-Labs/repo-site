/**
 * ============================================================
 * T4n OS — Internationalization (i18n)
 * ============================================================
 * Default: English (en)
 * Supported: English (en), Indonesian (id)
 * ============================================================
 */

const I18N = {
    en: {
        // Navbar
        'nav.home': 'Home',
        'nav.search': 'Search',
        'nav.github': 'Github',
        
        // Homepage
        'home.title': 'T4n OS Package Repository',
        'home.subtitle': 'XBPS package source for T4n OS distribution. Supports various architectures with `glibc` or `musl` libc options.',
        'home.searchBtn': 'Search Packages',
        'home.archsTitle': 'Supported Architectures',
        'home.installTitle': 'How to Install Repository',
        'home.manual': 'a. Manual',
        'home.auto': 'b. Auto (One Command)',
        'home.verify': 'c. Verify',
        
        // Search page
        'search.title': 'Search Packages',
        'search.subtitle': 'Browse T4n OS XBPS packages by name, description, or maintainer.',
        'search.placeholder': 'Type package name...',
        'search.fieldAll': 'Search in: All',
        'search.fieldName': 'Name',
        'search.fieldDesc': 'Description',
        'search.fieldMaint': 'Maintainer',
        'search.catAll': 'All Categories',
        'search.catTemplate': 'template',
        'search.catXbps': 'xbps',
        'search.loading': 'Loading...',
        'search.loadingFor': 'Loading data for {arch}...',
        'search.noResults': 'No packages match your search.',
        'search.showing': 'Showing {count} packages (arch: {arch})',
        'search.colPkgname': 'pkgname',
        'search.colVersion': 'version',
        'search.colRevision': 'revision',
        'search.colLibc': 'Libc',
        'search.colSize': 'Size',
        'search.colMaintainer': 'maintainer',
        'search.colCategory': 'category',
        'search.errorLoad': '❌ Failed to load data: {error}',
        
        // Package detail
        'pkg.loading': 'Loading package data...',
        'pkg.noName': '❌ Package name not found in URL.',
        'pkg.notFound': '❌ Package "{name}" not found for arch {arch}.',
        'pkg.errorLoad': '❌ Failed to load data: {error}',
        'pkg.back': 'Back to Search',
        'pkg.arch': 'arch',
        'pkg.libc': 'libc',
        'pkg.name': 'Package Name',
        'pkg.version': 'Version',
        'pkg.revision': 'Revision',
        'pkg.size': 'Size',
        'pkg.category': 'Category',
        'pkg.maintainer': 'Maintainer',
        'pkg.distributor': 'Distributor',
        'pkg.license': 'License',
        'pkg.homepage': 'Homepage',
        'pkg.description': 'Description',
        'pkg.noDesc': 'No description available.',
        'pkg.sourceMirror': 'Source & Mirror',
        'pkg.githubTemplate': 'GitHub Template →',
        'pkg.gitlabMirror': 'GitLab Mirror →',
        'pkg.dependencies': 'Dependencies',
        'pkg.depends': 'depends',
        'pkg.makedepends': 'makedepends',
        'pkg.hostmakedepends': 'hostmakedepends',
        'pkg.noDeps': '— none —',
        
        // Footer
        'footer.project': 'Project Community. Built based on',
        
        // Language
        'lang.en': 'English',
        'lang.id': 'Indonesia',
    },
    
    id: {
        // Navbar
        'nav.home': 'Beranda',
        'nav.search': 'Cari',
        'nav.github': 'Github',
        
        // Homepage
        'home.title': 'Repository T4n OS',
        'home.subtitle': 'Sumber paket XBPS untuk distribusi T4n OS. Mendukung beragam arsitektur dengan pilihan libc `glibc` maupun `musl`.',
        'home.searchBtn': 'Cari Paket',
        'home.archsTitle': 'Arsitektur yang Didukung',
        'home.installTitle': 'Cara Pasang Repository',
        'home.manual': 'a. Manual',
        'home.auto': 'b. Auto (Satu Perintah)',
        'home.verify': 'c. Verifikasi',
        
        // Search page
        'search.title': 'Cari Paket',
        'search.subtitle': 'Telusuri paket XBPS T4n OS berdasarkan nama, deskripsi, atau maintainer.',
        'search.placeholder': 'Ketik nama paket...',
        'search.fieldAll': 'Cari di: Semua',
        'search.fieldName': 'Nama',
        'search.fieldDesc': 'Deskripsi',
        'search.fieldMaint': 'Maintainer',
        'search.catAll': 'Semua Kategori',
        'search.catTemplate': 'template',
        'search.catXbps': 'xbps',
        'search.loading': 'Memuat data...',
        'search.loadingFor': 'Memuat data untuk {arch}...',
        'search.noResults': 'Tidak ada paket yang cocok dengan pencarian.',
        'search.showing': 'Menampilkan {count} paket (arch: {arch})',
        'search.colPkgname': 'pkgname',
        'search.colVersion': 'versi',
        'search.colRevision': 'revisi',
        'search.colLibc': 'Libc',
        'search.colSize': 'Ukuran',
        'search.colMaintainer': 'maintainer',
        'search.colCategory': 'kategori',
        'search.errorLoad': '❌ Gagal memuat data: {error}',
        
        // Package detail
        'pkg.loading': 'Memuat data paket...',
        'pkg.noName': '❌ Nama paket tidak ditemukan di URL.',
        'pkg.notFound': '❌ Paket "{name}" tidak ditemukan untuk arch {arch}.',
        'pkg.errorLoad': '❌ Gagal memuat data: {error}',
        'pkg.back': 'Kembali ke Pencarian',
        'pkg.arch': 'arch',
        'pkg.libc': 'libc',
        'pkg.name': 'Nama Package',
        'pkg.version': 'Versi',
        'pkg.revision': 'Revisi',
        'pkg.size': 'Ukuran',
        'pkg.category': 'Kategori',
        'pkg.maintainer': 'Maintainer',
        'pkg.distributor': 'Distributor',
        'pkg.license': 'Lisensi',
        'pkg.homepage': 'Homepage',
        'pkg.description': 'Deskripsi',
        'pkg.noDesc': 'Tidak ada deskripsi.',
        'pkg.sourceMirror': 'Source & Mirror',
        'pkg.githubTemplate': 'GitHub Template →',
        'pkg.gitlabMirror': 'GitLab Mirror →',
        'pkg.dependencies': 'Dependencies',
        'pkg.depends': 'depends',
        'pkg.makedepends': 'makedepends',
        'pkg.hostmakedepends': 'hostmakedepends',
        'pkg.noDeps': '— tidak ada —',
        
        // Footer
        'footer.project': 'Project Community. Dibangun berbasis',
        
        // Language
        'lang.en': 'English',
        'lang.id': 'Indonesia',
    }
};

/**
 * Get current language from localStorage or default to 'en'
 */
function getCurrentLang() {
    return localStorage.getItem('t4nos_lang') || 'en';
}

/**
 * Set language and reload page
 */
function setLang(lang) {
    if (lang !== 'en' && lang !== 'id') lang = 'en';
    localStorage.setItem('t4nos_lang', lang);
    location.reload();
}

/**
 * Translate a key with optional variables
 * @param {string} key - Translation key (e.g., 'search.title')
 * @param {object} vars - Variables to replace (e.g., {arch: 'x86_64'})
 * @returns {string} Translated text
 */
function t(key, vars = {}) {
    const lang = getCurrentLang();
    let text = I18N[lang]?.[key] || I18N['en']?.[key] || key;
    
    // Replace variables like {arch}, {count}, {name}
    for (const [k, v] of Object.entries(vars)) {
        text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
    }
    
    return text;
}

/**
 * Apply translations to all elements with data-i18n attribute
 */
function applyTranslations() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        const text = t(key);
        if (el.tagName === 'INPUT' && el.type !== 'submit') {
            el.placeholder = text;
        } else {
            el.textContent = text;
        }
    });
    
    // Update page title if exists
    const titleEl = document.querySelector('[data-i18n-title]');
    if (titleEl) {
        document.title = t(titleEl.getAttribute('data-i18n-title'));
    }
}

/**
 * Render language switcher dropdown
 */
function renderLangSwitcher() {
    const container = document.getElementById('langSwitcher');
    if (!container) return;

    const currentLang = getCurrentLang();
    const langLabel = currentLang === 'id' ? 'ID' : 'EN';

    container.innerHTML = `
        <div class="lang-dropdown" id="langDropdown">
            <button class="lang-btn" id="langBtn"
                    aria-haspopup="listbox" aria-expanded="false"
                    title="Language / Bahasa">
                <i class="ph-bold ph-globe"></i>
                <span class="lang-label">${langLabel}</span>
                <i class="ph-bold ph-caret-down lang-caret"></i>
            </button>
            <div class="lang-menu" id="langMenu" role="listbox">
                <button class="lang-option ${currentLang === 'en' ? 'active' : ''}"
                        data-lang="en" role="option">
                    <span class="flag">🇬🇧</span> English
                </button>
                <button class="lang-option ${currentLang === 'id' ? 'active' : ''}"
                        data-lang="id" role="option">
                    <span class="flag">🇮🇩</span> Indonesia
                </button>
            </div>
        </div>
    `;

    const dd   = document.getElementById('langDropdown');
    const btn  = document.getElementById('langBtn');
    const menu = document.getElementById('langMenu');

    const toggle = (open) => {
        dd.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', String(open));
    };

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggle(!dd.classList.contains('open'));
    });

    // Tutup saat klik di luar / tekan Escape
    document.addEventListener('click', (e) => {
        if (!dd.contains(e.target)) toggle(false);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') toggle(false);
    });

    menu.querySelectorAll('.lang-option').forEach(opt => {
        opt.addEventListener('click', (e) => {
            e.stopPropagation();
            toggle(false);
            setLang(opt.dataset.lang);   // reload dengan bahasa baru
        });
    });
}