/**
 * ============================================================
 * T4n OS — Package Detail Logic (package.js)
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', async () => {
    initI18n();  // ← Apply translations
    
    const params = new URLSearchParams(window.location.search);
    const arch = params.get('arch') || 'x86_64';
    const name = params.get('name');

    if (!name) {
        document.getElementById('pkgContent').innerHTML =
            `<p class="status">${t('pkg.noName')}</p>`;
        return;
    }

    try {
        const packages = await fetchPackages(arch);
        const pkg = packages.find(p => p.name === name);

        if (!pkg) {
            document.getElementById('pkgContent').innerHTML =
                `<p class="status">${t('pkg.notFound', { name: escapeHtml(name), arch: escapeHtml(arch) })}</p>`;
            return;
        }

        renderPackage(pkg, arch);
    } catch (e) {
        document.getElementById('pkgContent').innerHTML =
            `<p class="status">${t('pkg.errorLoad', { error: escapeHtml(e.message) })}</p>`;
    }
});

function renderPackage(pkg, arch) {
    const libc = getLibc(arch);
    const githubLink = `${GITHUB_TEMPLATE_BASE}/${encodeURIComponent(pkg.name)}/template`;
    const gitlabLink = `https://gitlab.com/t4n-pkg/${encodeURIComponent(pkg.name)}`;

    let ver = pkg.version;
    let rev = pkg.revision;
    if (!rev && ver) {
        const parsed = parseVersionRev(ver);
        ver = parsed.version;
        rev = parsed.revision;
    }
    rev = rev || '1';

    const depToList = (arr, label) => {
        if (!arr || !Array.isArray(arr) || arr.length === 0) {
            return `<li class="empty">${t('pkg.noDeps')}</li>`;
        }
        return arr.map(d => `<li>${escapeHtml(d)}</li>`).join('');
    };

    const html = `
        <a href="search.html?arch=${encodeURIComponent(arch)}" class="back-link">
            <i class="ph-bold ph-arrow-left"></i> ${t('pkg.back')}
        </a>
        <div class="pkg-detail">
            <h1>${escapeHtml(pkg.name)}</h1>
            <div class="pkg-arch">${t('pkg.arch')}: <strong>${escapeHtml(arch)}</strong> · ${t('pkg.libc')}: <strong>${libc}</strong></div>

            <div class="pkg-meta">
                <div class="meta-item">
                    <span class="meta-label">${t('pkg.name')}</span>
                    <span class="meta-value">${escapeHtml(pkg.name)}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">${t('pkg.version')}</span>
                    <span class="meta-value">${escapeHtml(ver) || '-'}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">${t('pkg.revision')}</span>
                    <span class="meta-value">${escapeHtml(rev)}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">${t('pkg.libc')}</span>
                    <span class="meta-value"><span class="badge libc-${libc}">${libc}</span></span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">${t('pkg.size')}</span>
                    <span class="meta-value">${formatSize(pkg.size)}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">${t('pkg.category')}</span>
                    <span class="meta-value">${pkg.category ? `<span class="badge cat-${pkg.category}">${pkg.category}</span>` : '-'}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">${t('pkg.maintainer')}</span>
                    <span class="meta-value">${escapeHtml(pkg.maintainer) || '-'}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">${t('pkg.distributor')}</span>
                    <span class="meta-value">${escapeHtml(pkg.distributor) || '-'}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">${t('pkg.license')}</span>
                    <span class="meta-value">${escapeHtml(pkg.license) || '-'}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">${t('pkg.homepage')}</span>
                    <span class="meta-value">${pkg.homepage ? `<a href="${escapeHtml(pkg.homepage)}" target="_blank" rel="noopener">${escapeHtml(pkg.homepage)}</a>` : '-'}</span>
                </div>
            </div>

            <div class="pkg-section">
                <h2>${t('pkg.description')}</h2>
                <p>${escapeHtml(pkg.desc) || t('pkg.noDesc')}</p>
            </div>

            <div class="pkg-section">
                <h2>${t('pkg.sourceMirror')}</h2>
                <div class="source-mirrors">
                    <a href="${escapeHtml(githubLink)}" target="_blank" rel="noopener" class="github-link">
                        <i class="ph-bold ph-github-logo"></i> ${t('pkg.githubTemplate')}
                    </a>
                    <a href="${escapeHtml(gitlabLink)}" target="_blank" rel="noopener" class="github-link">
                        <i class="ph-bold ph-gitlab-logo-simple"></i> ${t('pkg.gitlabMirror')}
                    </a>
                </div>
            </div>

            <div class="pkg-section">
                <h2>${t('pkg.dependencies')}</h2>
                <div class="pkg-deps">
                    <div class="dep-block"><h3>${t('pkg.depends')}</h3><ul>${depToList(pkg.depends)}</ul></div>
                    <div class="dep-block"><h3>${t('pkg.makedepends')}</h3><ul>${depToList(pkg.makedepends)}</ul></div>
                    <div class="dep-block"><h3>${t('pkg.hostmakedepends')}</h3><ul>${depToList(pkg.hostmakedepends)}</ul></div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('pkgContent').innerHTML = html;
}