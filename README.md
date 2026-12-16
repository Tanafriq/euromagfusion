# Euromag Fusion

## Description

Site web officiel de Euromag Fusion, dédiée à la promotion de la culture algérienne en France et en Europe. Le site présente les concerts organisés par l'association.

## Structure du projet

```
euromag-fusion/
├── index.html              # Page d'accueil principale
├── event-details.html      # Page de détails des concerts (générée dynamiquement)
├── 404.html                # Page d'erreur 404
├── assets/
│   ├── css/
│   │   ├── common.css      # Styles partagés
│   │   ├── styles.css      # Styles principaux
│   │   ├── styles-event-details.css # Styles détails concerts
│   │   └── 404.css         # Styles page 404
│   ├── js/
│   │   ├── common.js       # Scripts partagés (navigation, légal)
│   │   ├── script.js       # Scripts page d'accueil
│   │   ├── script-event-details.js # Scripts détails concerts
│   │   └── 404.js          # Scripts page 404
│   ├── fonts/             # Outfit (police variable) et sa licence
│   └── img/               # Images et assets visuels
│       ├── casbah/        # Logo et photos des Nuits de la Casbah
│       └── concerts/      # Un dossier par concert : affiche, bannière, photos
└── README.md              # Documentation du projet
```

## Fonctionnalités

### Page d'accueil (`index.html`)
- Présentation de l'association Euromag Fusion
- Section "À propos" avec mission, vision et valeurs
- Section « Les Nuits de la Casbah » : logo, Hichem Mesbah, prochaine soirée et soirées passées
- Concerts à venir avec newsletter, puis concerts passés sur une seule ligne défilante
- Formulaire de contact
- Navigation responsive avec menu mobile

### Détails des concerts (`event-details.html`)
- Pages dynamiques générées via JavaScript
- Programme détaillé des concerts
- Galerie photo avec modal
- Vidéo intégrée YouTube
- Partage sur réseaux sociaux

## Technologies utilisées

- **HTML5** : Structure sémantique avec Schema.org
- **CSS3** : Flexbox, Grid, animations CSS
- **JavaScript ES6+** : Modules, async/await, destructuring
- **Font Awesome** : Icônes
- **Outfit** (licence libre OFL) : titres et textes, hébergée dans `assets/fonts/`

### Frameworks et bibliothèques
- Vanilla JavaScript (pas de framework frontend)
- CSS Grid et Flexbox pour la mise en page
- CSS Custom Properties pour la theming
- Intersection Observer API pour les animations au scroll

## Installation et développement

### Prérequis
- Serveur web local (Live Server, http-server, ou similaire)
- Navigateur moderne supportant ES6+

### Lancement en développement

```bash
# Clone du repository
git clone ...
cd euromag-fusion

# Avec Live Server (VS Code extension)
# Clic droit sur index.html > "Open with Live Server"

# Ou avec http-server (Node.js)
npx http-server . -p 8080

# Ou avec Python
python -m http.server 8080
```

### Structure des données

Les données des concerts sont stockées dans `assets/js/script-event-details.js` :

```javascript
const eventData = {
    chazil: {
        title: 'CHAZIL',
        date: '25 Avril 2025',
        location: 'New Morning, Paris',
        // ... autres propriétés
    }
    // ... autres événements
}
```

## Optimisations

### Performance
- Images WebP avec fallback
- Lazy loading des images
- Minification CSS/JS (à implémenter)
- Polices auto-hébergées en WOFF2, réduites aux caractères latins

### SEO
- Métadonnées Open Graph et Twitter Cards
- Schema.org pour les événements
- Structure sémantique HTML5
- Balises meta description et keywords

### Accessibilité
- Navigation au clavier
- Labels ARIA appropriés
- Contraste suffisant
- Images avec attributs alt

## Fonctionnalités JavaScript

### Navigation (`common.js`)
- Menu mobile responsive
- Scroll smooth vers les sections
- Bouton retour en haut
- Gestion des modals légales

### Événements (`script.js`)
- Ligne défilante des concerts passés (flèches, pause, glissement tactile)
- Gestion des modals vidéo
- Formulaires de contact et newsletter
- Animation des particules en arrière-plan

## Déploiement

### Hébergement statique
Le site peut être déployé sur :
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront

### Configuration serveur
Aucune configuration backend requise. Le site est entièrement statique.

## Maintenance

### Ajout d'un nouveau concert
1. Créer un dossier `assets/img/concerts/AAAA-MM-artiste/` avec `affiche.webp` (carte de l'accueil et version mobile), `banniere.webp` (page du concert) et les photos `photo-01.webp`, `photo-02.webp`…
2. Mettre à jour `eventData` dans `script-event-details.js`
3. Créer la carte événement dans `index.html`, dans `#avenir`
4. Pour une Nuit de la Casbah : mettre à jour le bloc `.casbah-next` (prochaine soirée) dans `index.html`

### Quand un concert est passé
1. Déplacer sa carte de `#avenir` au début de `#passesTrack`, retirer « Réserver » et ajouter le badge « Terminé »
2. Pour une Nuit de la Casbah : l'ajouter en tête de la liste « Revivez les soirées »

### Bannières des pages concert
| Version | Champ dans `eventData` | Dimensions | Zone sûre (contenu important) |
|---|---|---|---|
| Ordinateur | `image` | 1920 × 540 px | marge de ~120 px à gauche/droite et ~70 px en haut/bas |
| Mobile (≤ 768 px) | `imageMobile` (facultatif) | 1080 × 1080 px | carré central de 1080 × 720 px |

- Format WebP, qualité ~80 (< 300 Ko ordinateur, < 150 Ko mobile).
- Affiches : 1200 × 840 px. Photos des galeries : 1800 px maximum sur le grand côté.
- Éviter le texte dans l'image : titre, date et lieu sont déjà affichés par-dessus.
- Une image au bon format remplit tout le cadre. Une image d'un autre format reste affichée entière sur un fond flou.

### Modification du design
- Charte dans `common.css` : `--brand-yellow` #F4CF46, `--brand-night` #15025D, `--brand-black` #000000. Les variables `--color-*` (`:root` pour le mode clair, `:root[data-theme="dark"]` pour le mode sombre) en découlent. La classe `.on-night` garde une zone sombre dans les deux thèmes.
- Thème clair / sombre : préférence système au premier chargement, puis choix enregistré dans `localStorage` (clé `emf-theme`). Le petit script du `<head>` de chaque page applique le thème avant l'affichage.
- Motifs zellige : SVG intégrés en masque CSS (`--zellige-tile`, `--zellige-star`, `--zellige-frieze`), ils prennent la couleur du thème. Classes utiles : `.zellige-watermark`, `.zellige-divider`.
- Apparition au défilement : ajouter l'attribut `data-reveal` (valeurs possibles : `left`, `right`, `zoom`).
- Images d'ambiance : placer l'image dans un cadre `.media-frame` ; tant que le fichier n'existe pas, un motif zellige s'affiche à la place.
- Le bloc « Prochain concert » du hero et les dates du bandeau défilant sont lus automatiquement dans « Prochainement » (`#avenir`).

## Contact et support

Pour toute question technique concernant le site :
- Email : contact@euromagfusion.com
- Développeur : SL

## Licence

© 2024-2025 Euromag Fusion. Tous droits réservés.