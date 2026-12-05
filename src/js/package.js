/**
============================================================
T4n OS — Package Detail Logic (package.js)
============================================================
Catatan Maintainer:
Mengambil parameter arch dan name dari URL Query String.
Menampilkan info lengkap paket beserta tautan GitHub & Mirror GitLab.
============================================================
*/

document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const arch = params.get('arch') || 'x86_64';
    const name = params.get('name');
    
    if (!name) {
        document.getElementById('pkgContent').innerHTML = 
            '<p class="status">❌ Nama paket tidak ditemukan di URL.</p>';
        return;
    }
    
    try {
        const packages = await fetchPackages(arch);
        const pkg = packages.find(p => p.name === name);
        
        if (!pkg) {
            document.getElementById('pkgContent').innerHTML = 
                `<p class="status">❌ Paket "<code>${escapeHtml(name)}</code>" tidak ditemukan untuk arch <code>${escapeHtml(arch)}</code>.</p>`;
            return;
        }
        
        renderPackage(pkg, arch);
    } catch (e) {
        document.getElementById('pkgContent').innerHTML = 
            `<p class="status">❌ Gagal memuat data: ${escapeHtml(e.message)}</p>`;
    }
});

function renderPackage(pkg, arch) {
    const libc = getLibc(arch);
    const githubLink = `${GITHUB_TEMPLATE_BASE}/${encodeURIComponent(pkg.name)}/template`;
    const gitlabLink = `https://gitlab.com/t4n-pkg/${encodeURIComponent(pkg.name)}`;
    
    const depToList = (arr) => {
        if (!arr || !Array.isArray(arr) || arr.length === 0) {
            return '<li class="empty">— tidak ada —</li>';
        }
        return arr.map(d => `<li>${escapeHtml(d)}</li>`).join('');
    };
    
    const html = `
        <a href="search.html?arch=${encodeURIComponent(arch)}" class="back-link">
            <i class="ph-bold ph-arrow-left"></i> Kembali ke Pencarian
        </a>
        
        <div class="pkg-detail">
            <h1>${escapeHtml(pkg.name)}</h1>
            <div class="pkg-arch">arch: <strong>${escapeHtml(arch)}</strong> · libc: <strong>${libc}</strong></div>
            
            <div class="pkg-meta">
                <div class="meta-item"><span class="meta-label">Nama Package</span><span class="meta-value">${escapeHtml(pkg.name)}</span></div>
                <div class="meta-item"><span class="meta-label">Version</span><span class="meta-value">${escapeHtml(pkg.version)}</span></div>
                <div class="meta-item"><span class="meta-label">Revision</span><span class="meta-value">${escapeHtml(pkg.revision) || '1'}</span></div>
                <div class="meta-item"><span class="meta-label">Libc</span><span class="meta-value"><span class="badge libc-${libc}">${libc}</span></span></div>
                <div class="meta-item"><span class="meta-label">Size</span><span class="meta-value">${formatSize(pkg.size)}</span></div>
                <div class="meta-item"><span class="meta-label">Kategori</span><span class="meta-value">${pkg.category ? `<span class="badge cat-${p.category}">${pkg.category}</span>` : '-'}</span></div>
                <div class="meta-item"><span class="meta-label">Maintainer</span><span class="meta-value">${escapeHtml(pkg.maintainer) || '-'}</span></div>
                <div class="meta-item"><span class="meta-label">Distributor</span><span class="meta-value">${escapeHtml(pkg.distributor) || '-'}</span></div>
                <div class="meta-item"><span class="meta-label">License</span><span class="meta-value">${escapeHtml(pkg.license) || '-'}</span></div>
                <div class="meta-item"><span class="meta-label">Homepage</span><span class="meta-value">${pkg.homepage ? `<a href="${escapeHtml(pkg.homepage)}" target="_blank" rel="noopener">${escapeHtml(pkg.homepage)}</a>` : '-'}</span></div>
            </div>
            
            <div class="pkg-section">
                <h2>Deskripsi</h2>
                <p>${escapeHtml(pkg.desc) || 'Tidak ada deskripsi.'}</p>
            </div>
            
            <div class="pkg-section">
                <h2>Source & Mirror</h2>
                <div class="source-mirrors">
                    <a href="${escapeHtml(githubLink)}" target="_blank" rel="noopener" class="github-link">
                        <i class="ph-bold ph-github-logo"></i> GitHub Template →
                    </a>
                    <a href="${escapeHtml(gitlabLink)}" target="_blank" rel="noopener" class="github-link">
                        <i class="ph-bold ph-gitlab-logo-simple"></i> GitLab Mirror →
                    </a>
                </div>
            </div>
            
            <div class="pkg-section">
                <h2>Dependencies</h2>
                <div class="pkg-deps">
                    <div class="dep-block"><h3>depends</h3><ul>${depToList(pkg.depends)}</ul></div>
                    <div class="dep-block"><h3>makedepends</h3><ul>${depToList(pkg.makedepends)}</ul></div>
                    <div class="dep-block"><h3>hostmakedepends</h3><ul>${depToList(pkg.hostmakedepends)}</ul></div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('pkgContent').innerHTML = html;
}