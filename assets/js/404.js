// ===== PAGE 404 =====
// Le thème, l'année du pied de page et les effets communs viennent de common.js.

const FACT_CHANGE_INTERVAL = 8000;

const funFacts = [
    "L'erreur 404 tire son nom du bureau 404 au CERN où était hébergé le premier serveur web !",
    "Le premier site web a été créé en 1990 par Tim Berners-Lee au CERN.",
    "La musique algérienne traditionnelle utilise des gammes modales uniques au monde.",
    "L'Algérie possède 7 sites classés au patrimoine mondial de l'UNESCO.",
    "Le couscous est inscrit au patrimoine immatériel de l'humanité depuis 2020.",
    "Le chaâbi est né dans la Casbah d'Alger au début du XXe siècle.",
    "Le raï est originaire de l'Oranais, dans l'ouest de l'Algérie.",
    "Le code d'erreur 404 fait partie de la famille des erreurs 4xx (erreurs client).",
    "Tim Berners-Lee n'a jamais breveté le World Wide Web, le gardant libre pour tous.",
    "La culture berbère algérienne remonte à plus de 4000 ans d'histoire."
];

function showNextFact(factElement) {
    const current = funFacts.indexOf(factElement.textContent.replace(/\s+/g, ' ').trim());
    const next = funFacts[(current + 1) % funFacts.length];

    factElement.classList.add('is-changing');
    setTimeout(() => {
        factElement.textContent = next;
        factElement.classList.remove('is-changing');
    }, 300);
}

document.addEventListener('DOMContentLoaded', () => {
    const factElement = document.getElementById('randomFact');
    if (factElement) setInterval(() => showNextFact(factElement), FACT_CHANGE_INTERVAL);
});
