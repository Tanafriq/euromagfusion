// =========================================================
// THÈME « RAÏ NÉON » — animations
// Néons qui s'allument et grésillent, égaliseur, bandeaux
// défilants des artistes, cartes inclinables.
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    const { reveal, iconize, tilt, magnetic, reduceMotion } = window.Motion;

    iconize();

    // ---------- Titre néon ----------
    const title = document.querySelector('.hero-title');
    if (title) {
        const letters = [...title.querySelectorAll('.letter')];
        // script.js règle un délai de transition par lettre : on le reprend pour l'allumage
        letters.forEach((letter, i) => {
            letter.style.animationDelay = `${0.3 + i * 0.07}s`;
        });

        if (!reduceMotion) {
            setTimeout(() => {
                title.classList.add('lit');
                // Grésillement aléatoire d'une lettre toutes les 2 à 4 s
                const flicker = () => {
                    const letter = letters[Math.floor(Math.random() * letters.length)];
                    letter.classList.add('flicker');
                    setTimeout(() => letter.classList.remove('flicker'), 900);
                    setTimeout(flicker, 2000 + Math.random() * 2000);
                };
                flicker();
            }, 0.3 * 1000 + letters.length * 70 + 1500);
        }
    }

    // ---------- Égaliseur ----------
    const shapes = document.querySelector('.hero-shapes');
    if (shapes) {
        shapes.innerHTML = '';
        const eq = document.createElement('div');
        eq.className = 'rai-eq';
        eq.setAttribute('aria-hidden', 'true');
        const bars = window.innerWidth < 768 ? 28 : 64;
        for (let i = 0; i < bars; i++) {
            const bar = document.createElement('span');
            // Plus haut au centre, comme un spectre audio
            const center = 1 - Math.abs(i / (bars - 1) - 0.5) * 1.4;
            bar.style.setProperty('--max', (0.35 + Math.random() * 0.6 * center).toFixed(2));
            bar.style.setProperty('--min', (0.04 + Math.random() * 0.12).toFixed(2));
            bar.style.setProperty('--t', `${(0.35 + Math.random() * 0.6).toFixed(2)}s`);
            bar.style.setProperty('--delay', `${(-Math.random()).toFixed(2)}s`);
            eq.appendChild(bar);
        }
        shapes.appendChild(eq);
    }

    // ---------- Bandeaux défilants avec les noms d'artistes ----------
    const artists = new Set();
    document.querySelectorAll('.event-title').forEach(el => {
        el.textContent.split('&').forEach(name => {
            const clean = name.trim().toLowerCase();
            if (clean) artists.add(clean);
        });
    });
    if (artists.size) {
        const words = [...artists];
        const makeMarquee = (list, alt) => {
            const band = document.createElement('div');
            band.className = `rai-marquee${alt ? ' rai-marquee--alt' : ''}`;
            band.setAttribute('aria-hidden', 'true');
            const track = document.createElement('div');
            track.className = 'rai-marquee-track';
            // Contenu doublé pour une boucle sans couture (translateX -50 %)
            [...list, ...list].forEach(word => {
                const span = document.createElement('span');
                span.textContent = word;
                track.appendChild(span);
            });
            band.appendChild(track);
            return band;
        };
        document.getElementById('apropos')?.before(makeMarquee(words, false));
        document.getElementById('contact')?.before(makeMarquee(['raï', 'chaâbi', 'andalou', 'gnaoua', 'kabyle', 'staïfi', 'malouf', 'fusion'], true));
    }

    // ---------- Apparitions et interactions ----------
    reveal('.section-title, .text-block, .about-visual, .events-tabs, .contact-card, .contact-form, .footer-section');
    reveal('.event-header, .back-btn, .event-details-grid .event-description, .sidebar-card, .program-section h2, .gallery-section h2, .share-section');
    reveal('.program-item', { stagger: 0.1 });

    tilt('.event-card', 10);
    magnetic('.cta-button, .submit-btn', 0.3);
});
