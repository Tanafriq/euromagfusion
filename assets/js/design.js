// =========================================================
// THÈME « CASBAH » — animations
// Étoile de zellige tracée au chargement, ciel étoilé,
// halo de lanterne, frises, apparitions en arche.
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    const { reveal, iconize, onScroll, trackPointer, prettyTitles, reduceMotion } = window.Motion;

    iconize();
    prettyTitles('.event-title');

    // ---------- Hero ----------
    const hero = document.querySelector('.hero');
    if (hero) {
        const shapes = hero.querySelector('.hero-shapes');
        shapes.innerHTML = '';
        shapes.appendChild(buildStar());

        // Ciel étoilé
        for (let i = 0; i < 40; i++) {
            const dot = document.createElement('span');
            dot.className = 'casbah-twinkle';
            dot.style.left = `${Math.random() * 100}%`;
            dot.style.top = `${Math.random() * 70}%`;
            dot.style.setProperty('--delay', `${(Math.random() * 3).toFixed(2)}s`);
            shapes.appendChild(dot);
        }

        const hint = document.createElement('span');
        hint.className = 'casbah-scroll';
        hero.appendChild(hint);

        trackPointer(hero);

        // Parallaxe : l'arche descend doucement, l'étoile tourne avec le scroll
        const arch = hero.querySelector('.hero-bg');
        const star = hero.querySelector('.casbah-star');
        onScroll(y => {
            if (y > window.innerHeight * 1.2) return;
            arch.style.transform = `translateY(${y * 0.12}px)`;
            star.style.translate = `0 ${y * -0.2}px`;
        });
    }

    // ---------- Frises de zellige entre les sections ----------
    document.querySelectorAll('#apropos, #evenements, #contact, .footer').forEach(section => {
        const band = document.createElement('div');
        band.className = 'zellige-band';
        band.setAttribute('aria-hidden', 'true');
        section.before(band);
    });

    // ---------- Apparitions ----------
    reveal('.section-title, .text-block, .about-visual, .events-tabs, .contact-card, .contact-form, .footer-section');
    reveal('.event-header, .back-btn, .event-description, .sidebar-card, .program-section h2, .gallery-section h2, .share-section');

    // Programme (généré par script-event-details.js) : les étapes arrivent une à une
    reveal('.program-item', { stagger: 0.12 });

    if (reduceMotion) return;

    // Lettres du titre de la page concert
    const eventTitle = document.getElementById('eventTitle');
    if (eventTitle) {
        eventTitle.animate(
            [{ opacity: 0, letterSpacing: '0.3em', filter: 'blur(10px)' }, { opacity: 1, letterSpacing: '0.01em', filter: 'blur(0)' }],
            { duration: 1400, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
    }
});

// Étoile à huit branches (khatam) entourée de cercles concentriques, en SVG.
function buildStar() {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 200 200');
    svg.setAttribute('class', 'casbah-star');
    svg.setAttribute('aria-hidden', 'true');

    const starPoints = (R, r) => Array.from({ length: 16 }, (_, k) => {
        const radius = k % 2 === 0 ? R : r;
        const angle = (k * 22.5 - 90) * Math.PI / 180;
        return `${(100 + radius * Math.cos(angle)).toFixed(2)},${(100 + radius * Math.sin(angle)).toFixed(2)}`;
    }).join(' ');

    const shapes = [
        ['circle', { cx: 100, cy: 100, r: 96 }],
        ['circle', { cx: 100, cy: 100, r: 90 }],
        ['polygon', { points: starPoints(88, 67.4) }],
        ['polygon', { points: starPoints(64, 49) }],
        ['circle', { cx: 100, cy: 100, r: 40 }],
        ['polygon', { points: starPoints(38, 29.1) }],
        ['circle', { cx: 100, cy: 100, r: 12 }]
    ];

    // Rayons entre les deux étoiles
    let rays = '';
    for (let k = 0; k < 16; k++) {
        const a = (k * 22.5 - 90) * Math.PI / 180;
        rays += `M${(100 + 40 * Math.cos(a)).toFixed(2)} ${(100 + 40 * Math.sin(a)).toFixed(2)}L${(100 + 64 * Math.cos(a)).toFixed(2)} ${(100 + 64 * Math.sin(a)).toFixed(2)}`;
    }
    shapes.push(['path', { d: rays }]);

    shapes.forEach(([tag, attrs], i) => {
        const el = document.createElementNS(ns, tag);
        Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
        // Longueur normalisée à 100 pour l'effet « dessin » (stroke-dasharray: 100)
        el.setAttribute('pathLength', '100');
        el.style.setProperty('--len', '100');
        el.style.setProperty('--delay', `${0.2 + i * 0.25}s`);
        svg.appendChild(el);
    });

    return svg;
}
