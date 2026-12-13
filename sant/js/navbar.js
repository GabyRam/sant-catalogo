/* ══════════════════════════════════════════════════════════════
   navbar.js  —  Megamenú desktop (hover) + Menú móvil (drawer)
   ══════════════════════════════════════════════════════════════ */

/* ── Timers de hover para evitar parpadeos ── */
var _megaTimers = {};

function abrirMega(id) {
    // Cancelar cierre pendiente de ESTE megamenú
    clearTimeout(_megaTimers[id]);

    // Cerrar TODOS los otros megamenús primero
    document.querySelectorAll('.sant-mega').forEach(function(el) {
        var otherId = el.id.replace('mega-', '');
        if (otherId !== id) {
            el.style.display = 'none';
            var otherBtn = document.getElementById('nav-btn-' + otherId);
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
    });

    // Mostrar el actual
    var mega = document.getElementById('mega-' + id);
    var btn  = document.getElementById('nav-btn-' + id);
    if (mega) mega.style.display = 'block';
    if (btn)  btn.setAttribute('aria-expanded', 'true');
}

function cerrarMega(id) {
    // Retraso pequeño para que el mouse pueda entrar al panel sin que se cierre
    _megaTimers[id] = setTimeout(function() {
        var mega = document.getElementById('mega-' + id);
        var btn  = document.getElementById('nav-btn-' + id);
        if (mega) mega.style.display = 'none';
        if (btn)  btn.setAttribute('aria-expanded', 'false');
    }, 90);
}

function mantenerMega(id) {
    clearTimeout(_megaTimers[id]);
}

/* Cierra todos los megamenús al presionar Escape */
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.sant-mega').forEach(function(el) {
            el.style.display = 'none';
        });
        document.querySelectorAll('.sant-nav-link[aria-expanded]').forEach(function(btn) {
            btn.setAttribute('aria-expanded', 'false');
        });
    }
});

/* ══════════════════════════════════════
   MENÚ MÓVIL (drawer)
   ══════════════════════════════════════ */
function toggleMobileMenu() {
    var menu     = document.getElementById('santMobileMenu');
    var backdrop = document.getElementById('santMobileBackdrop');
    var hamburger = document.getElementById('santHamburger');
    if (!menu) return;

    var isOpen = menu.classList.contains('open');

    if (isOpen) {
        menu.classList.remove('open');
        backdrop.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    } else {
        menu.classList.add('open');
        backdrop.classList.add('open');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';   /* evita scroll del fondo */
    }
}

/* ── Sub-paneles en móvil ── */
function toggleMobileSub(id) {
    var sub = document.getElementById('mob-sub-' + id);
    var btn = document.getElementById('mob-btn-' + id);
    if (!sub) return;

    var abierto = sub.classList.contains('abierto');

    /* Cerrar los demás */
    document.querySelectorAll('.sant-mobile-sub').forEach(function(el) {
        el.classList.remove('abierto');
    });
    document.querySelectorAll('.sant-mobile-nav-btn[id^="mob-btn-"]').forEach(function(b) {
        b.classList.remove('abierto');
        b.setAttribute('aria-expanded', 'false');
    });

    /* Si estaba cerrado, abrir */
    if (!abierto) {
        sub.classList.add('abierto');
        btn.classList.add('abierto');
        btn.setAttribute('aria-expanded', 'true');
    }
}
