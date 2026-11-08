// =========================================================
// THÈME « SAHARA » — animations
// Soleil levant, dunes en parallaxe (scroll + pointeur),
// crêtes de dunes entre les sections, sable porté par le vent.
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    const { reveal, iconize, onScroll, prettyTitles, magnetic, reduceMotion, finePointer } = window.Motion;

    iconize();
    prettyTitles('.event-title');

    // ---------- Hero : soleil + 3 dunes ----------
    const hero = document.querySelector('.hero');
    const shapes = hero?.querySelector('.hero-shapes');
    if (shapes) {
        shapes.innerHTML = '';
        const sun = document.createElement('div');
        sun.className = 'sahara-sun';
        shapes.appendChild(sun);

        const layers = [
            { cls: 'sahara-dune--1', color: '#dcae68', peaks: 4, amp: 70, seed: 3 },
            { cls: 'sahara-dune--2', color: '#c99149', peaks: 3, amp: 90, seed: 7 },
            { cls: 'sahara-dune--3', color: getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#efd9b4', peaks: 2, amp: 80, seed: 11 }
        ];
        const dunes = layers.map(layer => {
            // Moins de crêtes sur petit écran : les dunes restent larges et douces
            const peaks = window.innerWidth < 700 ? Math.ceil(layer.peaks / 2) : layer.peaks;
            const svg = duneSVG(layer.color, peaks, layer.amp, layer.seed);
            svg.classList.add('sahara-dune', layer.cls);
            shapes.appendChild(svg);
            return svg;
        });

        // Parallaxe au scroll : chaque couche à sa vitesse
        onScroll(y => {
            if (y > window.innerHeight * 1.3) return;
            sun.style.translate = `0 ${y * 0.45}px`;
            dunes[0].style.translate = `0 ${y * 0.25}px`;
            dunes[1].style.translate = `0 ${y * 0.12}px`;
        });

        // Parallaxe au pointeur : les dunes glissent latéralement
        if (!reduceMotion && finePointer) {
            hero.addEventListener('pointermove', e => {
                const x = e.clientX / window.innerWidth - 0.5;
                dunes[0].style.transform = `translateX(${x * -30}px)`;
                dunes[1].style.transform = `translateX(${x * -16}px)`;
                sun.style.transform = `translateX(${x * 24}px)`;
            });
        }
    }

    // ---------- Crêtes de dunes entre les sections ----------
    const crest = (fill, seed) => {
        const svg = duneSVG(fill, 3, 50, seed, 120);
        svg.classList.add('sahara-crest');
        return svg;
    };
    const css = getComputedStyle(document.documentElement);
    document.getElementById('evenements')?.before(crest(css.getPropertyValue('--bg-alt').trim(), 5));
    document.getElementById('contact')?.before(crest(css.getPropertyValue('--bg').trim(), 9));
    document.querySelector('.footer')?.before(crest(css.getPropertyValue('--footer-bg').trim(), 13));

    // ---------- Sable : chaque grain part d'une hauteur différente ----------
    const particles = document.getElementById('particles');
    if (particles && !reduceMotion) {
        new MutationObserver(list => {
            list.forEach(m => m.addedNodes.forEach(node => {
                if (node.nodeType === 1) node.style.setProperty('--y', (Math.random() * 100).toFixed(1));
            }));
        }).observe(particles, { childList: true });
    }

    // ---------- Apparitions ----------
    reveal('.section-title, .text-block, .about-visual, .events-tabs, .contact-card, .contact-form, .footer-section');
    reveal('.event-header, .back-btn, .event-details-grid .event-description, .sidebar-card, .program-section h2, .gallery-section h2, .share-section');
    reveal('.program-item', { stagger: 0.12 });

    magnetic('.cta-button, .submit-btn', 0.25);
});

// Silhouette de dunes en SVG : courbes douces passant par des crêtes pseudo-aléatoires
function duneSVG(fill, peaks, amp, seed, height = 320) {
    const ns = 'http://www.w3.org/2000/svg';
    const width = 1440;
    let s = seed;
    const rand = () => {
        s = (s * 9301 + 49297) % 233280;
        return s / 233280;
    };

    const base = height * 0.55;
    const step = width / (peaks * 2);
    const points = [];
    for (let i = 0; i <= peaks * 2; i++) {
        const isCrest = i % 2 === 1;
        const y = isCrest ? base - amp * (0.6 + rand() * 0.6) : base + amp * 0.2 * rand();
        points.push([i * step + (rand() - 0.5) * step * 0.4, y]);
    }
    points[0][0] = 0;
    points[points.length - 1][0] = width;

    let d = `M0 ${height} L0 ${points[0][1].toFixed(1)}`;
    for (let i = 1; i < points.length; i++) {
        const [x0, y0] = points[i - 1];
        const [x1, y1] = points[i];
        const cx = (x0 + x1) / 2;
        // Côté au vent en pente douce, côté sous le vent plus raide
        d += ` C${(cx + step * 0.15).toFixed(1)} ${y0.toFixed(1)} ${(cx - step * 0.05).toFixed(1)} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    }
    d += ` L${width} ${height} Z`;

    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', fill);
    svg.appendChild(path);
    return svg;
}
