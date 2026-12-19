const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/euromag.fusion@gmail.com';
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
// Téléphone libre : « + » facultatif au début, chiffres, espaces, points, tirets, parenthèses ; 6 à 15 chiffres
const isValidPhone = (v) => /^\+?[\d\s.()-]+$/.test(v) && /^\d{6,15}$/.test(v.replace(/\D/g, ''));
const REQUEST_TIMEOUT = 30000;
const BUTTON_RESET_DELAY = 3000;

// ==================== DOM CONTENT LOADED ====================
document.addEventListener('DOMContentLoaded', () => {
    initHeroTitle();
    initStageLights();
    initNavOnStage();
    initEventCardsReveal();
    initPastConcerts();
    initContactForm();
    initNewsletterForm();
    initYassirNotes();
    initHeroNextConcert();
    initMarquee();
    initMarqueeVelocity();

    ModalManager.register('videoModal', {
        onOpen: (modal, trigger) => {
            const videoFrame = modal.querySelector('#videoFrame');
            const videoId = getYouTubeId(trigger?.dataset.video);
            if (videoId && videoFrame) {
                videoFrame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
            }
        },
        onClose: (modal) => {
            const videoFrame = modal.querySelector('#videoFrame');
            if (videoFrame) videoFrame.src = '';
        }
    });

    console.log('%c🎭 Bienvenue sur Euromag Fusion!', 'color: #17359A; font-size: 24px; font-weight: bold;');
    console.log('%cSite développé par SL avec ❤️ pour promouvoir la culture algérienne', 'color: #007A66; font-size: 14px;');
});

function getYouTubeId(url) {
    if (!url) return '';
    if (url.includes('watch?v=')) return url.split('watch?v=')[1].split('&')[0];
    if (url.includes('shorts/')) return url.split('shorts/')[1].split('?')[0];
    if (url.includes('youtu.be/')) return url.split('youtu.be/')[1].split('?')[0];
    return url;
}

// ==================== HERO ====================
function initHeroTitle() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;

    const words = heroTitle.textContent.trim().split(' ');
    heroTitle.innerHTML = '';

    words.forEach((word, wordIndex) => {
        // Espace entre les mots (et non une marge) : il disparaît en fin de ligne, le centrage reste juste
        if (wordIndex > 0) heroTitle.append(' ');

        const wordSpan = document.createElement('span');
        wordSpan.className = 'word';

        [...word].forEach((letter, letterIndex) => {
            const letterSpan = document.createElement('span');
            letterSpan.className = 'letter';
            letterSpan.textContent = letter;
            letterSpan.style.transitionDelay = `${wordIndex * 0.1 + letterIndex * 0.05}s`;
            wordSpan.appendChild(letterSpan);
        });

        heroTitle.appendChild(wordSpan);
    });

    setTimeout(() => heroTitle.classList.add('is-revealed'), 300);
}

// Barre de navigation : style « scène » (sombre) tant qu'elle est posée sur le hero
function initNavOnStage() {
    const navbar = document.getElementById('navbar');
    const hero = document.querySelector('.hero');
    if (!navbar || !hero) return;

    const update = () => {
        navbar.classList.toggle('on-stage', hero.getBoundingClientRect().bottom > navbar.offsetHeight);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
}

// Projecteurs de scène : deux faisceaux (or et jade) accrochés en haut du hero.
// Ils visent le pointeur avec chacun leur inertie ; un appui long les resserre.
// Sans souris, ils balaient doucement le titre. Mouvement réduit : immobiles, sur le titre.
function initStageLights() {
    const hero = document.querySelector('.hero');
    const title = hero?.querySelector('.hero-title');
    if (!hero || !title) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const lights = [
        { key: 'gold', sourceX: 0.08, offsetX: -60, ease: 0.09, phase: 0 },
        { key: 'jade', sourceX: 0.9, offsetX: 60, ease: 0.06, phase: Math.PI * 0.8 }
    ].map(light => ({
        ...light,
        el: hero.querySelector(`.stage-light--${light.key}`),
        pool: hero.querySelector(`.stage-pool--${light.key}`),
        aim: null
    }));
    if (lights.some(light => !light.el || !light.pool)) return;

    const SPREAD = { normal: 14, focus: 7 };   // demi-ouverture du faisceau, en degrés
    const POWER = { normal: 0.85, focus: 1 };
    let pointer = null;          // position du pointeur dans le hero
    let lastMove = 0;
    let focus = 0, focusTarget = 0;
    let frame = null;
    let visible = true;

    // Point visé par défaut : le cœur du titre
    const titleTarget = (heroBox) => {
        const box = title.getBoundingClientRect();
        return { x: box.left - heroBox.left + box.width * 0.5, y: box.top - heroBox.top + box.height * 0.55 };
    };

    const render = (time) => {
        frame = null;
        const heroBox = hero.getBoundingClientRect();
        const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
        const home = titleTarget(heroBox);
        const idle = !pointer || time - lastMove > 2500;

        focus += (focusTarget - focus) * 0.12;
        const spread = SPREAD.normal + (SPREAD.focus - SPREAD.normal) * focus;
        const power = POWER.normal + (POWER.focus - POWER.normal) * focus;

        lights.forEach((light) => {
            const source = { x: heroBox.width * light.sourceX, y: navH + 6 };

            let target;
            if (reducedMotion) {
                target = { x: home.x + light.offsetX, y: home.y };
            } else if (idle) {
                // Balayage lent et irrégulier autour du titre
                const t = time / 1000;
                target = {
                    x: home.x + light.offsetX + Math.sin(t * 0.45 + light.phase) * heroBox.width * 0.12,
                    y: home.y + Math.sin(t * 0.7 + light.phase) * 60
                };
            } else {
                target = { x: pointer.x + light.offsetX * (1 - focus), y: pointer.y };
            }

            if (!light.aim || reducedMotion) light.aim = { ...target };
            light.aim.x += (target.x - light.aim.x) * light.ease;
            light.aim.y += (target.y - light.aim.y) * light.ease;

            const dx = light.aim.x - source.x;
            const dy = Math.max(40, light.aim.y - source.y);
            const angle = Math.atan2(dx, dy) * 180 / Math.PI;
            const distance = Math.hypot(dx, dy);

            const el = light.el.style;
            el.setProperty('--sx', `${source.x}px`);
            el.setProperty('--sy', `${source.y}px`);
            el.setProperty('--angle', `${(-angle).toFixed(2)}deg`);
            el.setProperty('--len', `${Math.round(distance * 1.35)}px`);
            el.setProperty('--spread', `${spread.toFixed(2)}deg`);
            el.setProperty('--power', power.toFixed(3));

            const pool = light.pool.style;
            pool.setProperty('--tx', `${light.aim.x}px`);
            pool.setProperty('--ty', `${light.aim.y}px`);
            // La flaque s'élargit avec la distance et se resserre avec le faisceau
            pool.setProperty('--pool-w', `${Math.round(distance * Math.tan(spread * Math.PI / 180) * 2.6 + 120)}px`);
            pool.setProperty('--power', power.toFixed(3));

        });

        if (!reducedMotion && visible && !document.hidden) frame = requestAnimationFrame(render);
    };

    const start = () => {
        if (!frame) frame = requestAnimationFrame(render);
    };

    // Allumage l'un après l'autre, avec un léger grésillement (CSS)
    lights.forEach((light, index) => {
        setTimeout(() => {
            light.el.classList.add('is-on');
            light.pool.classList.add('is-on');
        }, reducedMotion ? 0 : 500 + index * 450);
    });

    if (finePointer && !reducedMotion) {
        hero.addEventListener('pointermove', (e) => {
            const box = hero.getBoundingClientRect();
            pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
            lastMove = performance.now();
            start();
        });
        hero.addEventListener('pointerleave', () => {
            pointer = null;
            focusTarget = 0;
        });
        hero.addEventListener('pointerdown', (e) => {
            // Pas de mise au point sur les liens et boutons : le clic garde son rôle habituel
            if (e.button !== 0 || e.target.closest('a, button')) return;
            focusTarget = 1;
            hero.classList.add('has-focused');
            start();
        });
        window.addEventListener('pointerup', () => { focusTarget = 0; });
    }

    if (reducedMotion) {
        render(0);
        window.addEventListener('resize', () => render(0));
        return;
    }

    // On ne calcule rien quand le hero n'est plus à l'écran ou que l'onglet est caché
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
    }).observe(hero);
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) start();
    });
    start();
}

// Bandeau défilant : s'incline selon la vitesse de défilement, puis se redresse.
function initMarqueeVelocity() {
    const marquee = document.querySelector('.marquee');
    if (!marquee || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const MAX_SKEW = 10; // degrés
    let lastY = window.scrollY;
    let skew = 0;
    let frame = null;

    const tick = () => {
        const y = window.scrollY;
        const target = Math.max(-MAX_SKEW, Math.min(MAX_SKEW, (y - lastY) * 0.8));
        lastY = y;
        // Lissage : on rejoint la cible progressivement
        skew += (target - skew) * 0.2;
        marquee.style.setProperty('--marquee-skew', `${skew.toFixed(2)}deg`);
        frame = Math.abs(skew) > 0.05 || target !== 0 ? requestAnimationFrame(tick) : null;
        if (!frame) marquee.style.setProperty('--marquee-skew', '0deg');
    };

    window.addEventListener('scroll', () => {
        if (!frame) frame = requestAnimationFrame(tick);
    }, { passive: true });
}

// ==================== EVENT CARDS ====================
function initEventCardsReveal() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.events-grid .event-card').forEach((card, index) => {
        card.style.setProperty('--reveal-delay', `${(index % 3) * 0.1}s`);
        card.classList.add('reveal');
        observer.observe(card);
    });
}

// Concerts passés : une scène. Le concert actif est au centre, le suivant prend sa place
// toutes les 3 s et la boucle est sans fin. Après un choix manuel, on laisse 8 s pour lire.
// En attente : souris sur un lien ou un bouton de carte, focus clavier, toucher, hors écran.
// Le bouton pause l'arrête pour de bon. Mouvement réduit : arrêtée au départ.
function initPastConcerts() {
    const section = document.getElementById('passes');
    const track = document.getElementById('passesTrack');
    const dates = document.getElementById('passesDates');
    const controls = section?.querySelector('.events-controls');
    const cards = track ? [...track.querySelectorAll('.event-card')] : [];
    if (!controls || !dates || cards.length < 2) return;

    const STEP_DELAY = 3000;
    const READ_DELAY = 8000;
    const SWIPE_MIN = 40;
    const toggle = controls.querySelector('[data-action="toggle"]');
    let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let active = 0;
    let hovered = false;
    let touching = false;
    let visible = false;
    let timer = null;

    const dateFormat = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    const buttons = cards.map((card, index) => {
        const date = dateFormat.format(new Date(card.querySelector('.event-date').getAttribute('content')));
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'events-date-btn';
        button.setAttribute('aria-label', `${date}, ${card.querySelector('.event-title').textContent.trim()}`);
        const label = document.createElement('span');
        label.textContent = date;
        button.append(label);
        button.addEventListener('click', () => choose(index));
        dates.append(button);
        return button;
    });

    const render = () => {
        const count = cards.length;
        cards.forEach((card, index) => {
            // Chemin le plus court autour de la boucle : il y a toujours des affiches des deux côtés
            let offset = (index - active + count) % count;
            if (offset > count / 2) offset -= count;
            const distance = Math.abs(offset);
            card.style.setProperty('--o', offset);
            card.style.setProperty('--d', Math.min(distance, 3));
            card.classList.toggle('is-active', offset === 0);
            card.classList.toggle('is-far', distance > 2);
            if (offset === 0) card.removeAttribute('aria-hidden');
            else card.setAttribute('aria-hidden', 'true');
            if (offset === 0) buttons[index].setAttribute('aria-current', 'true');
            else buttons[index].removeAttribute('aria-current');
        });
    };

    // Relance le compte à rebours, visible sur la frise
    const schedule = (delay = STEP_DELAY) => {
        clearTimeout(timer);
        buttons.forEach(button => button.classList.remove('is-filling'));
        if (!playing || !visible || hovered || touching || section.querySelector(':focus-visible')) return;

        const button = buttons[active];
        button.style.setProperty('--fill', `${delay}ms`);
        void button.offsetWidth; // redémarre l'animation
        button.classList.add('is-filling');
        timer = setTimeout(() => {
            if (!document.hidden && !document.querySelector('#videoModal[style*="block"]')) {
                active = (active + 1) % cards.length;
                render();
            }
            schedule();
        }, delay);
    };

    const choose = (index) => {
        active = (index + cards.length) % cards.length;
        render();
        schedule(READ_DELAY);
    };

    const renderToggle = () => {
        toggle.setAttribute('aria-label', playing ? 'Arrêter le défilement' : 'Lancer le défilement');
        toggle.querySelector('i').className = playing ? 'fas fa-pause' : 'fas fa-play';
    };

    controls.addEventListener('click', (e) => {
        const action = e.target.closest('[data-action]')?.dataset.action;
        if (action === 'prev') choose(active - 1);
        if (action === 'next') choose(active + 1);
        if (action === 'toggle') {
            playing = !playing;
            renderToggle();
            schedule();
        }
    });

    track.addEventListener('keydown', (e) => {
        const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
        if (!step) return;
        e.preventDefault();
        track.focus(); // le lien qui avait le focus va être masqué
        choose(active + step);
    });

    // Balayage au doigt, ou clic sur une affiche voisine
    let startX = null;
    let swiped = false;
    track.addEventListener('pointerdown', (e) => {
        swiped = false;
        startX = e.clientX;
        if (e.pointerType !== 'mouse') {
            touching = true;
            schedule();
        }
    });
    const release = (e) => {
        if (startX === null) return;
        const distance = e.type === 'pointerup' ? e.clientX - startX : 0;
        startX = null;
        touching = false;
        swiped = Math.abs(distance) >= SWIPE_MIN;
        if (swiped) choose(active + (distance < 0 ? 1 : -1));
        else schedule();
    };
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    track.addEventListener('dragstart', (e) => e.preventDefault());
    track.addEventListener('click', (e) => {
        if (swiped) {
            e.preventDefault();
            e.stopPropagation();
            swiped = false;
            return;
        }
        const index = cards.indexOf(e.target.closest('.event-card'));
        if (index >= 0 && index !== active) choose(index);
    }, true);

    // Seul un vrai mouvement compte : une carte qui glisse sous une souris immobile n'arrête rien
    const setHovered = (value) => {
        if (hovered === value) return;
        hovered = value;
        schedule();
    };
    let lastPointer = '';
    track.addEventListener('pointermove', (e) => {
        const position = `${e.clientX},${e.clientY}`;
        if (position === lastPointer) return;
        lastPointer = position;
        setHovered(e.pointerType === 'mouse' && Boolean(e.target.closest('a, button')));
    });
    track.addEventListener('pointerleave', () => setHovered(false));
    section.addEventListener('focusin', () => schedule());
    section.addEventListener('focusout', () => setTimeout(schedule));

    new IntersectionObserver((entries) => {
        visible = entries[entries.length - 1].isIntersecting;
        schedule();
    }, { threshold: 0.3 }).observe(track);

    track.classList.add('is-stage');
    controls.hidden = false;
    dates.hidden = false;
    render();
    renderToggle();
}

// Affiche une mention sous les cartes dont la billetterie passe par Yassir
function initYassirNotes() {
    document.querySelectorAll('.event-card .reserve-btn').forEach(button => {
        if (!/yassir/i.test(button.getAttribute('href') || '')) return;

        const note = document.createElement('p');
        note.className = 'yassir-note';
        note.textContent = 'La billetterie est disponible sur l’application Yassir';
        button.closest('.event-actions').after(note);
    });
}

// ==================== PROCHAIN CONCERT, STATISTIQUES, BANDEAU ====================
// Données lues dans les cartes de « Prochainement » : rien à mettre à jour
// à la main quand un concert est ajouté ou passe dans les concerts passés.
function getUpcomingConcerts() {
    return [...document.querySelectorAll('#avenir .event-card')].map(card => ({
        title: card.querySelector('.event-title')?.textContent.trim() || '',
        date: card.querySelector('.event-date')?.textContent.replace(/\s+/g, ' ').trim() || '',
        place: card.querySelector('.event-location [itemprop="name"]')?.textContent.trim() || '',
        link: card.querySelector('.read-more-btn')?.getAttribute('href') || '#evenements'
    })).filter(concert => concert.title);
}

// « LILA BORSALI » → « Lila Borsali »
function toTitleCase(text) {
    return text.toLowerCase().replace(/(^|[\s'-])(\p{L})/gu, (match, sep, letter) => sep + letter.toUpperCase());
}

function initHeroNextConcert() {
    const chip = document.getElementById('heroNext');
    const [next] = getUpcomingConcerts();
    if (!chip || !next) return;

    const title = toTitleCase(next.title);
    chip.href = next.link;
    chip.querySelector('.hero-next-title').textContent = title;
    chip.querySelector('.hero-next-meta').textContent = [next.date, next.place].filter(Boolean).join(' · ');
    chip.setAttribute('aria-label', `Prochain concert : ${title}, ${next.date}`);
    chip.hidden = false;
}

function initMarquee() {
    const list = document.getElementById('marqueeList');
    if (!list) return;

    // Les prochaines dates passent en tête du bandeau, mises en valeur
    getUpcomingConcerts().reverse().forEach(concert => {
        const item = document.createElement('li');
        item.className = 'is-date';
        const date = document.createElement('strong');
        date.textContent = concert.date;
        item.append(date, ` ${toTitleCase(concert.title)}`);
        list.prepend(item);
    });

    // Copie du contenu pour une boucle continue (ignorée par les lecteurs d'écran)
    const clone = list.cloneNode(true);
    clone.removeAttribute('id');
    clone.setAttribute('aria-hidden', 'true');
    list.after(clone);
    list.closest('.marquee')?.classList.add('is-ready');
}

// ==================== FORMULAIRES ====================
async function fetchWithRetry(url, options, retries = 2) {
    for (let attempt = 0; ; attempt++) {
        try {
            return await fetch(url, { ...options, signal: AbortSignal.timeout(REQUEST_TIMEOUT) });
        } catch (err) {
            if (attempt >= retries || err.name === 'TimeoutError') throw err;
            await new Promise(resolve => setTimeout(resolve, 2 ** attempt * 1000));
        }
    }
}

async function sendToFormSubmit(fields) {
    const body = new FormData();
    Object.entries({ _captcha: 'true', _next: window.location.href, _template: 'table', ...fields })
        .forEach(([key, value]) => body.append(key, value));

    const response = await fetchWithRetry(FORMSUBMIT_URL, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' }
    });

    if (!response.ok) throw new Error(`Erreur HTTP: ${response.status} ${response.statusText}`);

    const data = await response.json();
    if (!data.success) throw new Error(`Erreur FormSubmit: ${data.message || 'Envoi échoué'}`);
}

function getNetworkErrorMessage(err, fallback) {
    if (err.name === 'TimeoutError') return 'Le délai d\'attente a été dépassé. Vérifiez votre connexion et réessayez.';
    if (err.message.includes('Failed to fetch')) return 'Problème de connexion. Vérifiez votre réseau et réessayez.';
    return fallback;
}

function addFieldValidation(input, isValid, message) {
    if (!input) return;

    const update = () => {
        const value = input.value.trim();
        const invalid = value !== '' && !isValid(value);
        input.classList.toggle('is-invalid', invalid);
        if (invalid) {
            input.setAttribute('aria-invalid', 'true');
            input.title = message;
        } else {
            input.removeAttribute('aria-invalid');
            input.removeAttribute('title');
        }
    };

    input.addEventListener('blur', update);
    input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) update();
    });
}

function bindFormSubmission(form, { validate, getFields, messages }) {
    const button = form.querySelector('button[type="submit"]');
    const label = button.querySelector('span');
    const icon = button.querySelector('i');
    const original = { label: label?.textContent, icon: icon?.className };

    const setButton = (text, iconClass, background = '') => {
        if (label) label.textContent = text;
        if (icon) icon.className = iconClass;
        button.style.background = background;
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        if (formData.get('_gotcha')) return;

        const value = (key) => formData.get(key)?.trim() || '';
        const error = validate(value);
        if (error) {
            showNotification(error, 'error');
            return;
        }

        button.disabled = true;
        button.style.opacity = '0.7';
        setButton(messages.loading, 'fas fa-spinner fa-spin');

        try {
            await sendToFormSubmit(getFields(value));
            setButton(messages.done, 'fas fa-check', 'var(--color-secondary)');
            showNotification(messages.success, 'success');
            form.reset();
        } catch (err) {
            console.error('Erreur formulaire :', err);
            setButton('Erreur', 'fas fa-exclamation-triangle', 'var(--color-accent)');
            showNotification(getNetworkErrorMessage(err, messages.error), 'error');
        } finally {
            button.style.opacity = '';
            setTimeout(() => {
                setButton(original.label, original.icon);
                button.disabled = false;
            }, BUTTON_RESET_DELAY);
        }
    });
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    addFieldValidation(form.querySelector('#nom'), v => v.length >= 2, 'Le nom doit contenir au moins 2 caractères');
    addFieldValidation(form.querySelector('#prenom'), v => v.length >= 2, 'Le prénom doit contenir au moins 2 caractères');
    addFieldValidation(form.querySelector('#email'), v => EMAIL_REGEX.test(v), 'Format d\'email invalide');
    addFieldValidation(form.querySelector('#message'), v => v.length >= 10, 'Le message doit contenir au moins 10 caractères');
    addFieldValidation(form.querySelector('#telephone'), isValidPhone, 'Numéro de téléphone invalide');

    bindFormSubmission(form, {
        validate: (value) => {
            if (['nom', 'prenom', 'email', 'sujet', 'message'].some(key => !value(key))) {
                return 'Veuillez remplir tous les champs obligatoires.';
            }
            if (value('nom').length < 2 || value('prenom').length < 2) {
                return 'Le nom et prénom doivent contenir au moins 2 caractères.';
            }
            if (value('message').length < 10) return 'Le message doit contenir au moins 10 caractères.';
            if (!EMAIL_REGEX.test(value('email'))) return 'Veuillez entrer une adresse email valide.';
            if (value('telephone') && !isValidPhone(value('telephone'))) {
                return 'Veuillez entrer un numéro de téléphone valide (chiffres, avec l\'indicatif hors de France).';
            }
            return null;
        },
        getFields: (value) => ({
            _subject: `Contact Euromag Fusion - ${value('sujet')}`,
            nom: value('nom'),
            prenom: value('prenom'),
            email: value('email'),
            sujet: value('sujet'),
            message: value('message'),
            ...(value('telephone') && { telephone: value('telephone') }),
            type_formulaire: 'contact_general',
            date_envoi: new Date().toLocaleString('fr-FR')
        }),
        messages: {
            loading: 'Envoi en cours...',
            done: 'Envoyé !',
            success: 'Votre message a été envoyé avec succès ! Nous vous recontacterons bientôt.',
            error: 'Une erreur est survenue lors de l\'envoi. Veuillez réessayer.'
        }
    });
}

function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    const emailInput = form.querySelector('input[type="email"]');
    addFieldValidation(emailInput, v => EMAIL_REGEX.test(v), 'Format d\'email invalide');

    bindFormSubmission(form, {
        validate: (value) => {
            if (!EMAIL_REGEX.test(value('email'))) {
                emailInput.focus();
                return value('email') ? 'Veuillez entrer une adresse email valide.' : 'Veuillez entrer votre adresse email.';
            }
            return null;
        },
        getFields: (value) => ({
            _subject: 'Newsletter - Concerts Euromag Fusion',
            email: value('email'),
            type_formulaire: 'newsletter_concerts',
            type_inscription: 'newsletter_concerts',
            interet: 'Concerts et spectacles',
            date_inscription: new Date().toLocaleString('fr-FR')
        }),
        messages: {
            loading: 'Inscription...',
            done: 'Inscrit !',
            success: 'Inscription réussie ! Vous recevrez toutes les actualités de nos concerts.',
            error: 'Une erreur est survenue lors de l\'inscription. Veuillez réessayer.'
        }
    });
}
