const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/euromag.fusion@gmail.com';
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
// Téléphone libre : « + » facultatif au début, chiffres, espaces, points, tirets, parenthèses ; 6 à 15 chiffres
const isValidPhone = (v) => /^\+?[\d\s.()-]+$/.test(v) && /^\d{6,15}$/.test(v.replace(/\D/g, ''));
const REQUEST_TIMEOUT = 30000;
const BUTTON_RESET_DELAY = 3000;

// ==================== DOM CONTENT LOADED ====================
document.addEventListener('DOMContentLoaded', () => {
    initHeroTitle();
    initEventCardsReveal();
    initPastConcerts();
    initContactForm();
    initNewsletterForm();
    initYassirNotes();
    initHeroNextConcert();
    initMarquee();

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

    console.log('%c🎭 Bienvenue sur Euromag Fusion!', 'color: #15025D; font-size: 24px; font-weight: bold;');
    console.log('%cSite développé par SL avec ❤️ pour promouvoir la culture algérienne', 'color: #15025D; font-size: 14px;');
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

// Concerts passés : une seule ligne qui avance d'une carte toutes les 2,5 s.
// Elle continue quand la souris est sur la ligne, et n'attend que si elle est sur un lien
// ou un bouton de carte (pour pouvoir cliquer), au focus clavier, au toucher et hors écran ;
// le bouton pause l'arrête pour de bon. Mouvement réduit : arrêtée au départ.
function initPastConcerts() {
    const section = document.getElementById('passes');
    const track = document.getElementById('passesTrack');
    const controls = section?.querySelector('.events-controls');
    if (!track || !controls) return;

    const STEP_DELAY = 2500;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const toggle = controls.querySelector('[data-action="toggle"]');
    let playing = !reducedMotion.matches;
    let hovered = false;
    let visible = false;
    let timer = null;

    const isScrollable = () => track.scrollWidth - track.clientWidth > 4;

    const move = (direction) => {
        const cards = track.querySelectorAll('.event-card');
        const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth;
        const max = track.scrollWidth - track.clientWidth;
        let left = track.scrollLeft + direction * step;
        // Aux extrémités, on repart de l'autre bout de la ligne
        if (direction > 0 && track.scrollLeft >= max - 4) left = 0;
        if (direction < 0 && track.scrollLeft <= 4) left = max;
        track.scrollTo({ left, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    };

    // Relance le compte à rebours à chaque changement d'état ou action manuelle
    const schedule = () => {
        clearInterval(timer);
        const focused = section.querySelector(':focus-visible');
        if (playing && visible && !hovered && !focused && isScrollable()) {
            timer = setInterval(() => {
                if (!document.hidden && !document.querySelector('#videoModal[style*="block"]')) move(1);
            }, STEP_DELAY);
        }
    };

    const renderToggle = () => {
        toggle.setAttribute('aria-label', playing ? 'Arrêter le défilement' : 'Lancer le défilement');
        toggle.querySelector('i').className = playing ? 'fas fa-pause' : 'fas fa-play';
    };

    controls.addEventListener('click', (e) => {
        const action = e.target.closest('[data-action]')?.dataset.action;
        if (!action) return;
        if (action === 'toggle') {
            playing = !playing;
            renderToggle();
        } else {
            move(action === 'next' ? 1 : -1);
        }
        schedule();
    });

    const setHovered = (value) => {
        if (hovered === value) return;
        hovered = value;
        schedule();
    };
    // Seul un vrai mouvement compte : une carte qui glisse sous une souris immobile n'arrête rien
    let lastPointer = '';
    track.addEventListener('pointermove', (e) => {
        const position = `${e.clientX},${e.clientY}`;
        if (position === lastPointer) return;
        lastPointer = position;
        setHovered(e.pointerType === 'mouse' && Boolean(e.target.closest('a, button')));
    });
    track.addEventListener('pointerleave', () => setHovered(false));
    section.addEventListener('focusin', schedule);
    section.addEventListener('focusout', () => setTimeout(schedule));
    track.addEventListener('touchstart', () => clearInterval(timer), { passive: true });
    track.addEventListener('touchend', schedule, { passive: true });
    track.addEventListener('touchcancel', schedule, { passive: true });

    new IntersectionObserver((entries) => {
        visible = entries[entries.length - 1].isIntersecting;
        schedule();
    }, { threshold: 0.3 }).observe(track);

    // Flèches et pause inutiles si toutes les cartes tiennent à l'écran
    new ResizeObserver(() => {
        controls.hidden = !isScrollable();
        schedule();
    }).observe(track);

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
            setButton('Erreur', 'fas fa-exclamation-triangle', 'var(--color-danger)');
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
