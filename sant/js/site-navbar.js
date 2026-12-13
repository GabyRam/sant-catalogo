var navbarScript = document.currentScript;
var siteRoot = new URL('../', navbarScript.src);
var navbarMount = document.querySelector('[data-sant-navbar]');

if (!navbarMount) {
    throw new Error('No se encontró el contenedor de navegación SANT.');
}

function siteUrl(path) {
    return new URL(path, siteRoot).href;
}

var catalogLinks = {
    altas: [
        ['Chamarras', 'catalogo/chamarras.html'],
        ['Crop Tops', 'catalogo/crop-tops.html'],
        ['Playeras', 'catalogo/playeras.html'],
        ['Tops', 'catalogo/tops.html']
    ],
    bajas: [
        ['Bikers', 'catalogo/bikers.html'],
        ['Calcetas', 'catalogo/calcetas.html'],
        ['Faldas', 'catalogo/falda-teniss.html'],
        ['Leggings', 'catalogo/leggings.html'],
        ['Shorts', 'catalogo/shorts.html']
    ]
};

function renderMenuLinks(category) {
    return catalogLinks[category].map(function(item) {
        return '<a href="' + siteUrl(item[1]) + '">' + item[0] + '</a>';
    }).join('');
}

function renderMobileLinks(category) {
    return catalogLinks[category].map(function(item) {
        return '<li><a href="' + siteUrl(item[1]) + '" onclick="toggleMobileMenu()">' + item[0] + '</a></li>';
    }).join('');
}

navbarMount.outerHTML = `
    <header class="sant-header" id="santHeader">
        <div class="sant-header-inner">
            <a class="navbar-brand" href="${siteUrl('index.html')}">
                <img src="${siteUrl('images/logos/LOGO SANT_BLACK.png')}" alt="SANT Activewear" class="logo-img">
            </a>
            <ul class="sant-nav-desktop" id="santNavDesktop">
                <li class="sant-nav-item">
                    <a href="${siteUrl('nueva-coleccion.html')}" class="sant-nav-link nav-nueva-coleccion">&#10022; Lo nuevo &#10022;</a>
                </li>
                <li class="sant-nav-item" id="nav-item-altas"
                    onmouseenter="abrirMega('altas')" onmouseleave="cerrarMega('altas')">
                    <button class="sant-nav-link" aria-haspopup="true" aria-expanded="false" id="nav-btn-altas">
                        Partes altas
                        <span class="sant-nav-arrow" aria-hidden="true">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                <path d="M6 9l6 6 6-6"/>
                            </svg>
                        </span>
                    </button>
                </li>
                <li class="sant-nav-item" id="nav-item-bajas"
                    onmouseenter="abrirMega('bajas')" onmouseleave="cerrarMega('bajas')">
                    <button class="sant-nav-link" aria-haspopup="true" aria-expanded="false" id="nav-btn-bajas">
                        Partes bajas
                        <span class="sant-nav-arrow" aria-hidden="true">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                <path d="M6 9l6 6 6-6"/>
                            </svg>
                        </span>
                    </button>
                </li>
                <li class="sant-nav-item">
                    <a href="${siteUrl('catalogo/jumper.html')}" class="sant-nav-link">Conjuntos</a>
                </li>
            </ul>
            <div class="sant-nav-right">
                <button class="carrito-navbar-btn" onclick="toggleCarrito()" aria-label="Abrir carrito">
                    <img src="${siteUrl('images/carrito.png')}" alt="Carrito">
                    <span class="carrito-badge" id="carritoBadge">0</span>
                </button>
                <button class="sant-hamburger" id="santHamburger" aria-label="Abrir menu"
                    aria-expanded="false" aria-controls="santMobileMenu" onclick="toggleMobileMenu()">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="3" y1="6" x2="21" y2="6"/>
                        <line x1="3" y1="12" x2="21" y2="12"/>
                        <line x1="3" y1="18" x2="21" y2="18"/>
                    </svg>
                </button>
            </div>
        </div>
    </header>
    <div class="sant-mega" id="mega-altas"
        onmouseenter="mantenerMega('altas')" onmouseleave="cerrarMega('altas')">
        <div class="sant-mega-inner">
            <div class="sant-mega-foto-wrap">
                <img class="sant-mega-foto" src="${siteUrl('images/tops/top-rosa-claro.jpg')}" alt="Partes altas">
            </div>
            <div class="sant-mega-divider"></div>
            <div class="sant-mega-links">
                <p class="sant-mega-label">Partes altas</p>
                ${renderMenuLinks('altas')}
            </div>
        </div>
    </div>
    <div class="sant-mega" id="mega-bajas"
        onmouseenter="mantenerMega('bajas')" onmouseleave="cerrarMega('bajas')">
        <div class="sant-mega-inner">
            <div class="sant-mega-foto-wrap">
                <img class="sant-mega-foto" src="${siteUrl('images/leggings/legging-negro-V.jpg')}" alt="Partes bajas">
            </div>
            <div class="sant-mega-divider"></div>
            <div class="sant-mega-links">
                <p class="sant-mega-label">Partes bajas</p>
                ${renderMenuLinks('bajas')}
            </div>
        </div>
    </div>
    <div class="sant-mobile-backdrop" id="santMobileBackdrop" onclick="toggleMobileMenu()"></div>
    <nav class="sant-mobile-menu" id="santMobileMenu" aria-label="Navegación principal" role="navigation">
        <div class="sant-mobile-header">
            <img src="${siteUrl('images/logos/LOGO SANT_BLACK.png')}" alt="SANT Activewear" class="sant-mobile-logo">
            <button class="sant-mobile-close" aria-label="Cerrar menu" onclick="toggleMobileMenu()">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            </button>
        </div>
        <ul class="sant-mobile-nav">
            <li>
                <a href="${siteUrl('nueva-coleccion.html')}" class="sant-mobile-nav-btn nav-nueva-coleccion"
                    onclick="toggleMobileMenu()">&#10022; Lo nuevo &#10022;</a>
            </li>
            <li>
                <button class="sant-mobile-nav-btn" id="mob-btn-altas" onclick="toggleMobileSub('altas')"
                    aria-expanded="false" aria-controls="mob-sub-altas">
                    Partes altas
                    <span class="sant-mobile-arrow" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <path d="M6 9l6 6 6-6"/>
                        </svg>
                    </span>
                </button>
                <div class="sant-mobile-sub" id="mob-sub-altas"><ul>${renderMobileLinks('altas')}</ul></div>
            </li>
            <li>
                <button class="sant-mobile-nav-btn" id="mob-btn-bajas" onclick="toggleMobileSub('bajas')"
                    aria-expanded="false" aria-controls="mob-sub-bajas">
                    Partes bajas
                    <span class="sant-mobile-arrow" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <path d="M6 9l6 6 6-6"/>
                        </svg>
                    </span>
                </button>
                <div class="sant-mobile-sub" id="mob-sub-bajas"><ul>${renderMobileLinks('bajas')}</ul></div>
            </li>
            <li>
                <a href="${siteUrl('catalogo/jumper.html')}" class="sant-mobile-nav-btn"
                    onclick="toggleMobileMenu()">Conjuntos</a>
            </li>
        </ul>
    </nav>
`;

var sharedHeader = document.getElementById('santHeader');
function actualizarNavbarCompartido() {
    sharedHeader.classList.toggle('shrink', window.scrollY > 40);
}

window.addEventListener('scroll', actualizarNavbarCompartido);
actualizarNavbarCompartido();
