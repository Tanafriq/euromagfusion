// =========================================================
// THÈME « AURORA » — animations
// Aurore de fond, halo qui suit le pointeur, ondes sonores en
// canvas qui réagissent au pointeur, cartes 3D, boutons magnétiques.
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    const { reveal, iconize, tilt, magnetic, prettyTitles, reduceMotion, finePointer } = window.Motion;

    iconize();
    prettyTitles('.event-title');

    // ---------- Aurore ----------
    const sky = document.createElement('div');
    sky.className = 'aurora-sky';
    sky.setAttribute('aria-hidden', 'true');
    sky.innerHTML = '<span></span><span></span><span></span>';
    document.body.prepend(sky);

    // ---------- Halo du pointeur ----------
    if (!reduceMotion && finePointer) {
        const halo = document.createElement('div');
        halo.className = 'aurora-cursor';
        halo.setAttribute('aria-hidden', 'true');
        document.body.appendChild(halo);
        let x = innerWidth / 2, y = innerHeight / 2, hx = x, hy = y;
        window.addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; }, { passive: true });
        const follow = () => {
            hx += (x - hx) * 0.12;
            hy += (y - hy) * 0.12;
            halo.style.transform = `translate(${hx}px, ${hy}px)`;
            requestAnimationFrame(follow);
        };
        follow();
    }

    // ---------- Dégradé continu sur les lettres du titre ----------
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const paintLetters = () => {
            heroTitle.style.setProperty('--tw', `${heroTitle.clientWidth}px`);
            heroTitle.querySelectorAll('.letter').forEach(letter => {
                letter.style.setProperty('--lx', letter.offsetLeft);
            });
        };
        paintLetters();
        document.fonts?.ready.then(paintLetters);
        window.addEventListener('resize', paintLetters);
    }

    // ---------- Ondes sonores du hero ----------
    const hero = document.querySelector('.hero');
    if (hero) {
        const shapes = hero.querySelector('.hero-shapes');
        shapes.innerHTML = '';
        const canvas = document.createElement('canvas');
        canvas.className = 'aurora-waves';
        canvas.setAttribute('aria-hidden', 'true');
        shapes.appendChild(canvas);
        startWaves(canvas, hero, reduceMotion);
    }

    // ---------- Cartes 3D ----------
    tilt('.event-card', 12);
    document.querySelectorAll('.event-card').forEach(card => {
        card.addEventListener('pointerenter', () => card.classList.add('is-tilting'));
        card.addEventListener('pointerleave', () => card.classList.remove('is-tilting'));
    });

    magnetic('.cta-button, .submit-btn, .tab-btn, .read-more-btn', 0.3);

    // ---------- Apparitions ----------
    reveal('.section-title, .text-block, .about-visual, .events-tabs, .contact-card, .contact-form, .footer-section');
    reveal('.event-header, .back-btn, .event-details-grid .event-description, .sidebar-card, .program-section h2, .gallery-section h2, .share-section');
    reveal('.program-item', { stagger: 0.1 });
});

// Plusieurs ondes superposées, comme les voix d'un orchestre qui se mêlent.
// Le pointeur augmente l'amplitude autour de lui ; l'animation s'arrête hors écran.
function startWaves(canvas, hero, reduceMotion) {
    const ctx = canvas.getContext('2d');
    const colors = ['#e8b65a', '#f3d39a', '#b9a6ff', '#8e7cff', '#6f5be8'];
    let width = 0, height = 0, dpr = 1;
    let pointerX = 0.5, pointerY = 0.5, energy = 0.3, targetEnergy = 0.3;
    let running = true, t = 0;

    const resize = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = hero.clientWidth;
        height = hero.clientHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    hero.addEventListener('pointermove', e => {
        const rect = hero.getBoundingClientRect();
        pointerX = (e.clientX - rect.left) / rect.width;
        pointerY = (e.clientY - rect.top) / rect.height;
        targetEnergy = 1;
    });
    hero.addEventListener('pointerleave', () => { targetEnergy = 0.3; });

    const draw = () => {
        ctx.clearRect(0, 0, width, height);
        energy += (targetEnergy - energy) * 0.04;
        targetEnergy = Math.max(0.3, targetEnergy * 0.995);

        const mid = height * (0.58 + (pointerY - 0.5) * 0.1);
        colors.forEach((color, i) => {
            ctx.beginPath();
            const phase = t * (0.6 + i * 0.12) + i * 1.3;
            const freq = 0.0035 + i * 0.0009;
            for (let x = 0; x <= width; x += 6) {
                const nx = x / width;
                // Enveloppe : plus d'amplitude près du pointeur
                const focus = Math.exp(-Math.pow((nx - pointerX) * 2.4, 2));
                const amp = height * (0.05 + 0.1 * energy * focus) * (1 - i * 0.08);
                const y = mid
                    + Math.sin(x * freq + phase) * amp
                    + Math.sin(x * freq * 2.7 - phase * 1.4) * amp * 0.35;
                x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.strokeStyle = color;
            ctx.globalAlpha = 0.55 - i * 0.05;
            ctx.lineWidth = 1.6;
            ctx.shadowColor = color;
            ctx.shadowBlur = 16;
            ctx.stroke();
        });
        ctx.globalAlpha = 1;
    };

    if (reduceMotion) {
        draw();
        return;
    }

    new IntersectionObserver(entries => {
        running = entries[0].isIntersecting;
        if (running) requestAnimationFrame(loop);
    }).observe(hero);

    function loop() {
        if (!running || document.hidden) return;
        t += 0.016;
        draw();
        requestAnimationFrame(loop);
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden && running) requestAnimationFrame(loop); });
}
