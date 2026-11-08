// =========================================================
// MOTION BASE — outils d'animation partagés par tous les thèmes.
// Chargé avant design.js. Ne dépend d'aucune bibliothèque.
// =========================================================
(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (!reduceMotion) document.documentElement.classList.add('js-motion');

    // Emojis décoratifs → icônes Font Awesome (rendu homogène sur tous les appareils)
    const ICONS = {
        '📧': 'fa-regular fa-envelope',
        '📱': 'fa-solid fa-phone',
        '📍': 'fa-solid fa-location-dot',
        '📅': 'fa-regular fa-calendar',
        '🎭': 'fa-solid fa-music',
        '🕒': 'fa-regular fa-clock',
        '💰': 'fa-solid fa-ticket',
        '🎫': 'fa-solid fa-ticket'
    };

    function iconize(root = document) {
        root.querySelectorAll('.contact-icon, .info-icon, .meta-item > span:first-child').forEach(el => {
            const icon = ICONS[el.textContent.trim()];
            if (!icon) return;
            el.innerHTML = `<i class="${icon}" aria-hidden="true"></i>`;
        });
    }

    // Apparition au scroll : ajoute data-reveal aux éléments ciblés, puis .is-in quand visibles
    function reveal(selectors, { stagger = 0.08, threshold = 0.15 } = {}) {
        const elements = [];
        document.querySelectorAll(selectors).forEach(el => {
            if (el.hasAttribute('data-reveal')) return;
            el.setAttribute('data-reveal', '');
            elements.push(el);
        });

        // Délai en cascade entre éléments frères
        elements.forEach(el => {
            const siblings = [...el.parentElement.children].filter(c => c.hasAttribute('data-reveal'));
            el.style.setProperty('--d', `${siblings.indexOf(el) * stagger}s`);
        });

        if (reduceMotion || !('IntersectionObserver' in window)) {
            elements.forEach(el => el.classList.add('is-in'));
            return;
        }

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-in');
                observer.unobserve(entry.target);
            });
        }, { threshold, rootMargin: '0px 0px -40px 0px' });

        elements.forEach(el => observer.observe(el));
    }

    // Boucle de scroll unique (rAF) : callback(scrollY, hauteurFenêtre)
    function onScroll(callback) {
        if (reduceMotion) return;
        let ticking = false;
        const run = () => {
            callback(window.scrollY, window.innerHeight);
            ticking = false;
        };
        window.addEventListener('scroll', () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(run);
            }
        }, { passive: true });
        run();
    }

    // Position du pointeur dans un élément → variables CSS --mx / --my (en %)
    function trackPointer(el) {
        if (!el || reduceMotion || !finePointer) return;
        el.addEventListener('pointermove', e => {
            const rect = el.getBoundingClientRect();
            el.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
            el.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
        });
    }

    // Bouton « magnétique » qui suit légèrement le pointeur
    function magnetic(selector, strength = 0.25) {
        if (reduceMotion || !finePointer) return;
        document.querySelectorAll(selector).forEach(el => {
            el.addEventListener('pointermove', e => {
                const rect = el.getBoundingClientRect();
                const x = (e.clientX - rect.left - rect.width / 2) * strength;
                const y = (e.clientY - rect.top - rect.height / 2) * strength;
                el.style.transform = `translate(${x}px, ${y}px)`;
            });
            el.addEventListener('pointerleave', () => { el.style.transform = ''; });
        });
    }

    // Inclinaison 3D d'une carte selon la position du pointeur
    function tilt(selector, max = 8) {
        if (reduceMotion || !finePointer) return;
        document.querySelectorAll(selector).forEach(el => {
            el.addEventListener('pointermove', e => {
                const rect = el.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width - 0.5;
                const py = (e.clientY - rect.top) / rect.height - 0.5;
                el.style.setProperty('--rx', `${(-py * max).toFixed(2)}deg`);
                el.style.setProperty('--ry', `${(px * max).toFixed(2)}deg`);
                el.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
                el.style.setProperty('--my', `${(py + 0.5) * 100}%`);
            });
            el.addEventListener('pointerleave', () => {
                el.style.setProperty('--rx', '0deg');
                el.style.setProperty('--ry', '0deg');
            });
        });
    }

    // Les titres de concerts : texte saisi en majuscules → casse de titre lisible
    function prettyTitles(selector) {
        document.querySelectorAll(selector).forEach(el => {
            el.textContent = el.textContent
                .toLowerCase()
                .replace(/(^|[\s&'-])(\p{L})/gu, (m, sep, ch) => sep + ch.toUpperCase());
        });
    }

    window.Motion = { reduceMotion, finePointer, iconize, reveal, onScroll, trackPointer, magnetic, tilt, prettyTitles };
})();
