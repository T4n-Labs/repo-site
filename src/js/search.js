/**
 * ============================================================
 * T4n OS — Search Page Logic (search.js)
 * ============================================================
 */

let currentArch = 'x86_64';
let allPackages = [];

document.addEventListener('DOMContentLoaded', () => {
    initI18n();  // ← Apply translations first
    
    const params = new URLSearchParams(window.location.search);
    const archParam = params.get('arch');
    if (archParam && ARCHS.includes(archParam)) currentArch = archParam;

    if (!renderArchPills()) return;
    
    loadArch(currentArch);

    document.getElementById('searchQuery').addEventListener('input', renderResults);
    document.getElementById('searchField').addEventListener('change', renderResults);
    document.getElementById('categoryFilter').addEventListener('change', renderResults);
});

function renderArchPills() {
    const container = document.getElementById('archPills');
    if (!container) {
        console.error('search.js: #archPills tidak ditemukan');
        return false;
    }
    container.innerHTML = ARCHS.map(a =>
        `<button class="arch-pill ${a === currentArch ? 'active' : ''}" data-arch="${a}">${a}</button>`
    ).join('');

    container.querySelectorAll('.arch-pill').forEach(btn => {
        btn.addEventListener('click', () => {
            currentArch = btn.dataset.arch;
            container.querySelectorAll('.arch-pill').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const url = new URL(window.location);
            url.searchParams.set('arch', currentArch);
            window.history.replaceState({}, '', url);

            loadArch(currentArch);
        });
    });
    return true;
}

async function loadArch(arch) {
    const status = document.getElementById('status');
    const table = document.getElementById('pkgTable');
    const info = document.getElementById('resultsInfo');

    status.textContent = t('search.loadingFor', { arch });
    status.style.color = 'var(--text-muted)';
    status.style.display = 'block';
    table.style.display = 'none';
    info.textContent = '';

    try {
        allPackages = await fetchPackages(arch);
        status.style.display = 'none';
        renderResults();
    } catch (e) {
        status.textContent = t('search.errorLoad', { error: e.message });
        status.style.color = 'var(--red)';
        console.error('fetchPackages error:', e);
    }
}

function renderResults() {
    const query = document.getElementById('searchQuery').value.toLowerCase().trim();
    const field = document.getElementById('searchField').value;
    const category = document.getElementById('categoryFilter').value;

    const info = document.getElementById('resultsInfo');
    const status = document.getElementById('status');
    const table = document.getElementById('pkgTable');
    const tbody = document.getElementById('pkgBody');

    const filtered = allPackages.filter(p => {
        if (category !== 'all' && p.category !== category) return false;
        if (!query) return true;

        const name = (p.name || '').toLowerCase();
        const desc = (p.desc || '').toLowerCase();
        const maint = (p.maintainer || '').toLowerCase();

        if (field === 'name')       return name.includes(query);
        if (field === 'desc')       return desc.includes(query);
        if (field === 'maintainer') return maint.includes(query);
        return name.includes(query) || desc.includes(query) || maint.includes(query);
    });

    if (filtered.length === 0) {
        status.textContent = t('search.noResults');
        status.style.color = 'var(--text-muted)';
        status.style.display = 'block';
        table.style.display = 'none';
        info.textContent = '';
        return;
    }

    status.style.display = 'none';
    table.style.display = 'table';
    info.textContent = t('search.showing', { count: filtered.length, arch: currentArch });

    const libc = getLibc(currentArch);
    tbody.innerHTML = filtered.map(p => {
        let rev = p.revision;
        if (!rev) {
            const parsed = parseVersionRev(p.version);
            rev = parsed.revision;
        }
        const verDisplay = (p.revision ? p.version : parseVersionRev(p.version).version) || '-';

        const link = `package.html?arch=${encodeURIComponent(currentArch)}&name=${encodeURIComponent(p.name)}`;
        return `<tr class="pkg-row">
            <td><a href="${link}">${escapeHtml(p.name)}</a></td>
            <td>${escapeHtml(verDisplay)}</td>
            <td>${escapeHtml(rev) || '1'}</td>
            <td><span class="badge libc-${libc}">${libc}</span></td>
            <td>${formatSize(p.size)}</td>
            <td>${escapeHtml(p.maintainer) || '-'}</td>
            <td>${p.category ? `<span class="badge cat-${p.category}">${p.category}</span>` : '-'}</td>
        </tr>`;
    }).join('');

    tbody.querySelectorAll('.pkg-row').forEach(row => {
        row.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') return;
            window.location.href = row.querySelector('a').href;
        });
    });
}