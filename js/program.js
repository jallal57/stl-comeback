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
  // Exercices repris du programme de Jallal (Cycle #1 - Fondations, 06/12/2026).
  exercises: {
    // Abdos et gainage font partie des deux séances : Pallof + gainage latéral (A), Russian twist (B).
    // ---------- Séance A : haut du corps + gainage (genou au repos) ----------
    devcouche: {
      tip: 'Hanches décollées du banc, coudes à 45°, descente lente.',
      name: 'Développé couché haltères – hanches dehors', shoulder: 'deux bras', kind: 'charge',
      muscles: 'Pectoraux, triceps, fessiers, gainage', video: yt('HBXn_SAlPw0'), videoAlt: yt('IKUHt1iTqFY'),
      cues: ['Haut du dos sur le banc, hanches dehors et montées (pont), pieds à plat', 'Un haltère dans chaque main, coudes à 45° du corps, pousser les deux bras ensemble', 'Descendre lentement jusqu’à ce que les coudes arrivent au niveau du buste, pas plus bas'],
      caution: 'Épaule : toujours les deux bras ensemble, charge légère au départ, les coudes ne descendent pas sous le niveau du banc. Arrêter si l’épaule opérée tire.',
      alt: 'Développé couché au sol (floor press) : le sol limite la descente des coudes.',
    },
    trx: {
      tip: 'Corps gainé en planche, tire la poitrine vers les poignées.',
      name: 'Tirage TRX', shoulder: 'deux bras', kind: 'charge',
      muscles: 'Dos, arrière d’épaule, biceps, gainage', video: yt('4__QSlbSef4'), videoAlt: yt('N_14s8zFOms'),
      cues: ['Sangles à mi-longueur, une poignée dans chaque main, corps incliné vers l’arrière et gainé', 'Tirer la poitrine vers les poignées en serrant les omoplates, coudes près du corps', 'Redescendre lentement, bras tendus, sans lâcher le gainage'],
      caution: 'Épaule : deux bras, coudes sous la hauteur des épaules. Plus les pieds sont avancés, plus c’est dur : commencer presque debout.',
      alt: 'Tirage horizontal à l’élastique, deux bras.',
    },
    wbuste: {
      tip: 'Buste penché, coudes pliés, serre les omoplates en W.',
      name: 'W buste penché (2 kg)', shoulder: 'deux bras', kind: 'charge',
      muscles: 'Arrière d’épaule, trapèzes moyens, coiffe des rotateurs', video: yt('lxja4VL6Phs'), videoAlt: yt('XYSJO-LXNg4'),
      cues: ['Buste penché vers l’avant, dos plat, un petit haltère (1 à 2 kg) dans chaque main', 'Coudes pliés, ouvrir les bras pour former un W en serrant les omoplates', 'Revenir lentement, sans élan'],
      caution: 'Épaule : très léger, les deux bras ensemble, les mains ne montent pas plus haut que le buste. Dos : buste appuyé sur un banc incliné si le bas du dos fatigue.',
      alt: 'W sans charge, allongée sur le ventre sur un banc incliné.',
    },
    jamball: {
      tip: 'Deux mains, à hauteur de poitrine, pousse droit devant.',
      name: 'Lancé horizontal debout – JamBall', shoulder: 'deux bras', kind: 'charge',
      muscles: 'Pectoraux, triceps, gainage, explosivité', video: yt('0lokMwv2tq4'), videoAlt: yt('FKReJaAUKsk'),
      cues: ['Debout face au mur, pieds largeur de hanches, ballon à deux mains contre la poitrine', 'Pousser le ballon droit devant à hauteur de poitrine, le rattraper au rebond ou le ramasser', 'Gainage serré, le lancer part des jambes et du tronc'],
      caution: 'Épaule : ballon léger (2 à 4 kg), toujours à deux mains, jamais au-dessus de la tête. Genou : jambes légèrement fléchies, sans sauter.',
      alt: 'Poussée à deux mains d’un élastique accroché derrière soi.',
    },
    pallof: {
      tip: 'Pousse droit devant et ne laisse pas le buste tourner.',
      name: 'Pallof press debout – câble', shoulder: 'deux bras', kind: 'gainage',
      muscles: 'Obliques, gainage anti-rotation', video: yt('dBAmQ9bx3JA'), videoAlt: yt('LA6Uc5yIV1c'),
      cues: ['De profil par rapport à la poulie réglée à hauteur de poitrine, poignée tenue à deux mains', 'Pousser droit devant, tenir 2 s sans laisser le buste tourner, revenir', 'Changer de côté à chaque tour'],
      caution: 'Les deux mains restent sur la poignée. Genou : jambes légèrement fléchies, pieds bien ancrés.',
      alt: 'Pallof press à l’élastique.',
    },
    gainagelat: {
      tip: 'Coude sous l’épaule, corps aligné, ne laisse pas la hanche tomber.',
      name: 'Gainage coude latéral – statique', shoulder: 'repos', kind: 'gainage',
      muscles: 'Obliques, carré des lombes, fessier moyen', video: yt('3gQJXBky1jQ'), videoAlt: yt('d4KOxbQkshQ'),
      cues: ['Sur le côté, en appui sur l’avant-bras, coude juste sous l’épaule', 'Décoller les hanches : tête, bassin et pieds alignés', 'Respirer calmement, changer de côté à chaque tour'],
      caution: 'Épaule : en appui sur le côté sain en priorité ; sur le côté opéré seulement si aucune douleur. Genou : version genoux au sol si le genou gêne.',
      alt: 'Gainage latéral sur les genoux.',
    },

    // ---------- Séance B : bas du corps + abdos ----------
    squat1: {
      tip: 'Une jambe, fesses vers le banc, effleure et remonte.',
      name: 'Squat 1 jambe – touche banc', shoulder: 'repos', kind: 'charge',
      muscles: 'Quadriceps, fessiers, équilibre', video: yt('3HCztPN3aSk'), videoAlt: yt('3-ZE3O7qlw8'),
      cues: ['Dos au banc (hauteur genou ou un peu plus), en appui sur une jambe', 'Descendre lentement jusqu’à effleurer le banc, puis remonter en poussant dans le talon', 'Genou dans l’axe du pied ; changer de jambe à mi-temps'],
      caution: 'Genou : banc plus haut ou descente à deux jambes si le genou gêne. Épaule : pas d’élévation frontale des bras avec un poids ; bras croisés ou tendus devant sans charge.',
      alt: 'Squat sur box à deux jambes.',
    },
    rdl1: {
      tip: 'Dos plat, la jambe arrière monte pendant que le buste descend.',
      name: 'RDL 1 jambe – haltère', shoulder: 'repos', kind: 'charge',
      muscles: 'Ischio-jambiers, fessiers, équilibre', video: yt('S8wkyvxNvac'), videoAlt: yt('hyBx3QViCw8'),
      cues: ['Debout sur une jambe, genou d’appui légèrement fléchi, haltère du côté de la jambe qui bouge', 'Pencher le buste en arrière les fesses, dos plat, la jambe libre monte derrière', 'Remonter en serrant le fessier de la jambe d’appui ; changer de côté à mi-temps'],
      caution: 'Dos : charge modérée, dos neutre. Épaule : l’haltère pend bras tendu, il n’est pas tiré. Se tenir à un support si l’équilibre manque.',
      alt: 'Soulevé de terre roumain à deux jambes, haltères.',
    },
    fentelat: {
      tip: 'Grand pas de côté, fesses en arrière, l’autre jambe reste tendue.',
      name: 'Fente latérale – même côté', shoulder: 'repos', kind: 'charge',
      muscles: 'Quadriceps, fessiers, adducteurs', video: yt('1ig6aqfl400'), videoAlt: yt('JYPT7RzDUdQ'),
      cues: ['Grand pas de côté, fléchir la jambe d’appui en reculant les fesses, l’autre jambe tendue', 'Revenir en poussant dans le talon', 'Même côté pendant la moitié du temps, puis changer'],
      caution: 'Genou : amplitude confortable, genou dans l’axe du pied. Poids du corps au départ.',
      alt: 'Fente cosaque sur place, amplitude réduite.',
    },
    legcurl: {
      tip: 'Bassin haut, ramène le ballon avec les talons.',
      name: 'Leg curl Swiss Ball – 2 jambes montée, 1 jambe descente', shoulder: 'repos', kind: 'charge',
      muscles: 'Ischio-jambiers, fessiers', video: yt('_2obqJE8U-w'), videoAlt: yt('MeNv7GLFoxU'),
      cues: ['Sur le dos, talons sur le ballon, bras posés au sol, bassin décollé', 'Ramener le ballon vers les fesses avec les deux jambes', 'Retirer une jambe et dérouler lentement avec l’autre ; alterner'],
      caution: 'Débuter à deux jambes à l’aller et au retour. Genou : arrêter si le genou tire derrière. Épaule : bras posés, ils ne poussent pas.',
      alt: 'Leg curl à deux jambes sur le ballon.',
    },
    russian: {
      tip: 'Buste incliné, dos droit, tourne les épaules d’un côté puis de l’autre.',
      name: 'Russian twist assis', shoulder: 'deux bras', kind: 'gainage',
      muscles: 'Obliques, grand droit, gainage', video: yt('ENvBFiUSqOk'), videoAlt: yt('enbZCGbtFws'),
      cues: ['Assise au sol, genoux fléchis, talons posés, buste incliné en arrière (environ 45°), dos droit', 'Charge légère tenue à deux mains contre la poitrine, tourner le buste d’un côté puis de l’autre', 'Le mouvement vient du tronc ; expirer à chaque rotation'],
      caution: 'Dos : talons au sol tant que le dos s’arrondit, amplitude modérée. Épaule : charge collée à la poitrine (2 à 5 kg), les bras ne s’écartent pas.',
      alt: 'Russian twist sans charge, mains jointes.',
    },
    abduction: {
      tip: 'À quatre pattes, ouvre le genou sur le côté sans tourner le bassin.',
      name: 'Abduction hanche – quadrupédie – élastique', shoulder: 'repos', kind: 'charge',
      muscles: 'Fessier moyen, stabilité du bassin', video: yt('YbP3iiySkZ8'), videoAlt: yt('P3dHTxmYkRY'),
      cues: ['À quatre pattes, mini-élastique au-dessus des genoux, dos plat', 'Ouvrir un genou sur le côté sans faire basculer le bassin, revenir', 'Changer de côté à mi-temps'],
      caution: 'Épaule : en appui sur les avant-bras plutôt que sur les mains. Genou : coussin sous les genoux.',
      alt: 'Abduction de hanche allongée sur le côté.',
    },
  },

  sessions: {
    A: { name: 'Haut du corps & gainage', short: 'Haut du corps', list: ['devcouche', 'trx', 'wbuste', 'jamball', 'pallof', 'gainagelat'],
         finisher: { name: 'EMOM lancés JamBall', how: 'Au début de chaque minute : 8 lancés horizontaux à deux mains, puis récupère jusqu’à la minute suivante.', reps: '8 lancés', video: null },
         cooldown: ['Marche ou vélo très facile 3 min', 'Étirement pectoraux au mur, bras bas (sans douleur) – 2 × 20 s', 'Étirement dos : mains sur un banc, reculer les fesses – 2 × 20 s', 'Étirement triceps et trapèzes – 2 × 20 s', 'Respiration lente allongée, 1 min'] },
    B: { name: 'Bas du corps & abdos', short: 'Bas du corps', list: ['squat1', 'rdl1', 'fentelat', 'legcurl', 'russian', 'abduction'],
         finisher: { name: 'Tabata vélo', how: '20" d’accélération sur le vélo / 10" de pédalage très lent. Aucune sollicitation de l’épaule.', reps: 'vélo', video: null, tabata: true },
         cooldown: ['Vélo très facile 3 min', 'Quadriceps debout en se tenant – 2 × 20 s par jambe', 'Fessiers allongée (jambe en « 4 ») – 2 × 20 s', 'Ischio-jambiers allongée avec une sangle – 2 × 20 s', 'Mollets contre le mur – 20 s par jambe'] },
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
    ['Épaule protégée', 'Séance A (haut du corps) : épaule toujours sollicitée à deux bras, sous la hauteur des épaules, charges légères. Séance B (bas du corps) : épaule au repos, sauf le Russian twist (charge légère tenue contre la poitrine).'],
    ['Cardio à part, guidé par les watts', 'Après les ateliers, le même programme vélo que Jallal, réglé sur sa propre puissance : un test de 20 min fixe ses zones, puis chaque intervalle a une plage de watts précise. Plus fiable que la fréquence cardiaque.'],
    ['Dos protégé', 'Charnière de hanche sur une jambe, gainage latéral et anti-rotation (Pallof) plutôt que crunchs.'],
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
