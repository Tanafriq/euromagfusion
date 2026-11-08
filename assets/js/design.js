// =========================================================
// THÈME « AFFICHE » — animations
// Titre à chasse variable piloté par le scroll, œuvre
// « Résonance concentrique » animée d'ondes, affiches placardées,
// mot-symbole géant en pied de page.
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    const { reveal, iconize, onScroll, reduceMotion } = window.Motion;

    iconize();

    // ---------- Hero : l'œuvre et ses ondes ----------
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        const art = document.createElement('div');
        art.className = 'affiche-art';
        art.setAttribute('role', 'img');
        art.setAttribute('aria-label', 'Affiche « Résonance concentrique » : deux systèmes d’ondes, vert pour Alger et rouge pour Paris, qui se rencontrent');
        // Pôles de l'œuvre (en % de l'image) : Alger en vert, Paris en rouge
        [['35%', '38%', '#006233', 0], ['67.5%', '66.5%', '#d21034', 1.2], ['35%', '38%', '#006233', 2.4]].forEach(([x, y, c, delay]) => {
            const wave = document.createElement('span');
            wave.className = 'affiche-wave';
            wave.style.left = x;
            wave.style.top = y;
            wave.style.setProperty('--c', c);
            wave.style.setProperty('--delay', `${delay}s`);
            art.appendChild(wave);
        });
        heroContent.appendChild(art);

        // Le titre s'élargit en descendant, et l'affiche pivote doucement
        const title = heroContent.querySelector('.hero-title');
        onScroll((y, vh) => {
            const p = Math.min(1, y / (vh * 0.8));
            title.style.setProperty('--wdth', `${62 + p * 38}%`);
            art.style.translate = `0 ${y * -0.15}px`;
            art.style.rotate = `${p * -4}deg`;
        });
    }

    // ---------- Affiches placardées de travers ----------
    document.querySelectorAll('.event-card').forEach((card, i) => {
        const angles = [-2.2, 1.6, -1, 2, -1.6, 1.1, -2.6, 1.8];
        card.style.setProperty('--rot', `${angles[i % angles.length]}deg`);
    });

    // ---------- Mot-symbole du pied de page ----------
    const footerContainer = document.querySelector('.footer .container');
    if (footerContainer) {
        const mark = document.createElement('div');
        mark.className = 'affiche-wordmark';
        mark.setAttribute('aria-hidden', 'true');
        mark.innerHTML = 'Euromag <span>Fusion</span>';
        footerContainer.prepend(mark);

        if (reduceMotion) {
            mark.classList.add('is-in');
        } else {
            new IntersectionObserver((entries, obs) => {
                if (entries[0].isIntersecting) {
                    mark.classList.add('is-in');
                    obs.disconnect();
                }
            }, { threshold: 0.4 }).observe(mark);
        }
    }

    // ---------- Titre de la page concert : la chasse s'élargit ----------
    const eventTitle = document.getElementById('eventTitle');
    if (eventTitle) requestAnimationFrame(() => setTimeout(() => eventTitle.classList.add('is-stretched'), 150));

    // ---------- Apparitions ----------
    reveal('.section-title, .text-block, .about-visual, .events-tabs, .contact-card, .contact-form, .footer-section');
    reveal('.back-btn, .event-details-grid .event-description, .sidebar-card, .program-section h2, .gallery-section h2, .share-section');
    reveal('.program-item', { stagger: 0.1 });
});
