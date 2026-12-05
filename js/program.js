// STL Come-back : contenu du programme
// Cycle 2 · Cross-training en ateliers (6 semaines, 2 séances / semaine)
// Les vidéos « yt() » ont toutes été vérifiées (existence + titre) via l'API oEmbed de YouTube le 05/12/2026.

const yt = (id) => `https://www.youtube.com/watch?v=${id}`;

const PROGRAM = {
  title: 'STL Come-back',
  cycle: 'Cycle 2 · Cross-training en ateliers',

  // Format des ateliers par semaine : travail / récup (s), nombre de tours, récup entre tours (s), effort visé, finisher
  weeks: [
    { n: 1, name: 'Découverte', work: 30, rest: 30, rounds: 3, br: 90, rpe: '5', finisher: 0,
      goal: "Apprendre les 6 ateliers et le rythme 30\"/30\" sur 3 tours. Effort facile (5/10) : on cherche les bonnes charges et les bonnes variantes. Bilan de départ à la séance A." },
    { n: 2, name: 'Ancrage', work: 30, rest: 30, rounds: 3, br: 90, rpe: '6', finisher: 4,
      goal: "Même format, effort modéré (6/10). Premier finisher court en fin d'ateliers." },
    { n: 3, name: 'Développement', work: 40, rest: 20, rounds: 3, br: 90, rpe: '7', finisher: 6,
      goal: "L'effort passe à 40\" et la récup tombe à 20\". Les ateliers s'enchaînent vraiment : effort 7/10." },
    { n: 4, name: 'Intensification', work: 40, rest: 20, rounds: 4, br: 60, rpe: '7-8', finisher: 0,
      goal: "4 tours en 40\"/20\" avec seulement 1' entre les tours : la semaine la plus volumineuse. Pas de finisher, le vélo est long. Garder une technique propre jusqu'au dernier tour." },
    { n: 5, name: 'Pic', work: 45, rest: 15, rounds: 3, br: 120, rpe: '8', finisher: 3,
      goal: "45\"/15\" : récup très courte, c'est la semaine la plus intense du cycle (8/10). 3 tours, 2' entre les tours pour souffler, finisher très court." },
    { n: 6, name: 'Récupération & bilan', work: 30, rest: 30, rounds: 3, br: 90, rpe: '5-6', finisher: 0,
      goal: "On redescend en 30\"/30\" pour récupérer, puis bilan final à la séance B. Export du bilan PDF." },
  ],

  // Les ateliers. shoulder : 'repos' (épaule au repos) ou 'deux bras' (épaule sollicitée, toujours à deux bras, sous la hauteur des épaules)
  exercises: {
    // ---------- Séance A : jambes et gainage (épaule au repos) ----------
    squatbox: {
      tip: 'Charge collée à la poitrine, fesses vers la box, pousse dans les talons.',
      name: 'Squat gobelet sur box', shoulder: 'repos', kind: 'charge',
      muscles: 'Quadriceps, fessiers, gainage', video: yt('QNPVhVsJS2A'), videoAlt: yt('D1IEI-lfLxU'),
      cues: ['Haltère ou kettlebell tenu contre la poitrine, coudes serrés', 'Reculer les fesses jusqu’à effleurer la box, puis remonter en poussant dans les talons', 'Rythme régulier, sans rebondir sur la box'],
      caution: 'Épaule : la charge reste collée à la poitrine, les bras ne se lèvent pas. Dos : descendre seulement jusqu’à la box.',
      alt: 'Squat au poids du corps sur box, bras croisés sur la poitrine.',
    },
    genoudebout: {
      tip: 'Un pied devant, pousse dans le talon pour te relever, redescends un genou après l’autre.',
      name: 'Genou au sol / debout alterné', shoulder: 'repos', kind: 'charge',
      muscles: 'Quadriceps, fessiers, équilibre, gainage', video: yt('a2uFRFP1Scs'), videoAlt: yt('qNw1VXN4BGs'),
      cues: ['Départ à genoux sur un tapis ou un coussin, buste droit', 'Poser un pied devant, se relever en poussant dans le talon avant, puis ramener l’autre pied', 'Redescendre un genou après l’autre et changer de jambe d’appui à chaque répétition'],
      caution: 'Épaule au repos : les mains ne poussent pas sur les cuisses ni au sol. Dos : buste droit, descente contrôlée. Genoux toujours sur un coussin.',
      alt: 'Montées sur box au poids du corps.',
    },
    stepup: {
      tip: 'Pousse dans le talon sur la box, redescends en contrôlant.',
      name: 'Montées sur box alternées (step-up)', shoulder: 'repos', kind: 'charge',
      muscles: 'Fessiers, quadriceps, équilibre', video: yt('sSOz4NMosWA'), videoAlt: yt('8vefcSuGUvw'),
      cues: ['Box ou step bas (hauteur sous le genou)', 'Monter en poussant dans le talon de la jambe posée sur la box, alterner à chaque répétition', 'Redescendre en contrôlant, sans sauter'],
      caution: 'Commencer au poids du corps. Ensuite, haltères légers tenus bras le long du corps, des deux côtés.',
      alt: 'Fente arrière avec appui à une barre.',
    },
    hipthrust: {
      tip: 'Barre dans le pli de la hanche, serre les fessiers en haut, sans cambrer.',
      name: 'Hip thrust à la barre lestée', shoulder: 'repos', kind: 'charge',
      muscles: 'Fessiers, ischio-jambiers', video: yt('hb85uU37GRg'), videoAlt: yt('289C8n562vs'),
      cues: ['Haut du dos sur un banc, barre lestée posée dans le pli de la hanche avec une mousse ou une serviette', 'Pieds à plat, écartés largeur de hanches : en haut, les tibias sont verticaux', 'Monter en serrant les fessiers, menton rentré, puis redescendre en contrôlant'],
      caution: 'Dos : en haut, bassin légèrement basculé vers l’arrière, le bas du dos ne se creuse pas. Charge légère au départ (barre seule ou petits disques), puis progresser. Épaule : les mains tiennent seulement la barre en place, elles ne tirent pas.',
      alt: 'Pont fessier au sol, haltère posé sur les hanches.',
    },
    farmer: {
      tip: 'Épaules basses, buste droit, petits pas rapides.',
      name: 'Marche du fermier (deux charges)', shoulder: 'deux bras', kind: 'charge',
      muscles: 'Gainage, avant-bras, stabilité des épaules', video: yt('C-WP-tsb01c'), videoAlt: yt('yy-xTL4jdjY'),
      cues: ['Une charge dans chaque main, toujours le même poids des deux côtés', 'Épaules basses et en arrière, buste droit, petits pas rapides', 'Faire des allers-retours sur 10 à 15 m'],
      caution: 'Épaule : charge légère au départ (4 à 8 kg par main). Jamais une seule charge d’un côté. Arrêter si l’épaule opérée tire.',
      alt: 'Tenue statique des deux charges, debout, bras le long du corps.',
    },
    extjambes: {
      tip: 'Bas du dos plaqué au sol, tends les jambes en soufflant.',
      name: 'Extension des jambes, couché sur le dos', shoulder: 'repos', kind: 'gainage',
      muscles: 'Abdominaux (transverse, grand droit), stabilité du bassin', video: yt('FpAv9B1ryeE'), videoAlt: yt('UvcTNVbjTYo'),
      cues: ['Allongée sur le dos, bras posés au sol le long du corps, genoux ramenés au-dessus des hanches', 'Tendre les deux jambes devant soi en soufflant, à une hauteur qui permet de garder le bas du dos plaqué', 'Ramener les genoux et recommencer, sans élan'],
      caution: 'Dos : plus les jambes descendent, plus c’est dur. Si le bas du dos se décolle, tendre les jambes plus haut ou une seule jambe à la fois. Épaule au repos : les bras restent posés.',
      alt: 'Extension d’une jambe à la fois.',
    },

    // ---------- Séance B : corps entier (épaule seulement à deux bras) ----------
    triceps: {
      tip: 'Coudes collés au corps, seuls les avant-bras bougent.',
      name: 'Extension triceps à la poulie ou à l’élastique (deux bras)', shoulder: 'deux bras', kind: 'charge',
      muscles: 'Triceps, gainage', video: yt('jUUtHr42ra0'), videoAlt: yt('IH3w7O5UWKU'),
      cues: ['Debout face à la poulie haute (corde ou barre) ou à un élastique accroché en hauteur, une main de chaque côté', 'Coudes collés contre le corps, à hauteur de la taille : pousser vers le bas jusqu’à bras tendus', 'Remonter lentement jusqu’à hauteur de poitrine, sans que les coudes avancent ni que les épaules montent'],
      caution: 'Épaule : les coudes restent le long du corps, les mains ne remontent jamais au-dessus de la poitrine. Toujours à deux bras, charge légère. Version au-dessus de la tête exclue.',
      alt: 'Curl biceps aux haltères, deux bras ensemble, coudes collés au corps.',
    },
    kbdeadlift: {
      tip: 'Dos plat, ce sont les hanches qui travaillent.',
      name: 'Soulevé de terre kettlebell depuis une box', shoulder: 'deux bras', kind: 'charge',
      muscles: 'Fessiers, ischio-jambiers, dos', video: yt('7SeG6G64zCA'), videoAlt: yt('dKb9-lTa8dQ'),
      cues: ['Kettlebell posée sur une box basse ou un step (on ne descend pas jusqu’au sol)', 'Reculer les fesses, dos plat, saisir la poignée à deux mains, bras tendus', 'Se relever en poussant dans les talons et en serrant les fessiers'],
      caution: 'Dos (lombalgie récente) : charge modérée, dos neutre, aucune douleur. Les bras ne tirent pas : ce sont les hanches qui travaillent.',
      alt: 'Pont fessier au sol.',
    },
    medball: {
      tip: 'Deux mains, à hauteur de poitrine, jamais au-dessus de la tête.',
      name: 'Lancer de ballon médicinal poitrine (deux mains)', shoulder: 'deux bras', kind: 'charge',
      muscles: 'Pectoraux, triceps, gainage, explosivité', video: yt('0lokMwv2tq4'), videoAlt: yt('FKReJaAUKsk'),
      cues: ['Face à un mur, à 1 à 2 m, ballon tenu à deux mains contre la poitrine', 'Pousser le ballon droit devant, à hauteur de poitrine, et le rattraper à deux mains', 'Semaines 1-2 : pousser sans lâcher le ballon'],
      caution: 'Épaule : ballon léger (1 à 3 kg), jamais au-dessus de la tête, toujours à deux mains.',
      alt: 'Poussée à deux mains d’un élastique accroché derrière soi.',
    },
    fentes: {
      tip: 'Buste droit, genou arrière vers le sol, pousse dans le talon avant.',
      name: 'Fentes arrière alternées', shoulder: 'repos', kind: 'charge',
      muscles: 'Fessiers, quadriceps, équilibre', video: yt('Zz8DrsAUIZo'), videoAlt: yt('9i4YcNHiKbU'),
      cues: ['Reculer une jambe, descendre le genou arrière vers le sol, buste droit', 'Revenir en poussant dans le talon de la jambe avant, alterner', 'Amplitude confortable, sans à-coups'],
      caution: 'Poids du corps au départ, puis haltères légers bras le long du corps, des deux côtés. Se tenir à une barre si l’équilibre manque.',
      alt: 'Step-up sur box.',
    },
    tirage: {
      tip: 'Deux bras, coudes près du corps, serre les omoplates.',
      name: 'Tirage horizontal à l’élastique (deux bras)', shoulder: 'deux bras', kind: 'charge',
      muscles: 'Milieu du dos, arrière d’épaule, coiffe', video: yt('iHk47Ot8WL4'), videoAlt: yt('WugbiYEF5z4'),
      cues: ['Élastique accroché à hauteur de poitrine, une poignée dans chaque main', 'Tirer vers le nombril en serrant les omoplates, coudes près du corps', 'Revenir lentement, sans hausser les épaules'],
      caution: 'Épaule : toujours à deux bras, élastique léger à moyen, aucune douleur.',
      alt: 'Rowing assis à la poulie basse, prise neutre.',
    },
    pallof: {
      tip: 'Pousse droit devant et ne laisse pas le buste tourner.',
      name: 'Pallof press (anti-rotation)', shoulder: 'deux bras', kind: 'gainage',
      muscles: 'Obliques, gainage anti-rotation', video: yt('dBAmQ9bx3JA'), videoAlt: yt('LA6Uc5yIV1c'),
      cues: ['De profil par rapport à l’élastique ou à la poulie (hauteur poitrine), poignée tenue à deux mains', 'Pousser droit devant, tenir 2 s sans laisser le buste tourner, revenir', 'Changer de côté à chaque tour'],
      caution: 'Les deux mains restent sur la poignée. Excellent pour le dos : le tronc résiste à la rotation.',
      alt: 'Extension des jambes, couché sur le dos.',
    },
  },

  sessions: {
    A: { name: 'Jambes & gainage', short: 'Jambes & gainage', list: ['squatbox', 'genoudebout', 'stepup', 'hipthrust', 'farmer', 'extjambes'],
         finisher: { name: 'EMOM squats sur box', how: 'Au début de chaque minute : 10 squats sur box au poids du corps, puis récupère jusqu’à la minute suivante.', reps: '10 squats', video: null },
         cooldown: ['Vélo très facile 3 min', 'Quadriceps debout en se tenant – 2 × 20 s par jambe', 'Fessiers allongée (jambe en « 4 ») – 2 × 20 s', 'Ischio-jambiers allongée avec une sangle – 2 × 20 s', 'Respiration lente allongée, 1 min'] },
    B: { name: 'Corps entier', short: 'Corps entier', list: ['triceps', 'kbdeadlift', 'medball', 'fentes', 'tirage', 'pallof'],
         finisher: { name: 'Tabata vélo', how: '20" d’accélération sur le vélo / 10" de pédalage très lent. Aucune sollicitation de l’épaule.', reps: 'vélo', video: null, tabata: true },
         cooldown: ['Vélo très facile 3 min', 'Étirement pectoraux au mur, bras bas (sans douleur) – 2 × 20 s', 'Étirement dos : mains sur un banc, reculer les fesses – 2 × 20 s', 'Mollets contre le mur – 20 s par jambe', 'Respiration lente allongée, 1 min'] },
  },

  // Échauffement : les mêmes exercices que le programme de Jallal (Cycle Métabolique), avec la version épaule d'Estelle quand il le faut.
  warmup: {
    common: [
      { id: 'bretzel', name: 'Préparation du pilier · Bretzel stretch', dose: '5 par côté', video: yt('r5n_PKqdUyw') },
      { id: 'ischio', name: 'Étirement ischio-jambiers jambe fléchie', dose: '5 par côté', video: yt('RxEd4pN7CDs') },
      { id: 'ours', name: 'Position ours vers planche', dose: '5 · épaule : appui bref, revenir en ours si l’épaule tire', video: yt('XqH46t5TD98') },
      { id: 'planinv', name: 'Planche inversée', dose: '5 · épaule : genoux pliés (position de table), mains sous les épaules, arrêter si gêne', video: yt('NdX64aO3mzk') },
      { id: 'rotext', name: 'Préparation au mouvement · Rotation externe d’épaule', dose: '10 par côté · épaule : coude collé au corps (pas bras à 90°), élastique léger', video: yt('cTPhjO1Xoow') },
      { id: 'chenille', name: 'Chenille sur place', dose: '5 · épaule : marcher les mains jusqu’à la position ours seulement', video: yt('GHvax0fMF-E') },
      { id: 'genousaut', name: 'Genou / debout / saut en longueur', dose: '5 · saut court, réception amortie', video: yt('xGtbZj9trDw') },
      { id: 'epaule', name: 'Épaulé debout – haltère', dose: '10 · épaule : tirage sans réception, extension des hanches, haltères le long du corps', video: yt('cuo-s2VQm1w') },
    ],
    A: [],
    B: [],
  },

  // Zones de puissance vélo : mêmes règles que le programme de Jallal (Cycle Métabolique).
  // Base = 95 % de la puissance moyenne du test de 20 min ; bornes en % de cette base.
  zones: [
    { z: 1, name: 'Récupération', lo: 0, hi: 0.55 },
    { z: 2, name: 'Endurance', lo: 0.70, hi: 0.75 },
    { z: 3, name: 'Tempo', lo: 0.76, hi: 0.90 },
    { z: 4, name: 'Seuil lactique', lo: 0.91, hi: 1.05 },
    { z: 5, name: 'VO2max', lo: 1.06, hi: 1.20 },
    { z: 6, name: 'Puissance anaérobie', lo: 1.21, hi: 1.50 },
    { z: 7, name: 'Sprint', lo: null, hi: null },
  ],

  tests: [
    { id: 'date', label: 'Date', type: 'date' },
    { id: 'weight', label: 'Poids', unit: 'kg', better: 'info' },
    { id: 'waist', label: 'Tour de taille (nombril)', unit: 'cm', better: 'down' },
    { id: 'hips', label: 'Tour de hanches', unit: 'cm', better: 'info' },
    { id: 'thigh', label: 'Tour de cuisse (mi-cuisse, droite)', unit: 'cm', better: 'info' },
    { id: 'arm', label: 'Tour de bras (mi-bras, côté sain)', unit: 'cm', better: 'info' },
    { id: 'hrRest', label: 'FC de repos (au réveil)', unit: 'bpm', better: 'down' },
    { id: 'chair', label: 'Lever de chaise en 30 s', unit: 'rép.', better: 'up', help: 'Chaise sans accoudoirs contre un mur, bras croisés sur la poitrine : nombre de levers complets en 30 s (Rikli & Jones).' },
    { id: 'plank', label: 'Gainage planche sur genoux (max 2 min)', unit: 's', better: 'up', help: 'Arrêter dès que l’alignement se perd ou à 120 s. Même version au début et à la fin.' },
    { id: 'squat1', label: 'Squats sur box en 1 min', unit: 'rép.', better: 'up', help: 'Même box, poids du corps, bras croisés : nombre de squats complets (fesses qui effleurent la box) en 1 minute.' },
    { id: 'p20', label: 'Vélo : puissance moyenne sur 20 min', unit: 'W', better: 'up', help: 'Le test de 20 min (voir l’onglet Infos). Le résultat du départ règle les zones de puissance du cardio.' },
    { id: 'backPain', label: 'Douleur dos au repos', unit: '/10', better: 'down' },
    { id: 'shoulderPain', label: 'Douleur épaule au repos', unit: '/10', better: 'down' },
  ],

  safety: [
    "Avant de commencer : faire valider ce nouveau format par le chirurgien ou le kinésithérapeute (épaule opérée, lombalgie récente).",
    "Règle de l’épaule : soit l’épaule reste au repos, soit elle travaille à deux bras, sous la hauteur des épaules, avec une charge légère. Jamais de travail à un seul bras pour l’épaule.",
    "Règle de la douleur : une gêne jusqu’à 3/10 pendant l’effort est acceptable si elle disparaît le lendemain. Au-delà, ou si c’est pire le lendemain, prendre la variante plus facile de l’atelier.",
    "Douleur vive, irradiation dans la jambe, fourmillements, ou douleur d’épaule la nuit : arrêter et consulter.",
    "Exclus de ce cycle : burpees, pompes au sol, tractions, dips, développé ou lancer au-dessus de la tête (wall ball, thruster, arraché, épaulé-jeté), swing kettlebell, appuis prolongés sur les mains, tout exercice d’épaule à un seul bras, soulevé de terre lourd.",
    "La qualité avant la vitesse : en cross-training on cherche à enchaîner, mais une répétition mal faite ne compte pas. Ralentir plutôt que de perdre la technique.",
    "Expirer pendant l’effort, ne jamais bloquer la respiration.",
  ],

  why: [
    ['Ateliers enchaînés', 'Le format cross-training (travail court, récup courte, plusieurs tours) fait travailler en même temps la force et le cardio, en moins de temps.'],
    ['Progression par le temps', 'On ne change pas les exercices : on allonge le travail (30" → 45"), on raccourcit la récup (30" → 15") et on ajoute des tours. Plus simple et plus sûr que d’augmenter brutalement les charges.'],
    ['Épaule protégée', 'Séance A : épaule au repos. Séance B : épaule sollicitée uniquement à deux bras et sous la hauteur des épaules (extension triceps coudes au corps, tirage, lancer poitrine, Pallof).'],
    ['Cardio à part, guidé par les watts', 'Après les ateliers, le même programme vélo que Jallal, réglé sur sa propre puissance : un test de 20 min fixe ses zones, puis chaque intervalle a une plage de watts précise. Plus fiable que la fréquence cardiaque.'],
    ['Dos protégé', 'Charnière de hanche depuis une box, gainage dos plaqué au sol (extension des jambes) et anti-rotation (Pallof) plutôt que crunchs.'],
    ['Effort 1-10', 'Pas de charge maximale : chaque atelier se règle à l’effort visé de la semaine.'],
  ],

  next: [
    { title: 'Cycle 3 · Cross-training intensifié (6 semaines)', points: [
      'Passer à 3 séances par semaine : les 2 séances d’ateliers + 1 séance cardio seule (vélo) pour approcher les 150 min d’endurance par semaine recommandées par l’OMS.',
      'Nouveaux formats : AMRAP (le plus de tours possible en un temps donné) et « for time » courts, avec comptage des répétitions.',
      'Épaule : avec l’accord du kiné, réintroduire des pompes inclinées sur box puis un développé léger aux haltères à deux bras.',
      'Semaine 6 allégée + nouveaux tests.',
    ] },
  ],

  sources: [
    { t: 'OMS – Lignes directrices sur l’activité physique et la sédentarité (2020)', u: 'https://www.who.int/europe/fr/publications/i/item/9789240014886' },
    { t: 'HAS – Lombalgie commune : éviter le passage à la chronicité (2019)', u: 'https://www.has-sante.fr/jcms/pprd_2974152/fr/lombalgie-commune-eviter-le-passage-a-la-chronicite' },
    { t: 'HSS – Rééducation après réparation de la coiffe des rotateurs', u: 'https://www.hss.edu/HSSRehabilitationClinicalGuidelines-Shou.pdf' },
    { t: 'Oxford University Hospitals (NHS) – Après une réparation de la coiffe', u: 'https://ulive.ouh.nhs.uk/media/k3gdunou/rotator-cuff-repair.pdf' },
    { t: 'Test du lever de chaise en 30 s (Rikli & Jones)', u: 'https://www.sralab.org/rehabilitation-measures/30-second-sit-stand-test' },
    { t: 'HIIT chez les femmes d’âge moyen (Frontiers in Physiology, 2026)', u: 'https://www.frontiersin.org/journals/physiology/articles/10.3389/fphys.2026.1778052/full' },
  ],
};

// ---------- Cardio vélo : programme identique à celui de Jallal (Cycle Métabolique) ----------
// Séance A = sa séance #1, séance B = sa séance #2, semaine par semaine. Échauffement 5' en zone 2 et retour au calme 5' en zone 1.
/* seq items: [seconds, zone, note]; brep() repeats a block and labels each interval with its position */
const brep=(n,items,label)=>{const out=[];for(let i=0;i<n;i++)items.forEach(([d,z,note])=>out.push({d,z,note:note||"",pos:label?label+" · "+(i+1)+"/"+n:""}));return out};
const one=(d,z,note,label)=>brep(1,[[d,z,note]],label);
/* first sprint block: 15" on séance #1, 20" on séance #2 */
const sprint=s1=>({title:"Sprints > 120 rpm",lines:[`10 × (${s1}" sprint / 45" récup)`,"2' endurance","10 × (20\" sprint / 40\" récup)","3' endurance","8 × (10\"/10\" – 20\"/20\" – 30\"/30\") sprint / récup"],
  seq:[...brep(10,[[s1,7,"> 120 rpm"],[45,1]],`Sprints ${s1}"/45"`),...one(120,2),...brep(10,[[20,7,"> 120 rpm"],[40,1]],"Sprints 20\"/40\""),...one(180,2),...brep(8,[[10,7],[10,1],[20,7],[20,1],[30,7],[30,1]],"10-20-30")]});
const MON12={title:"VO2max 4'/1' + paliers",lines:["4 × (4' VO2max / 1' récup)","4 × paliers de 1' : endurance → tempo → seuil → VO2max → puissance (80–100 rpm)"],
  seq:[...brep(4,[[240,5],[60,1]],"VO2max 4'/1'"),...brep(4,[[60,2,"80–100 rpm"],[60,3,"80–100 rpm"],[60,4,"80–100 rpm"],[60,5,"80–100 rpm"],[60,6,"80–100 rpm"]],"Paliers")]};
const WED12={title:"Seuil 8' + VO2max 4' + 40/20",lines:["2 × (8' seuil / 2' récup)","2 × (4' VO2max / 1' récup)","5 × (40\" endurance / 20\" VO2max)","1' récup","5 × (40\" endurance / 20\" VO2max)"],
  seq:[...brep(2,[[480,4],[120,1]],"Seuil 8'/2'"),...brep(2,[[240,5],[60,1]],"VO2max 4'/1'"),...brep(5,[[40,2],[20,5]],"40/20 · série 1"),...one(60,1),...brep(5,[[40,2],[20,5]],"40/20 · série 2")]};
const WED45={title:"Pyramide anaérobie + 20/10",lines:["2 × pyramide puissance anaérobie : 1' – 2' – 3' – 3' – 2' – 1' (1' récup après chaque)","3' récup en endurance","10 × (20\" fort / 10\" facile)"],
  seq:[...brep(2,[[60,6],[60,1],[120,6],[60,1],[180,6],[60,1],[180,6],[60,1],[120,6],[60,1],[60,6],[60,1]],"Pyramide"),...one(180,2),...brep(10,[[20,6],[10,1]],"20/10")]};
const BIKE={
 "A":[MON12,MON12,
  {title:"VO2max court + seuil",lines:["3 × (40\"/20\" – 60\"/60\" – 40\"/20\" – 60\"/60\") en VO2max","5 × (90\" seuil / 30\" récup)","2' récup","5 × (90\" seuil / 30\" récup)"],seq:[...brep(3,[[40,5],[20,1],[60,5],[60,1],[40,5],[20,1],[60,5],[60,1]],"40/20 – 60/60"),...brep(5,[[90,4],[30,1]],"Seuil 90\"/30\" · série 1"),...one(120,1),...brep(5,[[90,4],[30,1]],"Seuil 90\"/30\" · série 2")]},
  {title:"Puissance anaérobie 1'/1'",lines:["15 × (1' puissance anaérobie à 100 rpm / 1' récup)","2' récup","3 × (2' VO2max / 1' récup)","6 × (20\" puissance anaérobie / 10\" récup)"],
   seq:[...brep(15,[[60,6,"100 rpm"],[60,1]],"1'/1'"),...one(120,1),...brep(3,[[120,5],[60,1]],"VO2max 2'/1'"),...brep(6,[[20,6],[10,1]],"20/10")]},
  {title:"Puissance anaérobie 1'/1' + VO2max 2'/3'",lines:["15 × (1' puissance anaérobie à 100 rpm / 1' récup)","2' récup","2 × (2' VO2max / 3' récup)","6 × (20\" puissance anaérobie / 10\" récup)"],
   seq:[...brep(15,[[60,6,"100 rpm"],[60,1]],"1'/1'"),...one(120,1),...brep(2,[[120,5],[180,1]],"VO2max 2'/3'"),...brep(6,[[20,6],[10,1]],"20/10")]},
  sprint(15)],
 "B":[WED12,WED12,
  {title:"Seuil + VO2max en selle, 40/20 en danseuse",lines:["En selle : 4 × (4' seuil + 3' VO2max / 1' récup)","En danseuse : 10 × (40\" endurance / 20\" VO2max)"],
   seq:[...brep(4,[[240,4,"En selle"],[180,5,"En selle"],[60,1]],"En selle"),...brep(10,[[40,2],[20,5,"En danseuse"]],"40/20 en danseuse")]},
  WED45,WED45,sprint(20)]
};
PROGRAM.bike = BIKE;
PROGRAM.bikeAim = ['Endurance-force – fondations', 'Endurance-force – fondations', 'Tolérance lactique', 'Endurance de force / tolérance lactique', 'Puissance anaérobie', 'Puissance maximale'];
PROGRAM.bikeLines = (b) => ['Échauffement 5\' (zone 2)', ...b.lines, 'Retour au calme 5\' (zone 1)'];

// Liste ordonnée des 12 séances
PROGRAM.nWeeks = PROGRAM.weeks.length;
PROGRAM.order = [];
for (let w = 1; w <= PROGRAM.nWeeks; w++) for (const s of ['A', 'B']) PROGRAM.order.push(`${w}-${s}`);
PROGRAM.testKeys = { initial: '1-A', final: `${PROGRAM.nWeeks}-B` };

// Phases du minuteur des ateliers : [{k:'prep'|'work'|'rest'|'round', d, t, sub, pos, ex}]
PROGRAM.circuit = (key) => {
  const [w, s] = key.split('-'), W = PROGRAM.weeks[w - 1], list = PROGRAM.sessions[s].list;
  const P = [{ k: 'prep', d: 10, t: 'Prépare-toi', sub: PROGRAM.exercises[list[0]].name }];
  for (let r = 1; r <= W.rounds; r++) {
    list.forEach((id, i) => {
      P.push({ k: 'work', d: W.work, t: PROGRAM.exercises[id].name, ex: id, pos: `Tour ${r}/${W.rounds} · Atelier ${i + 1}/${list.length}` });
      const last = i === list.length - 1;
      if (!last) P.push({ k: 'rest', d: W.rest, t: 'Récupération', pos: `Tour ${r}/${W.rounds}` });
      else if (r < W.rounds) P.push({ k: 'round', d: W.br, t: 'Récup entre les tours', sub: 'Bois un peu, prépare le 1er atelier', pos: `Tour ${r}/${W.rounds} terminé` });
    });
  }
  return linkNext(P);
};
PROGRAM.finisher = (key) => {
  const [w, s] = key.split('-'), n = PROGRAM.weeks[w - 1].finisher, F = PROGRAM.sessions[s].finisher;
  if (!n) return null;
  const P = [{ k: 'prep', d: 10, t: 'Prépare-toi', sub: F.name }];
  if (F.tabata) for (let i = 1; i <= n; i++) { P.push({ k: 'work', d: 20, t: 'Accélère !', sub: 'Vélo', pos: `Tabata ${i}/${n}` }); if (i < n) P.push({ k: 'rest', d: 10, t: 'Pédale lentement', pos: `Tabata ${i}/${n}` }); }
  else for (let i = 1; i <= n; i++) P.push({ k: 'work', d: 60, t: F.reps, sub: 'Puis récupère jusqu’à la minute suivante', pos: `Minute ${i}/${n}` });
  return linkNext(P);
};
function linkNext(P) { for (let i = 0; i < P.length; i++) { const n = P.slice(i + 1).find((p) => p.k === 'work'); P[i].next = n ? n.t : null; } return P; }
// watts(z) -> texte de la plage de puissance (ou du % si le test n'est pas encore fait)
PROGRAM.cardioPhases = (key, watts) => {
  const [w, s] = key.split('-'), B = PROGRAM.bike[s][w - 1], P = [{ k: 'prep', d: 10, t: 'Prépare-toi', sub: 'Vélo · ' + B.title }];
  [{ d: 300, z: 2, note: '', pos: '', t: 'Échauffement' }, ...B.seq, { d: 300, z: 1, note: '', pos: '', t: 'Retour au calme' }]
    .forEach((x) => { const Z = PROGRAM.zones[x.z - 1]; P.push({ k: x.z >= 3 ? 'work' : 'rest', z: x.z, d: x.d, t: x.t || Z.name, sub: `Zone ${x.z} · ${watts(x.z)}${x.note ? ' · ' + x.note : ''}`, pos: x.pos }); });
  return linkNext(P);
};
PROGRAM.duration = (P) => (P ? P.filter((p) => p.k !== 'prep').reduce((a, p) => a + p.d, 0) : 0);
