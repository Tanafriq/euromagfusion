// ===== EVENT DATA =====
// Bannières : `image` = version ordinateur (1920 × 540 px, format 32:9 ; un autre format est recadré),
// `imageMobile` (facultatif) = version mobile au format 10:7 (800 × 560 px),
// la même que l'image de la carte du concert sur l'accueil, utilisée jusqu'à 768 px de large.
const eventData = {
    chazil: {
        title: 'CHAZIL',
        date: '25 Avril 2025',
        location: 'New Morning, Paris',
        type: 'Concert',
        time: '19h30 - 23h00',
        price: '25€ / 29€',
        image: './assets/img/concerts/2025-04-chazil/banniere.webp',
        imageMobile: './assets/img/concerts/2025-04-chazil/affiche.webp',
        reservation: '',
        description: `
            <br />       
            <h3>1ère partie : Rabie Houti</h3>
            <p>Née de la volonté de Rabie Houti, violoniste reconnu de la scène oranaise dont le répertoire arabo-andalou a toujours été une invitation au voyage. À peine ses valises posées sur les bords du Lez, son violon ne tarde pas à rassembler autour de lui des musiciens de tout horizon avide de partage. De cette rencontre naîtra le groupe Rabie Houti Band qui propose aujourd'hui une musique de fusion riche et variée, mêlant à la fois la douceur orientale d'airs arabo-andalous revisités, l'énergie percutante d'une gamme de blues, le groove imparable d'un rythme afrobeat, la légèreté d'un swing. Rien ne se perd, tout se transforme. À partir des diverses influences musicales de chacun, le Rabie Houti Band crée un paysage sonore unique, car multicolore, propice à la joie, à la fête et au voyage.</p><br /><br />
            
            <h3>Concert : Chazil</h3>
            <p>Chanteur et compositeur, Chazil Adlene Bahloul incarne une identité musicale profondément enracinée dans l'essence de l'Algérie. Né à Constantine, il grandit au cœur de sa Casbah, où il développe une passion pour la musique en puisant dans l'âme de son quartier populaire. Sa voix grave, à la fois mélancolique et porteuse d'espoir, résonne comme un écho des émotions de l'Algérie profonde.</p><br />
            <p>Chazil puise son inspiration dans les chants traditionnels algériens, du Aïssaoua, Malouf et El Wesfane à l'Est, au Gnaoui au Sud, en passant par le Chaâbi au Nord et le Raï à l'Ouest, dont il tombe profondément amoureux. Animé par une soif de fusion musicale, il explore également des styles internationaux comme le Flamenco, le Fado, le Reggae et la musique turque, créant un son innovant et universel. Ses voyages lui ont permis de constater l'impact de la musique algérienne à l'international et de séduire un public toujours plus large.</p><br />
            <p>En février 2025, il marque un tournant dans sa carrière en se produisant au Palais des Congrès de Paris devant plus de 4000 personnes, lors d'un événement emblématique du Raï Nation. Fort de ce succès, il continue son ascension et sera de retour sur scène à Paris le 25 avril 2025.</p><br />
            <p>À travers ses performances, Chazil fait rayonner à nouveau le vieux RAI, sur la scène nationale et internationale, en ajoutant sa touche de fraîcheur et de modernité.</p>
        `,
        program: [
            { time: '19h30', title: 'Ouverture des portes', description: 'Entrez dans l\'univers musical et installez-vous confortablement pour une soirée inoubliable.' },
            { time: '20h30', title: 'Rabie Houti', description: 'Lancement de la soirée avec le talent exceptionnel de Rabie Houti, violoniste renommé, pour un début plein de magie et de voyage musical.' },
            { time: '20h50', title: 'Chazil (Première partie)', description: 'Plongez dans l\'ambiance avec la première partie du concert de Chazil, qui promet émotions et rythmes envoûtants.' },
            { time: '21h40', title: 'Pause / Intermède', description: 'Profitez d\'un moment pour vous détendre, boire une boisson ou grignoter un snack avant la deuxième partie.' },
            { time: '22h00', title: 'Chazil (Deuxième partie)', description: 'Rejoignez Chazil pour la deuxième partie du concert et laissez-vous emporter par l\'énergie et la passion sur scène.' },
            { time: '23h00', title: 'Clôture de la soirée', description: 'Une fin en beauté pour une soirée mémorable, remplie de musique, de joie et de souvenirs.' }
        ],
        gallery: [
            './assets/img/concerts/2025-04-chazil/photo-01.webp',
            './assets/img/concerts/2025-04-chazil/photo-02.webp',
            './assets/img/concerts/2025-04-chazil/photo-03.webp',
            './assets/img/concerts/2025-04-chazil/photo-04.webp',
            './assets/img/concerts/2025-04-chazil/photo-05.webp',
            './assets/img/concerts/2025-04-chazil/photo-06.webp',
            './assets/img/concerts/2025-04-chazil/photo-07.webp',
            './assets/img/concerts/2025-04-chazil/photo-08.webp',
            './assets/img/concerts/2025-04-chazil/photo-09.webp',
            './assets/img/concerts/2025-04-chazil/photo-10.webp',
            './assets/img/concerts/2025-04-chazil/photo-11.webp',
            './assets/img/concerts/2025-04-chazil/photo-12.webp',
            './assets/img/concerts/2025-04-chazil/photo-13.webp',
            './assets/img/concerts/2025-04-chazil/photo-14.webp',
            './assets/img/concerts/2025-04-chazil/photo-15.webp',
            './assets/img/concerts/2025-04-chazil/photo-16.webp',
            './assets/img/concerts/2025-04-chazil/photo-17.webp',
            './assets/img/concerts/2025-04-chazil/photo-18.webp'
        ]
    },
    babylonedjamtimoh: {
        title: 'BABYLONE, DJAM & TIMOH',
        date: '15 Février 2025',
        location: 'Cabaret Sauvage, Paris',
        type: 'Concert',
        time: '18h30 - 22h30',
        price: '35€ / 38€',
        image: './assets/img/concerts/2025-02-babylone-djam-timoh/banniere.webp',
        imageMobile: './assets/img/concerts/2025-02-babylone-djam-timoh/affiche.webp',
        reservation: '',
        description: `
            <br />
            <h3>Djam x TiMoh - Premier concert </h3><br />
            <p>Les frères <strong>Djam x TiMoh</strong>, artistes phares de la nouvelle scène algérienne ont concocté un tout nouveau projet musical en collaboration avec le talentueux <strong>Zajib</strong>, guitariste de <strong>Sidi Bel Abbès</strong>.</p><br />
            <p>Le résultat est une fusion explosive où les influences andalouses, chaabi, africaines, et reggae se marient à une composante électro élégante et futuriste.</p><br />
            <p>L'expérience LIVE commencée en Algérie, se poursuit en France et au Canada...</p><br />
            <p>Porté par un featuring avec <strong>Djalil Palermo</strong>, le premier single, "<strong>Zman Ydor</strong>" (sorti en mars 2024), extrait de leur EP à venir, a déjà atteint un impressionnant 20 millions de vues sur YouTube !</p><br /><br />
            
            <h3>Babylone - Deuxième concert</h3><br />
            <p>Icône de la scène musicale algérienne depuis 2012, <strong>BABYLONE</strong> séduit avec son style unique "<strong>Dziri</strong>", alliant pop urbaine et sonorités maghrébines. Porté par la voix envoûtante d'Amine, le groupe interprétera ses morceaux emblématiques tels que "<strong>Zina</strong>" (plus de 222 millions de vues sur YouTube), "<strong>Choufou l'amour ma dar fiya</strong>", et bien d'autres pépites.</p><br />
            <p>Un événement musical à ne pas manquer!</p><br />
            <p>Laissez vous transporter par les rythmes ensorcelants de la musique algérienne pour une soirée mémorable.</p>
        `,
        program: [
            { time: '18h30', title: 'Ouverture des portes', description: 'Accueil du public et installation pour une soirée pleine de musique et de surprises.' },
            { time: '19h30', title: 'Animation', description: 'Ramzi Zanga Crazy chauffe l\'ambiance avec son humour et ses animations.' },
            { time: '19h45', title: 'Concert 1 : Djam & Timoh', description: 'Avec invités surprises exceptionnels : Fianso & DJ Kore. Préparez-vous à vibrer !' },
            { time: '21h10', title: 'Concert 2 : Babylone', description: 'Clôture de la soirée avec Babylone et la légendaire Cheba Fadela en invité surprise.' },
            { time: '22h30', title: 'Clôture de la soirée', description: 'Une fin en beauté pour une soirée mémorable, remplie de musique, de joie et de souvenirs.' }
        ],
        gallery: [
            './assets/img/concerts/2025-02-babylone-djam-timoh/photo-01.webp',
            './assets/img/concerts/2025-02-babylone-djam-timoh/photo-02.webp',
            './assets/img/concerts/2025-02-babylone-djam-timoh/photo-03.webp',
            './assets/img/concerts/2025-02-babylone-djam-timoh/photo-04.webp',
            './assets/img/concerts/2025-02-babylone-djam-timoh/photo-05.webp',
            './assets/img/concerts/2025-02-babylone-djam-timoh/photo-06.webp',
            './assets/img/concerts/2025-02-babylone-djam-timoh/photo-07.webp',
            './assets/img/concerts/2025-02-babylone-djam-timoh/photo-08.webp',
            './assets/img/concerts/2025-02-babylone-djam-timoh/photo-09.webp',
            './assets/img/concerts/2025-02-babylone-djam-timoh/photo-10.webp',
        ]
    },
    tarhaninefreeklane: {
        title: 'CHEMSOU FREEKLANE & KADER TARHANINE',
        date: '15 Septembre 2024',
        location: 'Cabaret Sauvage, Paris',
        type: 'Concert',
        time: '16h00 - 20h00',
        price: '25€ / 33€',
        image: './assets/img/concerts/2024-09-tarhanine-freeklane/banniere.webp',
        imageMobile: './assets/img/concerts/2024-09-tarhanine-freeklane/affiche.webp',
        reservation: '',
        description: `
            <br />
            <h3>Kader Tarhanine - Premier concert </h3><br />
            <p><strong>Kader Tarhanine</strong>, étoile montante de la musique moderne <strong>touareg</strong>, captive un public de plus en plus large grâce à son talent inné et à sa fraîcheur artistique. Sa musique fusionne habilement les rythmes traditionnels <strong>touaregs</strong> avec des influences rock, créant un son unique. Les paroles poétiques de ses chansons, souvent en tamacheq ou en arabe, ajoutent une dimension profonde à sa musique, touchant les cœurs de ceux qui l'écoutent.</p><br />
            <p><strong>Kader Tarhanine</strong> est également connu pour ses performances scéniques impressionnantes et sa maîtrise exceptionnelle de la guitare.<p/><br />
            <p>En tant qu'ambassadeur de la culture <strong>touareg</strong>, <strong>Kader</strong> utilise sa musique pour transcender les frontières et promouvoir la paix dans les régions sahélo-sahariennes et le Maghreb.<p/><br /><br />
            
            <h3>Chemsou Freeklane - Deuxième concert </h3><br />
            <p><strong>Chemsou Freeklane</strong> , une figure emblématique de la musique <strong>algérienne</strong> moderne, continue de marquer les esprits après le succès immense des deux albums «<strong>Lalla Mira</strong>» et «<strong>Nomad</strong>» avec le groupe <strong>Freeklane</strong>.</p><br />
            <p>Depuis 2016, <strong>Chemsou</strong> poursuit une carrière solo en explorant de nouveaux styles musicaux et des thèmes variés. Ses chansons rencontrent un grand succès dans les pays arabes et maghrébins, et chaque nouvelle sortie fait sensation sur la toile.</p><br />
            <p>Laissez-vous emporter par les rythmes envoûtants de la musique <strong>touareg</strong> et <strong>algérienne</strong> pour une soirée inoubliable.</p>
        `,
        program: [
            { time: '16h00', title: 'Ouverture des portes', description: 'Accueil du public et installation pour une après-midi musicale et festive.' },
            { time: '17h00', title: 'Humour & Animation', description: 'Ramzi Zanga Crazy met l\'ambiance avec ses sketches et animations hilarantes.' },
            { time: '17h15', title: 'Concert 1 – Kader Tarhanine', description: 'Plongez dans l\'univers captivant de Kader Tarhanine et laissez-vous emporter par la musique.' },
            { time: '18h30', title: 'Pause / Humour', description: 'Un moment de détente et de rire avec Ramzi Zanga Crazy avant la deuxième partie.' },
            { time: '18h45', title: 'Concert 2 – Chemsou Freeklane', description: 'Clôturez l\'après-midi en beauté avec le concert énergique et envoûtant de Chemsou Freeklane.' },
            { time: '20h00', title: 'Clôture de la soirée', description: 'Une fin en beauté pour une soirée mémorable, remplie de musique, de joie et de souvenirs.' }
        ],
        gallery: [
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-01.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-02.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-03.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-04.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-05.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-06.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-07.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-08.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-09.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-10.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-11.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-12.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-13.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-14.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-15.webp'
        ]
    }, tarhaninecameleon: {
        title: 'CAMELEON & KADER TARHANINE',
        date: '16 Janvier 2026',
        location: 'Cabaret Sauvage, Paris',
        type: 'Concert',
        time: '18h30 - 22h30',
        price: '29€ / 35€',
        image: './assets/img/concerts/2026-01-tarhanine-cameleon/banniere.webp',
        imageMobile: './assets/img/concerts/2026-01-tarhanine-cameleon/affiche.webp',
        reservation: '',
        description: `
            <br />
            <h3>Kader Tarhanine - Premier concert </h3><br />
            <p>Artiste emblématique de la musique touarègue contemporaine, <strong>Kader Tarhanine</strong> s’est imposé comme l’une des voix les plus marquantes du Sahara. Sa musique, à la croisée des rythmes traditionnels touaregs et des sonorités rock modernes, transporte le public dans un voyage envoûtant entre désert et émotions universelles. Chantant en <strong>tamacheq</strong> (Berbère) et en <strong>arabe</strong>, Kader séduit par la profondeur poétique de ses textes, sa voix chaleureuse et sa virtuosité à la guitare. Véritable <strong>ambassadeur de la culture touarègue</strong>, il incarne une jeunesse saharienne ouverte sur le monde, tout en restant fidèle à ses racines.</p><br />
            <p>Habitué des grandes scènes internationales et festivales, <strong>Kader Tarhanine</strong> a déjà conquis les publics du <strong>Mali</strong>, du <strong>Maroc</strong>, de la <strong>Tunisie</strong>, du <strong>Japon</strong>, de l’<strong>Inde</strong>, de l’<strong>Espagne</strong>, du <strong>Danemark</strong>, de la <strong>Lituanie</strong>, de la <strong>Pologne</strong>, de la <strong>Suisse</strong>, de la <strong>France</strong>, de l’<strong>Allemagne</strong> et bien d’autres encore.</p><br />
            <p>Après avoir envoûté le public du Cabaret Sauvage lors de son concert mémorable du <strong>15 septembre 2024, Kader Tarhanine</strong> revient sur cette scène mythique le <strong>16 janvier 2026</strong>, pour un nouveau voyage musical attendu avec impatience par ses fans.<p/><br /><br />
            
            <h3>Cameleon - Deuxième concert</h3><br />
            <p>Fondé à Alger par <strong>Hcen et Hocine Agrane</strong>, deux frères animés par la même passion, Cameleon est né du désir de créer une musique sincère, libre et ouverte sur le monde.</p><br />
            <p>Entre <strong>rock, chaâbi, raï, reggae</strong> et <strong>sonorités modernes</strong>, Cameleon trace sa propre route, sans étiquette ni frontière. Chaque chanson raconte une histoire, une émotion, un regard sur la vie d’ici et d’ailleurs.</p><br />
            <p>Avec une énergie contagieuse et des textes qui touchent droit au cœur, <strong>Cameleon</strong> fait vibrer le public à travers une musique qui change de couleur, mais garde toujours la même âme : celle de l’<strong>Algérie</strong>, belle, jeune et pleine d’espoir.</p><br />
            <p>Le groupe sera au <strong>Cabaret Sauvage le 16 janvier 2026</strong>, pour <strong>rencontrer son public parisien</strong> et partager sur scène toute la force et la chaleur de sa musique.</p><br />
        `,
        program: [
            { time: '18h30', title: 'Ouverture des portes', description: 'Accueil du public et installation pour une soirée pleine de musique et de surprises.' },
            { time: '19h30', title: 'Concert 1 : Kader Tarhanine', description: 'Kader nous fera voyager dans le désert algérien avec ses rythmes sahariens et sa voix envoûtante.' },
            { time: '', title: 'Des invités surprises', description: 'Pour un moment unique et chaleureux.' },
            { time: '21h00', title: 'Concert 2 : Cameleon', description: 'Cameleon nous transportera avec ses mélodies captivantes et son univers musical riche en émotions.' },
            { time: '', title: 'Accompagné d’invités surprises', description: '' },
            { time: '22h30', title: 'Clôture de la soirée', description: 'Une fin en beauté pour une soirée mémorable, remplie de musique, de joie et de souvenir.' }
        ],
        gallery: [
            './assets/img/concerts/2026-01-tarhanine-cameleon/photo-01.webp',
            './assets/img/concerts/2026-01-tarhanine-cameleon/photo-07.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-06.webp',
            './assets/img/concerts/2026-01-tarhanine-cameleon/photo-06.webp',
            './assets/img/concerts/2026-01-tarhanine-cameleon/photo-03.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-10.webp',
            './assets/img/concerts/2026-01-tarhanine-cameleon/photo-05.webp',
            './assets/img/concerts/2024-09-tarhanine-freeklane/photo-12.webp',
            './assets/img/concerts/2026-01-tarhanine-cameleon/photo-02.webp',
            './assets/img/concerts/2026-01-tarhanine-cameleon/photo-04.webp'
        ]
    },
    'kamel-aziz-tarik-ayad': {
        title: 'KAMEL AZIZ & TARIK AYAD',
        date: '10 Avril 2026',
        location: 'Cabaret Sauvage, Paris',
        type: 'Concert',
        time: '18h30 - 22h30',
        price: '35€',
        image: './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/banniere.webp',
        imageMobile: './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/affiche.webp',
        reservation: '',
        description: `
            <br />
            <p>Les Nuits de la Casbah vous invitent à une soirée exceptionnelle dédiée au chaâbi algérien, portée par deux concerts complets de Tarik Ayad et Kamel Aziz, sous la présentation du comédien Hichem Mesbah.</p>
            <p>Une immersion musicale entre tradition, émotion et authenticité, au cœur de l’âme algéroise.</p><br />
            <h3>Tarik Ayad - Premier concert</h3><br />
            <p>Originaire de Béjaïa, <strong>Tarik Ayad</strong> est un artiste chanteur profondément ancré dans la tradition du chaâbi algérien, héritier de l’école du maître <strong>El Hachemi Guerouabi</strong>.</p><br />
            <p>Lauréat du 1er prix du concours El Hachemi Guerouabi et 3ᵉ prix au Concours National de Chaâbi, il s’est illustré à travers de nombreux spectacles hommages et festivals, en Algérie comme à l’international.</p><br />
            <p>Doté d’une voix expressive et d’une présence scénique élégante, Tarik Ayad propose une interprétation fidèle, sensible et profondément respectueuse du répertoire classique. À travers son engagement artistique, il participe activement à la transmission, à la préservation et au rayonnement du patrimoine chaâbi algérien auprès des nouvelles générations.</p><br />
            <h3>Kamel Aziz - Deuxième concert</h3><br />
            <p>Issu d’une famille d’artistes, <strong>Kamel Aziz</strong> s’impose comme l’une des figures majeures du néo-chaâbi algérois. Son parcours artistique prend racine au sein des prestigieuses associations de musique arabo-andalouse d’Alger, notamment celles des Beaux-Arts et d’Essendoussia, où il affine très tôt sa sensibilité et sa rigueur musicale.</p><br />
            <p>Initialement attiré par le blues-rock et le flamenco - interprétant à la guitare des œuvres d’Eric Clapton et de Paco de Lucía - il se tourne progressivement vers la musique classique algérienne. Passionné et curieux, il apprend à maîtriser un large éventail d’instruments : violon, mandole, oud, piano, qanoûn, rbab et derbouka.</p><br />
            <p>Grâce à un travail exigeant et constant, il développe une virtuosité exceptionnelle au mandole, instrument emblématique du chaâbi, tout en cultivant un chant profond et vibrant. Les connaisseurs reconnaissent en lui un digne héritier du légendaire <strong>Amar Ezzahi</strong>, dont il perpétue l’esprit avec élégance et fidélité.</p><br />
        `,
        program: [
            { time: '18h30', title: 'Ouverture des portes', description: 'Le public s’installe, les retrouvailles commencent, l’atmosphère se charge déjà de nostalgie et de fête.' },
            { time: '19h20', title: 'Entrée du Maître de Cérémonie : Hichem Mesbah', description: 'Présentation officielle Des Nuits de la Casbah, mise en lumière des artistes et lancement de la soirée. Un moment de partage pour plonger le public dans l’univers du chaâbi.' },
            { time: '19h30', title: 'Concert 1 : Tarik AYAD', description: 'Héritier du maître El Hachemi Guerouabi, Tarik AYAD nous fera voyager au cœur d’Alger et de ses traditions, porté par une voix envoûtante et des rythmes.' },
            { time: '21h00', title: 'Retour de Hichem Mesbah', description: 'Présentation de la seconde partie de la soirée et introduction de l’artiste' },
            { time: '21h05', title: 'Concert 2 : Kamel Aziz', description: 'Héritier du légendaire Amar Ezzahi, Kamel Aziz nous transporte avec ses mélodies profondes et son univers riche en émotions, fidèle à la grande tradition du chaâbi algérois.' },
            { time: '22h30', title: 'Clôture de la soirée', description: 'Une fin en beauté, entre communion, nostalgie et fête. Une nuit qui restera gravée dans les mémoires.' }
        ],
        gallery: [
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-01.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-02.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-03.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-04.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-05.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-06.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-07.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-08.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-09.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-10.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-11.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-12.webp'
        ]
    },
    'cheb-bilal': {
        title: 'CHEB BILAL & CHAZIL',
        date: '16 Mai 2026',
        location: 'Cabaret Sauvage, Paris',
        type: 'Concert',
        time: '19h00 - 22h30',
        price: '35€ / 39€',
        image: './assets/img/concerts/2026-05-cheb-bilal-chazil/banniere.webp',
        imageMobile: './assets/img/concerts/2026-05-cheb-bilal-chazil/affiche.webp',
        reservation: '',
        description: `
            <br />
            <p><strong>EUROMAG FUSION</strong> vous invite à une soirée musicale exceptionnelle au Cabaret Sauvage le 16 mai 2026, avec le légendaire <strong>Cheb Bilal</strong> et notre étoile montante <strong>Chazil</strong> !</p>
            <p>Une soirée à ne pas manquer pour célébrer la magie du raï avec ses plus grands ambassadeurs !</p>
            <br />
            <strong><h3>Chazil</h3></strong>
            <br />
            <p><strong>Chazil Adlene Bahloul</strong> est un chanteur, auteur et compositeur algérien originaire de Constantine, qui s’impose aujourd’hui comme l’une des voix montantes du raï moderne. Ayant grandi au cœur de la Casbah, il forge une identité artistique profondément ancrée dans la culture algérienne, nourrie par son vécu et les réalités sociales qui l’entourent.</p>
            <p>Doté d’une voix grave et expressive, <strong>Chazil</strong> se distingue par une approche sincère et émotionnelle de la musique. Ses chansons explorent des thèmes universels tels que l’amour, le manque, le regret et l’espoir, créant une connexion directe avec une génération en quête d’authenticité.</p>
            <p>Son univers musical repose sur une fusion audacieuse entre les sonorités traditionnelles algériennes - raï, chaâbi, malouf, gnawi, aïssaoua - et des influences internationales comme le flamenco, le rock, le reggae ou encore la musique africaine et turque. Cette richesse donne naissance à un style singulier, à la fois enraciné et ouvert sur le monde.</p>
            <p>À travers son projet <strong>“RAI RAYI”, Chazil</strong> propose une vision moderne du raï, en créant un pont entre héritage et innovation, avec l’ambition de faire rayonner la musique algérienne à l’international.</p>
            <p>L’année 2025 marque un tournant dans son parcours : entre son passage dans <strong>The Voice Arabe</strong> et une performance remarquée au Palais des Congrès de Paris devant plus de 4000 spectateurs, il franchit un cap important et élargit considérablement son audience.</p>
            <p>En 2026, il confirme cette dynamique avec la sortie du single <strong>“Mani Nassi”</strong>, qui connaît un véritable engouement sur les plateformes et les réseaux sociaux, générant un fort buzz et renforçant sa présence auprès d’un public toujours plus large.</p>
            <p>Aujourd’hui, <strong>Chazil</strong> enchaîne les projets et les scènes, affirmant une identité artistique forte, entre émotion, modernité et héritage.<p/>
            <p><strong>Chazil</strong> incarne une génération d’artistes qui transforment leurs racines en une force créative moderne. À travers sa musique, il porte une vision claire : toucher les cœurs et faire voyager la culture algérienne, sans frontières.</p>
            <br />
            <strong><h3>Cheb Bilal</h3></strong>
            <br />
            <p>Référence incontestée du raï, <strong>Cheb Bilal</strong> s’impose depuis plus de trois décennies comme l’une des voix les plus marquantes de la musique algérienne. Il rejoint aujourd’hui Cheb Khaled et Cheb Mami dans le club très fermé des grandes vedettes du raï, grâce à une carrière exceptionnelle jalonnée de succès et de tournées à travers le monde.</p><br />
            <p>Son style unique, reconnaissable entre tous, mêle puissance vocale, mélodies profondes et textes sincères qui parlent d’amour, de nostalgie, d’exil et de réalités sociales. Cheb Bilal a su toucher plusieurs générations de fans et inscrire durablement ses chansons dans le patrimoine musical du raï à l'international.</p><br />
            <p>Auteur de tubes incontournables tels que <strong>Vida Loca</strong>, <strong>Romantique</strong>, <strong>Chriki</strong>, <strong>Ouled Horma</strong>, <strong>Dardja Dardja</strong> et bien d’autres encore, il enflamme la scène avec des performances intenses, authentiques et généreuses. Chaque concert est une véritable immersion dans l’âme du raï, entre émotions fortes et énergie festive.</p><br />
            <p><strong>Rendez-vous le 16 mai 2026 au Cabaret Sauvage Paris</strong> pour un concert événement exceptionnel à ne surtout pas manquer.</p><br />
        `,
        program: [
            { time: '19h00', title: 'Ouverture des portes', description: 'Accueil du public et mise en ambiance au Cabaret Sauvage.' },
            { time: '20h00', title: 'Ouverture de la soirée', description: 'Première partie avec un <strong>Guest Surprise</strong> pour lancer les festivités.' },
            { time: '20h45', title: 'Cheb Bilal', description: 'Le grand retour sur scène de la star du raï pour un concert exceptionnel.' },
            { time: '22h30', title: 'Clôture de la soirée', description: 'Fin de l’événement et remerciements après une soirée mémorable.' }
        ],
        gallery: [
            './assets/img/concerts/2026-05-cheb-bilal-chazil/photo-01.webp',
            './assets/img/concerts/2026-05-cheb-bilal-chazil/photo-02.webp',
            './assets/img/concerts/2026-05-cheb-bilal-chazil/photo-03.webp',
            './assets/img/concerts/2026-05-cheb-bilal-chazil/photo-04.webp',
            './assets/img/concerts/2026-05-cheb-bilal-chazil/photo-05.webp',
            './assets/img/concerts/2026-05-cheb-bilal-chazil/photo-06.webp',
            './assets/img/concerts/2026-05-cheb-bilal-chazil/photo-07.webp',
            './assets/img/concerts/2026-05-cheb-bilal-chazil/photo-08.webp',
            './assets/img/concerts/2026-05-cheb-bilal-chazil/photo-09.webp',
            './assets/img/concerts/2026-05-cheb-bilal-chazil/photo-10.webp',
            './assets/img/concerts/2026-05-cheb-bilal-chazil/photo-11.webp'
        ]
    },
    'manal-lamia': {
        title: 'MANAL GHERBI & LAMIA AIT AMARA',
        date: '13 Juin 2026',
        location: 'Alhambra, Paris',
        type: 'Concert',
        time: '19h00 - 22h30',
        price: '35€',
        image: './assets/img/concerts/2026-06-manal-gherbi-lamia-ait-amara/banniere.webp',
        imageMobile: './assets/img/concerts/2026-06-manal-gherbi-lamia-ait-amara/affiche.webp',
        reservation: '',
        description: `
            <br />
            <p><strong>EUROMAG FUSION</strong> vous invite à une soirée musicale exceptionnelle à Alhambra le 13 juin 2026, rythmée par l'animation de <strong>Hichem Mesbah</strong>, avec l'élégante <strong>Manal Gherbi</strong> et la talentueuse <strong>Lamia Ait Amara</strong> !</p>
            <p>Une soirée à ne pas manquer pour célébrer la richesse et la magie de la musique algérienne avec ses plus brillantes ambassadrices !</p>
            <br />

            <strong><h3>Manal Gherbi</h3></strong>
            <br />
            <p>Artiste accomplie, chanteuse et musicienne virtuose, <strong>Manal Gherbi</strong> s’impose aujourd’hui comme l’une des figures incontournables de la scène musicale algérienne. Dotée d'une formation classique solide et d'un amour profond pour le patrimoine, elle sublime avec une élégance rare la musique andalouse et le répertoire chaâbi.</p>
            <p>Sa voix cristalline et sa maîtrise technique lui permettent d'explorer des genres variés, créant un univers artistique raffiné où la tradition dialogue harmonieusement avec la modernité. Sur scène, sa présence magnétique et sa sensibilité captivent un public toujours plus large, en quête d'émotion pure et d'authenticité.</p>
            <p>Reconnue pour son engagement à faire rayonner la culture algérienne, <strong>Manal Gherbi</strong> enchaîne les projets d'envergure et les scènes prestigieuses, affirmant son rôle de passerelle culturelle entre les générations et les continents.</p>
            <br />

            <strong><h3>Lamia Ait Amara</h3></strong>
            <br />
            <p>Véritable perle de la musique andalouse et du patrimoine algérien, <strong>Lamia Ait Amara</strong> séduit par la douceur et la puissance de ses interprétations. Étoile lumineuse de sa génération, elle porte en elle l'héritage des grands maîtres tout en y insufflant une brise de fraîcheur contemporaine.</p>
            <p>Son parcours est marqué par une recherche constante de perfectionnement et de partage. À travers ses performances intenses et généreuses, elle redonne vie aux poèmes anciens et aux mélodies intemporelles, touchant les cœurs par sa sincérité et sa grâce naturelle.</p>
            <p>Ambassadrice d'un art subtil, <strong>Lamia Ait Amara</strong> continue de marquer les esprits à chaque apparition, transformant ses concerts en de véritables moments de communion et de voyage poétique au-delà des frontières.</p>
            <br />

            <strong><h3>Hichem Mesbah</h3></strong>
            <br />
            <p>Homme de scène complet, comédien talentueux et animateur chevronné, <strong>Hichem Mesbah</strong> apportera son énergie unique et son charisme à cette soirée exceptionnelle. Grâce à son sens inné du public et sa répartie, il saura guider les spectateurs tout au long de ce voyage musical, créant une ambiance à la fois chaleureuse, complice et festive.</p>
            <p><strong>Rendez-vous le 13 juin 2026 à Alhambra, Paris</strong> pour un concert événement exceptionnel à ne surtout pas manquer.</p>
            <br />
        `,
        program: [
            { time: '19h00',title: "Ouvertures des portes et accueil public", description: "Accueil du public et installation. L’atmosphère se charge doucement de magie."},
            { time: '19h50', title: 'Animation MC Hichem Mesbah', description: "Entrée en scène de notre Maître de Cérémonie. Présentation de la soirée et lancement des festivités." },
            { time: '20h00', title: 'Concert Manal Gherbi & Lamia Ait Amara', description: "Première partie du voyage musical. Une fusion élégante entre émotions et traditions." },
            { time: '21h00', title: 'Entract', description: "Pause conviviale. Un moment d'échange et de partage avec le public." },
            { time: '21h20', title: 'Animation MC Hichem Mesbah', description: "Retour de Hichem Mesbah pour introduire la suite de ce double concert événement." },
            { time: '21h30', title: 'Concert Manal Gherbi & Lamia Ait Amara', description: "Le grand final. Immersion totale au cœur du patrimoine andalou et chaâbi." }
        ],
        gallery: [
            './assets/img/concerts/2026-06-manal-gherbi-lamia-ait-amara/photo-01.webp',
            './assets/img/concerts/2026-06-manal-gherbi-lamia-ait-amara/photo-02.webp',
            './assets/img/concerts/2026-06-manal-gherbi-lamia-ait-amara/photo-03.webp',
            './assets/img/concerts/2026-06-manal-gherbi-lamia-ait-amara/photo-04.webp',
            './assets/img/concerts/2026-06-manal-gherbi-lamia-ait-amara/photo-05.webp',
            './assets/img/concerts/2026-06-manal-gherbi-lamia-ait-amara/photo-06.webp',
            './assets/img/concerts/2026-06-manal-gherbi-lamia-ait-amara/photo-07.webp',
            './assets/img/concerts/2026-06-manal-gherbi-lamia-ait-amara/photo-08.webp',
            './assets/img/concerts/2026-06-manal-gherbi-lamia-ait-amara/photo-09.webp',
            './assets/img/concerts/2026-06-manal-gherbi-lamia-ait-amara/photo-10.webp',
            './assets/img/concerts/2026-06-manal-gherbi-lamia-ait-amara/photo-11.webp',
            './assets/img/concerts/2026-06-manal-gherbi-lamia-ait-amara/photo-12.webp'
        ]
    },
    'kamel-aziz': {
        title: 'KAMEL AZIZ',
        date: '24 Octobre 2026',
        location: 'Théâtre de la Tour Eiffel, 4 Square Rapp, 75007 Paris',
        type: 'Concert',
        time: '19h00 - 23h00',
        price: '35.5€',
        image: './assets/img/concerts/2026-10-kamel-aziz/banniere.webp',
        imageMobile: './assets/img/concerts/2026-10-kamel-aziz/affiche.webp',
        description: `
            <br />
            <p><strong>Euromag Fusion</strong> a le plaisir de vous inviter à la <strong>3ème édition des Nuits de la Casbah !</strong></p><br />
            <p>Rejoignez-nous dans le cadre prestigieux du <strong>Théâtre de la Tour Eiffel</strong> à Paris pour célébrer la richesse et l'authenticité de la musique chaâbi.</p><br />
            <p>Pour cette édition exceptionnelle, le virtuose <strong>Kamel Aziz</strong> illuminera la scène en interprétant aussi bien les grands classiques du patrimoine que ses propres compositions.</p><br />
            <p>La soirée sera orchestrée et animée par le charismatique <strong>Hichem Mesbah</strong>, maître de cérémonie de cette nuit d'exception.</p><br />
            <p>Entre tradition, convivialité et émotion, laissez-vous emporter par la magie d'une nuit parisienne aux sonorités d'Alger.</p><br />
        `,
        program: [
            { time: '19h00', title: 'Ouverture des portes', description: 'Ouverture des portes et accueil du public.' },
            { time: '19h50', title: 'Animation MC Hichem Mesbah', description: 'Entrée en scène du Maître de Cérémonie Hichem Mesbah.' },
            { time: '20h00', title: 'Concert Kamel Aziz - 1ère partie', description: 'Première partie du concert de Kamel Aziz.' },
            { time: '21h15', title: 'Entracte', description: 'Pause et moment d’échange avec le public.' },
            { time: '21h30', title: 'Animation MC Hichem Mesbah', description: 'Retour de Hichem Mesbah pour introduire la suite de la soirée.' },
            { time: '21h40', title: 'Concert Kamel Aziz - 2ème partie', description: 'Deuxième partie et grand final du concert de Kamel Aziz.' },
            { time: '23h00', title: 'Clôture de la soirée', description: 'Fin de l’événement.' }
        ],
        gallery: [
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-01.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-02.webp',
            './assets/img/concerts/2026-10-kamel-aziz/photo-01.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-04.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-05.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-06.webp',
            './assets/img/concerts/2026-10-kamel-aziz/photo-02.webp',
            './assets/img/concerts/2026-10-kamel-aziz/photo-03.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-09.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-10.webp',
            './assets/img/concerts/2026-04-kamel-aziz-tarik-ayad/photo-12.webp'
        ]
    },
    'lila-borsali': {
        title: 'LILA BORSALI',
        date: '6 Février 2027',
        location: 'Théâtre de la Tour Eiffel, 4 Square Rapp, 75007 Paris',
        type: 'Concert',
        time: '19h00 - 23h00',
        price: '35€ / 40€',
        image: './assets/img/concerts/2027-02-lila-borsali/banniere.webp',
        imageMobile: './assets/img/concerts/2027-02-lila-borsali/affiche.webp',
        reservation: 'https://www.helloasso.com/associations/euromag-fusion/evenements/lila-borsali',
        description: `
            <br />
            <p><strong>Euromag Fusion</strong> a le plaisir de vous inviter au concert de <strong>Lila Borsali</strong> au <strong>Théâtre de la Tour Eiffel</strong> à Paris.</p><br />
            <p><strong>Tarifs :</strong> 35€ en prévente en ligne, 40€ sur place.</p><br />
            <p><strong>Lila Borsali</strong>, artiste algérienne, chanteuse et figure singulière de la musique andalouse, cultive depuis son plus jeune âge une passion profonde pour le patrimoine musical. Son parcours artistique, nourri par l’enseignement de maîtres renommés et enrichi par différentes formations à Tlemcen et à Paris, témoigne d’une quête constante d’exigence, d’authenticité et de raffinement.</p><br />
            <p>De retour à Alger, elle approfondit son attachement à la tradition andalouse et entreprend un travail artistique qui conjugue fidélité aux héritages et ouverture à de nouvelles expressions musicales. À travers plusieurs albums, elle explore les richesses de ce patrimoine, tout en faisant progressivement place à un répertoire personnel, où se dessinent des histoires intimes, des émotions et des fragments de vie. Son album dédié à la mémoire de son défunt époux marque notamment une étape importante de son parcours et inaugure une collaboration artistique avec le compositeur algérien <strong>Tewfik Benghabrit</strong>, qui lui signe plusieurs œuvres originales.</p><br />
            <p>Soucieuse de faire connaître et de transmettre cet héritage, <strong>Lila Borsali</strong> a également investi les espaces médiatiques et intellectuels. Elle a notamment conçu et animé «<strong>Jarka</strong>», une émission télévisée entièrement consacrée à la musique andalouse, avant de poursuivre cette démarche de transmission à travers une émission radiophonique. Son engagement s’est par ailleurs prolongé dans le cadre de conférences et de rencontres culturelles présentées aux quatre coins du monde, ainsi que par sa participation à de nombreux festivals de renommée.</p><br />
            <p>Artiste de scène autant que porteuse de mémoire, elle développe également des concerts thématiques originaux, proposant une lecture renouvelée du répertoire andalou et faisant dialoguer tradition et contemporanéité.</p><br />
            <p>À travers son parcours, <strong>Lila Borsali</strong> affirme une démarche artistique exigeante, où la préservation du patrimoine, la création et la transmission constituent les fils conducteurs d’un même engagement. Son travail lui a permis de tisser un lien privilégié avec le public, en Algérie comme à l’international.</p><br />
        `,
        program: [
            { time: '19h00', title: 'Ouverture des portes', description: 'Ouverture des portes et accueil du public.' },
            { time: '20h00', title: 'Concert Lila Borsali - 1ère partie', description: 'Première partie du concert de Lila Borsali.' },
            { time: '21h00', title: 'Entracte', description: 'Pause et moment d’échange avec le public.' },
            { time: '21h15', title: 'Concert Lila Borsali - 2ème partie', description: 'Deuxième partie du concert de Lila Borsali.' },
            { time: '23h00', title: 'Fin du concert', description: 'Fin de l’événement.' }
        ]
    }
};

// ===== GALLERY CAROUSEL =====
class GalleryCarousel {
    constructor(container, images, title) {
        this.container = container;
        this.title = title;
        this.images = images;
        this.currentIndex = 0;
        this.isTransitioning = false;
        this.autoplayInterval = null;
        this.autoplayDelay = 4000;
        this.touchStartX = 0;
        this.isModalOpen = false;

        this.createElements();
        this.bindEvents();
        this.updateDisplay();
        this.startAutoplay();
    }

    createElements() {
        const $ = (id) => document.getElementById(id);

        this.track = $('carouselTrack');
        this.dotsContainer = $('carouselDots');
        this.thumbnailsContainer = $('carouselThumbnails');
        this.prevBtn = $('prevBtn');
        this.nextBtn = $('nextBtn');
        this.progressBar = $('progressBar');
        this.currentSlideSpan = $('currentSlide');
        this.announcement = $('carouselAnnouncement');
        this.modal = $('galleryModal');
        this.modalImage = $('modalImage');
        this.modalCurrentSlide = $('modalCurrentSlide');

        this.images.forEach((image, index) => {
            const slide = document.createElement('div');
            slide.className = 'carousel-slide';
            slide.innerHTML = `<img src="${image}" alt="Concert ${this.title}, photo ${index + 1}" loading="${index === 0 ? 'eager' : 'lazy'}">`;
            this.track.appendChild(slide);

            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'carousel-dot';
            dot.setAttribute('aria-label', `Aller à l'image ${index + 1}`);
            dot.addEventListener('click', () => this.goToSlide(index));
            this.dotsContainer.appendChild(dot);

            const thumbnail = document.createElement('button');
            thumbnail.type = 'button';
            thumbnail.className = 'carousel-thumbnail';
            thumbnail.setAttribute('aria-label', `Afficher l'image ${index + 1}`);
            thumbnail.innerHTML = `<img src="${image}" alt="" loading="lazy">`;
            thumbnail.addEventListener('click', () => this.goToSlide(index));
            this.thumbnailsContainer.appendChild(thumbnail);
        });

        $('totalSlides').textContent = this.images.length;
        $('modalTotalSlides').textContent = this.images.length;

        if (this.images.length <= 1) {
            this.prevBtn.hidden = true;
            this.nextBtn.hidden = true;
            this.dotsContainer.hidden = true;
        }
    }

    bindEvents() {
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());

        this.track.addEventListener('touchstart', (e) => {
            this.touchStartX = e.touches[0].clientX;
            this.stopAutoplay();
        }, { passive: true });

        this.track.addEventListener('touchend', (e) => {
            const diff = this.touchStartX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) {
                diff > 0 ? this.nextSlide() : this.previousSlide();
            }
            this.startAutoplay();
        }, { passive: true });

        this.container.addEventListener('keydown', (e) => {
            const actions = {
                ArrowLeft: () => this.previousSlide(),
                ArrowRight: () => this.nextSlide(),
                Home: () => this.goToSlide(0),
                End: () => this.goToSlide(this.images.length - 1),
                Enter: () => this.openModal()
            };
            if (!actions[e.key] || e.target !== this.container) return;
            e.preventDefault();
            actions[e.key]();
        });

        this.track.addEventListener('click', (e) => {
            if (e.target.tagName === 'IMG') this.openModal();
        });

        document.getElementById('modalCloseBtn').addEventListener('click', () => this.closeModal());
        document.getElementById('modalPrevBtn').addEventListener('click', () => this.modalStep(-1));
        document.getElementById('modalNextBtn').addEventListener('click', () => this.modalStep(1));

        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.closeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (!this.isModalOpen) return;
            if (e.key === 'Escape') this.closeModal();
            if (e.key === 'ArrowLeft') this.modalStep(-1);
            if (e.key === 'ArrowRight') this.modalStep(1);
        });

        this.container.addEventListener('mouseenter', () => this.stopAutoplay());
        this.container.addEventListener('mouseleave', () => this.startAutoplay());

        document.addEventListener('visibilitychange', () => {
            document.hidden ? this.stopAutoplay() : this.startAutoplay();
        });
    }

    goToSlide(index) {
        if (this.isTransitioning || this.images.length <= 1) return;

        const nextIndex = (index + this.images.length) % this.images.length;
        if (nextIndex === this.currentIndex) return;

        this.isTransitioning = true;
        this.currentIndex = nextIndex;
        this.updateDisplay();

        setTimeout(() => {
            this.isTransitioning = false;
        }, 600);
    }

    nextSlide() {
        this.goToSlide(this.currentIndex + 1);
    }

    previousSlide() {
        this.goToSlide(this.currentIndex - 1);
    }

    updateDisplay() {
        this.track.style.transform = `translateX(${-this.currentIndex * 100}%)`;

        this.dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });

        const thumbnails = this.thumbnailsContainer.querySelectorAll('.carousel-thumbnail');
        thumbnails.forEach((thumbnail, index) => {
            thumbnail.classList.toggle('active', index === this.currentIndex);
        });
        this.scrollThumbnailIntoView(thumbnails[this.currentIndex]);

        this.progressBar.style.width = `${((this.currentIndex + 1) / this.images.length) * 100}%`;
        this.currentSlideSpan.textContent = this.currentIndex + 1;
        this.announcement.textContent = `Image ${this.currentIndex + 1} sur ${this.images.length}`;
    }

    // Fait défiler la bande de miniatures sans faire sauter la page quand la galerie n'est pas visible.
    scrollThumbnailIntoView(thumbnail) {
        if (!thumbnail) return;

        const galleryRect = this.container.getBoundingClientRect();
        if (galleryRect.top >= window.innerHeight || galleryRect.bottom <= 0) return;

        const containerRect = this.thumbnailsContainer.getBoundingClientRect();
        const thumbnailRect = thumbnail.getBoundingClientRect();
        if (thumbnailRect.left < containerRect.left || thumbnailRect.right > containerRect.right) {
            thumbnail.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
    }

    startAutoplay() {
        if (this.autoplayInterval || this.images.length <= 1 || this.isModalOpen) return;

        this.autoplayInterval = setInterval(() => {
            if (!this.isTransitioning) this.nextSlide();
        }, this.autoplayDelay);
    }

    stopAutoplay() {
        clearInterval(this.autoplayInterval);
        this.autoplayInterval = null;
    }

    openModal() {
        this.isModalOpen = true;
        this.stopAutoplay();
        this.updateModalDisplay();
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        this.modal.focus();
    }

    closeModal() {
        this.isModalOpen = false;
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
        this.container.focus();
        this.startAutoplay();
    }

    modalStep(step) {
        this.goToSlide(this.currentIndex + step);
        this.updateModalDisplay();
    }

    updateModalDisplay() {
        this.modalImage.src = this.images[this.currentIndex];
        this.modalImage.alt = `Concert ${this.title}, photo ${this.currentIndex + 1}`;
        this.modalCurrentSlide.textContent = this.currentIndex + 1;
    }
}

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', () => {
    const eventId = new URLSearchParams(window.location.search).get('event') || 'chazil';
    const event = eventData[eventId];

    if (!event) {
        window.location.href = 'index.html#evenements';
        return;
    }

    populateEventContent(event);
    updateSeo(eventId, event);
    initShareButtons(event);

    console.log('%c🎭 Bienvenue sur Euromag Fusion!', 'color: #6366f1; font-size: 24px; font-weight: bold;');
    console.log('%cSite développé par SL avec ❤️ pour promouvoir la culture algérienne', 'color: #ec4899; font-size: 14px;');
});

// ===== CONTENU DE L'ÉVÉNEMENT =====
function populateEventContent(event) {
    const setText = (id, text) => { document.getElementById(id).textContent = text; };

    setText('eventTitle', event.title);
    setText('eventDate', event.date);
    setText('eventLocation', event.location);
    setText('eventType', event.type);
    setText('breadcrumbTitle', event.title);
    setText('sidebarDate', event.date);
    setText('sidebarLocation', event.location);
    setText('sidebarTime', event.time);
    setText('sidebarPrice', event.price);

    setupHeroBanner(event);

    document.getElementById('eventFullDescription').innerHTML = event.description;

    if (event.reservation) {
        document.getElementById('reservationButton').href = event.reservation;
        document.getElementById('reservationCard').hidden = false;
        document.getElementById('yassirNote').hidden = !/yassir/i.test(event.reservation);

        const tutoButton = document.getElementById('tutoButton');
        if (event.tutorialVideo) {
            tutoButton.dataset.tuto = event.tutorialVideo;
            tutoButton.hidden = false;
            if (event.autoplayTutorial) ModalManager.open('tutoModal', tutoButton);
        }
    }

    populateProgram(event.program);

    const carousel = document.getElementById('galleryCarousel');
    if (event.gallery?.length) {
        new GalleryCarousel(carousel, event.gallery, event.title);
    } else {
        carousel.closest('.gallery-section').hidden = true;
    }
}

// ===== RÉFÉRENCEMENT =====
// Titre, description, adresse officielle et données structurées propres à chaque concert.
const SITE_URL = 'https://www.euromagfusion.com';
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre',
    'novembre', 'décembre'];

function updateSeo(eventId, event) {
    const url = `${SITE_URL}/event-details?event=${encodeURIComponent(eventId)}`;
    const absolute = path => new URL(path, `${SITE_URL}/`).href;
    // « LILA BORSALI » -> « Lila Borsali »
    const name = event.title.toLowerCase().replace(/(^|[\s-])\p{L}/gu, letter => letter.toUpperCase());
    const date = event.date.toLowerCase();
    const [day, month, year] = date.split(' ');
    const isoDate = `${year}-${String(MONTHS.indexOf(month) + 1).padStart(2, '0')}-${day.padStart(2, '0')}`;
    const [start, end] = event.time.split(' - ').map(time => `${isoDate}T${time.replace('h', ':')}:00`);
    const isPast = new Date(end) < new Date();
    const [venue] = event.location.split(', ');
    const [, street, postalCode] = event.location.match(/, (.+), (\d{5}) /) || [];

    const title = `${name} en concert à Paris, ${date} | Euromag Fusion`;
    const description = `${name} en concert le ${date} (${venue}, Paris). ` + (isPast
        ? 'Revivez la soirée : artistes, programme et photos.'
        : 'Artistes, programme, horaires, tarifs et réservation des places.');

    document.title = title;
    setHeadTag('meta[name="description"]', 'content', description);
    setHeadTag('meta[property="og:title"]', 'content', title);
    setHeadTag('meta[property="og:description"]', 'content', description);
    setHeadTag('meta[property="og:image"]', 'content', absolute(event.image));

    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = url;
    document.head.append(canonical);

    const musicEvent = {
        '@type': 'MusicEvent',
        name: `${name} en concert à Paris`,
        description,
        url,
        image: [event.image, event.imageMobile].filter(Boolean).map(absolute),
        startDate: start,
        endDate: end,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: {
            '@type': 'Place',
            name: venue,
            address: {
                '@type': 'PostalAddress',
                streetAddress: street,
                postalCode,
                addressLocality: 'Paris',
                addressCountry: 'FR'
            }
        },
        performer: name.split(/, | & /).map(artist => ({ '@type': 'MusicGroup', name: artist })),
        organizer: { '@type': 'Organization', name: 'Euromag Fusion', url: `${SITE_URL}/` }
    };

    if (event.reservation && !isPast) {
        musicEvent.offers = {
            '@type': 'Offer',
            url: event.reservation,
            price: parseFloat(event.price),
            priceCurrency: 'EUR',
            availability: 'https://schema.org/InStock'
        };
    }

    const breadcrumb = {
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name, item: url }
        ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': [musicEvent, breadcrumb] });
    document.head.append(script);
}

function setHeadTag(selector, attribute, value) {
    document.querySelector(selector)?.setAttribute(attribute, value);
}

// Bannière : affichée seule, au format fixe du cadre (voir styles-event-details.css).
// Version mobile facultative (imageMobile), utilisée jusqu'à 768 px de large.
function setupHeroBanner(event) {
    const banner = document.getElementById('eventHeroBg');
    const mobileSource = document.getElementById('eventHeroSourceMobile');

    if (event.imageMobile) {
        mobileSource.srcset = event.imageMobile;
    } else {
        mobileSource.remove();
    }

    banner.alt = event.title;
    banner.src = event.image;
}

function populateProgram(program) {
    const programTimeline = document.getElementById('programTimeline');

    programTimeline.innerHTML = program.map(item => `
        <div class="program-item">
            <div class="program-time">${item.time}</div>
            <div class="program-title">${item.title}</div>
            <div class="program-description">${item.description}</div>
        </div>
    `).join('');
}

// ===== PARTAGE =====
function initShareButtons(event) {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`${event.title} - Découvrez cet événement culturel algérien`);
    const shareUrls = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
        twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
        whatsapp: `https://wa.me/?text=${text}%20${url}`,
        telegram: `https://t.me/share/url?url=${url}&text=${text}`
    };

    document.querySelectorAll('[data-share]').forEach(button => {
        button.addEventListener('click', () => {
            const network = button.dataset.share;
            if (network === 'copy') {
                copyLink();
            } else {
                window.open(shareUrls[network], '_blank', 'noopener');
            }
        });
    });
}

async function copyLink() {
    try {
        await navigator.clipboard.writeText(window.location.href);
        showNotification('Lien copié dans le presse-papiers !', 'success', 3000);
    } catch {
        showNotification('Impossible de copier le lien', 'error', 3000);
    }
}
