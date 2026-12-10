// ===== PAGE 404 =====

const FACT_CHANGE_INTERVAL = 8000;

const funFacts = [
    "L'erreur 404 tire son nom du bureau 404 au CERN où était hébergé le premier serveur web !",
    "Le premier site web a été créé en 1990 par Tim Berners-Lee au CERN.",
    "Il existe plus de 1,8 milliard de sites web actifs dans le monde aujourd'hui.",
    "La première page 404 personnalisée a été créée en 1993 par le navigateur Mosaic.",
    "Google traite plus de 8,5 milliards de recherches par jour à travers le monde.",
    "Le World Wide Web compte plus de 60 trilliards de pages web indexées.",
    "La musique algérienne traditionnelle utilise des gammes modales uniques au monde.",
    "L'Algérie possède 7 sites classés au patrimoine mondial de l'UNESCO.",
    "Le couscous algérien est inscrit au patrimoine immatériel de l'humanité depuis 2020.",
    "Les pages 404 les plus créatives peuvent réduire le taux de rebond de 50%.",
    "Le code d'erreur 404 fait partie de la famille des erreurs 4xx (erreurs client).",
    "Tim Berners-Lee n'a jamais breveté le World Wide Web, le gardant libre pour tous.",
    "La culture berbère algérienne remonte à plus de 4000 ans d'histoire.",
    "L'algorithme PageRank de Google tire son nom de Larry Page, l'un des fondateurs."
];

// ===== ROTATION DES ANECDOTES =====
function showNextFact(factElement) {
    const currentIndex = funFacts.indexOf(factElement.textContent);
    const nextIndex = (currentIndex + 1) % funFacts.length;

    factElement.style.opacity = '0';
    setTimeout(() => {
        factElement.textContent = funFacts[nextIndex];
        factElement.style.opacity = '1';
    }, 400);
}

// ===== RACCOURCIS CLAVIER =====
function initKeyboardShortcuts(factElement) {
    document.addEventListener('keydown', (e) => {
        const isTyping = ['INPUT', 'TEXTAREA'].includes(e.target.tagName) || e.target.isContentEditable;
        if (isTyping || e.ctrlKey || e.metaKey || e.altKey) return;

        switch (e.key) {
            case 'h':
                window.location.href = 'index.html';
                break;
            case 'c':
                window.location.href = 'index.html#contact';
                break;
            case 'r':
                if (factElement) showNextFact(factElement);
                break;
        }
    });
}

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', () => {
    const factElement = document.getElementById('randomFact');
    const currentYear = document.getElementById('current-year');

    if (currentYear) currentYear.textContent = new Date().getFullYear();

    if (factElement) {
        setInterval(() => showNextFact(factElement), FACT_CHANGE_INTERVAL);
    }

    initKeyboardShortcuts(factElement);

    console.log('%c🎭 Bienvenue sur Euromag Fusion!', 'color: #1e1a4d; font-size: 24px; font-weight: bold;');
    console.log('%cSite développé par SL avec ❤️ pour promouvoir la culture algérienne', 'color: #8a6406; font-size: 14px;');
});
