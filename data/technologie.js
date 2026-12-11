/*
 * Chapitres de Technologie — voir data/maths.js pour le format.
 * Exercices tirés de la partie technologie de l'épreuve de sciences du brevet.
 */
(() => {
const GR = "https://groupe-reussite.fr/ressources/wp-content/uploads/";
const STI = "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/";

window.CHAPITRES = [
  {
    id: "bete-a-cornes",
    titre: "L'expression du besoin : la bête à cornes",
    description: "Méthode APTE · À qui rend-il service ? Sur quoi agit-il ? Dans quel but ? · Fonction d'usage, fonctions techniques et solutions",
    exercices: [
      {
        id: "etrangers-2022-techno",
        images: 4,
        titre: "Le tapis de course",
        niveau: 1,
        source: "Brevet Centres étrangers, 2022 — Sciences, partie technologie",
        enonce: `<p>Identifier le besoin auquel répond un tapis de course, associer solutions et fonctions techniques, compléter la chaîne d'énergie de la rotation du tapis, puis étudier sa mise en réseau (adresses IP, routeur).</p>`,
        sujet: STI + "14626/14626-dnb-technologie-tapis-de-course.pdf",
        corrige: STI + "14626/14626-correction-techno-le-tapis-de-course.pdf",
        correction: `<ul><li><strong>Besoin</strong> : pratiquer la course ou la marche en intérieur pour préserver sa santé et entretenir ses capacités physiques.</li><li><strong>Fonctions techniques</strong> : console → paramétrer ; écran → afficher les données ; capteurs tactiles → mesurer la fréquence cardiaque ; clé de sécurité → arrêter en cas d'urgence ; tapis roulant → permettre de courir/marcher.</li><li><strong>Chaîne d'énergie</strong> : Alimenter = secteur 230 V ; Distribuer = relais ; Convertir = moteur (électrique → mécanique) ; Transmettre = poulie et courroie.</li><li><strong>Réseau</strong> : le routeur sert de passerelle entre réseaux et oriente les données.</li></ul>`,
        credits: "Sujet officiel du DNB et correction officielle : site STI Éduscol (ministère de l'Éducation nationale). Résumé reformulé."
      },
      {
        id: "metropole-2022-techno",
        images: 4,
        titre: "Le robot collecteur de déchets en mer",
        niveau: 2,
        source: "Brevet Métropole, 2022 — Sciences, partie technologie",
        enonce: `<p>Fonction d'usage d'un robot nettoyeur des mers, intérêt du recyclage, diagramme des blocs internes, programme, puis choix du matériau de la coque selon les émissions de gaz à effet de serre.</p>`,
        sujet: STI + "14626/14626-dnb-2022-metropole.pdf",
        corrige: STI + "14626/14626-dnb-2022-metropole-correction.pdf",
        correction: `<ul><li><strong>Fonction d'usage</strong> : collecter les déchets à la surface de l'eau en se déplaçant.</li><li><strong>Recycler</strong> : économiser des ressources non renouvelables, limiter les gaz à effet de serre, préserver la faune et la flore.</li><li><strong>Matériau de la coque</strong> : aluminium recyclé 6,75 kg → 3 780 g de GES ; composite carbone 3,06 kg → 7 956 g de GES → on choisit l'<strong>aluminium recyclé</strong> (impact le plus faible).</li><li>Blocs internes et programme : voir la correction officielle.</li></ul>`,
        credits: "Sujet officiel du DNB et correction officielle : site STI Éduscol (ministère de l'Éducation nationale). Résumé reformulé."
      },
      {
        id: "metropole-2022-09-techno",
        images: 5,
        titre: "La toiture du court central de Roland-Garros",
        niveau: 2,
        source: "Brevet Métropole, septembre 2022 — Sciences, partie technologie",
        enonce: `<p>Besoin auquel répond la toiture mobile, diagramme des blocs internes, calcul d'un déplacement et d'une vitesse, choix d'un moteur, puis programme de déploiement.</p>`,
        sujet: STI + "14626/14626-dnb-2022-metropole-septembre-sujet.pdf",
        corrige: STI + "14626/14626-dnb-2022-metropole-septembre-correction.pdf",
        correction: `<ul><li><strong>Besoin</strong> : protéger joueurs et public en cas d'intempéries.</li><li><strong>Calculs</strong> : d = d<sub>final</sub> − d<sub>init</sub> = 9 − 6 = <strong>3 m</strong> ; vitesse de l'aile C : v = d/t = 10/74 ≈ <strong>0,135 m/s</strong>.</li><li><strong>Moteur retenu</strong> : type 1 (rapport de réduction 275, puissance 18 kW).</li><li>Blocs internes et programme : voir la correction officielle.</li></ul>`,
        credits: "Sujet officiel du DNB et correction officielle : site STI Éduscol (ministère de l'Éducation nationale). Résumé reformulé."
      },
      {
        id: "etrangers-2025-techno",
        images: 4,
        titre: "Le robot de maraîchage Oz",
        niveau: 2,
        source: "Brevet Centres étrangers, 2025 — Sciences, partie technologie",
        enonce: `<p>Besoin auquel répond un robot agricole autonome, autonomie et sécurité, diagramme des blocs internes, comparaison du coût énergétique avec un tracteur, choix d'une batterie et programme.</p>`,
        sujet: STI + "18236/18236-1-sujet-robot-de-maraichage-oz.pdf",
        corrige: STI + "18236/18236-2-correction-sujet-robot-de-maraichage-oz.pdf",
        correction: `<ul><li><strong>Besoin</strong> : permettre aux maraîchers de cultiver leurs parcelles de façon autonome en respectant l'environnement.</li><li>Autonomie : <strong>8 h</strong> ; sécurité : arrêt et alerte en cas de problème.</li><li>Coût pour 1 ha : tracteur 8 × 1,6 = 12,8 € ; robot 10 × 0,2 = <strong>2 €</strong>, et aucun gaz à effet de serre en fonctionnement.</li><li>Énergie : 8 h × 500 W = 4 000 Wh → seule la <strong>batterie D</strong> convient.</li></ul>`,
        credits: "Sujet officiel du DNB et correction officielle : site STI Éduscol (ministère de l'Éducation nationale). Résumé reformulé."
      },
      {
        id: "polynesie-2025-09-techno",
        images: 4,
        titre: "La serrure à reconnaissance faciale",
        niveau: 2,
        source: "Brevet Polynésie, septembre 2025 — Sciences, partie technologie",
        enonce: `<p>Fonction d'usage d'une serrure biométrique, association éléments / fonctions techniques, intérêt d'un prototype, chaînes d'information et d'énergie, algorithme.</p>`,
        sujet: STI + "18236/18236-dnb-polynesie-septembre.pdf",
        corrige: STI + "18236/18236-25genscpo3c-technologie-v1-0.pdf",
        correction: `<ul><li>L'accès est contrôlé grâce à un <strong>visage</strong>.</li><li><strong>Fonction d'usage</strong> : sécuriser / déverrouiller une porte par reconnaissance faciale.</li><li>Fonctions : capturer l'image → caméra ; comparer aux images enregistrées → module de reconnaissance ; détecter une présence → détecteur infrarouge ; verrouiller à la main → loquet manuel.</li><li><strong>Prototype</strong> : tester et valider la solution avant de produire et commercialiser.</li></ul>`,
        credits: "Sujet officiel du DNB et correction officielle : site STI Éduscol (ministère de l'Éducation nationale). Résumé reformulé."
      },
      {
        id: "polynesie-2023-techno",
        images: 4,
        titre: "La trottinette électrique",
        niveau: 1,
        source: "Brevet Polynésie, 2023 — Sciences, partie technologie",
        enonce: `<p>Avantages et inconvénients de la trottinette électrique, fonctions et solutions techniques imposées par la réglementation, algorithme d'éclairage et programme.</p>`,
        sujet: STI + "16538/16538-dnb-juin-polynesie.pdf",
        corrige: STI + "16538/16538-dnb-juin-polynesie-correction.pdf",
        correction: `<ul><li>Avantages : peu encombrante, peu polluante, légère, pratique en ville ; inconvénient : source d'accidents.</li><li>Fonctions → solutions : freiner → frein électromagnétique et gâchette ; avertir → avertisseur sonore ; avancer → moteur dans la roue ; éclairer → LED avant/arrière ; respecter la vitesse → limiteur électronique ; être transportable → système de pliage.</li><li>Algorigramme et programme : voir la correction officielle.</li></ul>`,
        credits: "Sujet officiel du DNB et correction officielle : site STI Éduscol (ministère de l'Éducation nationale). Résumé reformulé."
      }
    ]
  },
  {
    id: "pieuvre",
    titre: "Le diagramme pieuvre",
    description: "Fonctions principales et fonctions contraintes d'un objet technique · Cahier des charges, exigences",
    exercices: [
      {
        id: "polynesie-2023-09-techno",
        images: 4,
        titre: "Le boîtier de protection du défibrillateur (DAE)",
        niveau: 2,
        source: "Brevet Polynésie, septembre 2023 — Sciences, partie technologie",
        enonce: `<p>Service rendu par un boîtier de protection de défibrillateur, exigences du cahier des charges (diagramme d'exigences), solutions techniques et choix des matériaux selon les contraintes.</p>`,
        sujet: STI + "16538/16538-dnb-septembre-2023-polynesie.pdf",
        corrige: STI + "16538/16538-dnb-septembre-polynesie-correction.pdf",
        correction: `<ul><li>Le ministère lutte contre la <strong>mort subite par arrêt cardiaque</strong>.</li><li>Service rendu : protéger le DAE et s'assurer de son bon fonctionnement.</li><li>« Tempérer l'intérieur » : <strong>film chauffant et ventilateur</strong>.</li><li>Matériaux selon les contraintes : capot transparent, résistant aux chocs, à la chaleur et aux UV → <strong>polycarbonate</strong> ; support opaque et résistant → ABS.</li></ul>`,
        credits: "Sujet officiel du DNB et correction officielle : site STI Éduscol (ministère de l'Éducation nationale). Résumé reformulé."
      }
    ]
  },
  {
    id: "chaine-energie-information",
    titre: "Chaîne d'énergie et chaîne d'information",
    description: "Alimenter, distribuer, convertir, transmettre · Acquérir, traiter, communiquer",
    exercices: [
      {
        id: "asie-2026-techno",
        images: 4,
        titre: "Le vélo hydrofoil à assistance électrique",
        niveau: 2,
        source: "Brevet Asie, 2026 — Sciences, partie technologie",
        enonce: `<p>Associer fonctions techniques et solutions, compléter la chaîne d'information et la chaîne d'énergie du vélo, justifier un choix de matériau, compléter un programme, calculer un temps de charge et identifier le besoin auquel répond l'objet.</p>`,
        sujet: "https://www.education.gouv.fr/sites/default/files/document/diplome-national-du-brevet-2026-sciences-serie-generale-517688.pdf#page=5",
        corrige: STI + "19307/19307-dnb-hydofoil-correction.pdf",
        correction: `<ul>
          <li><strong>Fonctions → solutions</strong> : s'asseoir → selle ; diriger → guidon ; propulser → hélice ; soulever le vélo → foils ; stocker l'énergie → batterie ; assistance → moteur électrique ; afficher la charge → contrôleur/afficheur.</li>
          <li><strong>Chaîne d'information</strong> : Acquérir = capteur de couple (+ consigne de l'utilisateur) ; Traiter = carte électronique ; Communiquer = afficheur LED.</li>
          <li><strong>Chaîne d'énergie</strong> : Alimenter/stocker = batterie ; Distribuer = interface de puissance ; Convertir = moteur (électrique → mécanique) ; Transmettre = hélice. Énergie de sortie : mécanique.</li>
          <li>Fibre de carbone : plus légère, plus rigide, résiste mieux à la corrosion.</li>
          <li>Temps de charge = 23,8 Ah ÷ 6 A ≈ <strong>4 h</strong>, cohérent avec le constructeur.</li>
          <li><strong>Besoin</strong> : se déplacer sur l'eau de façon ludique, sans bruit ni pollution, en faisant de l'exercice.</li>
        </ul>`,
        credits: "Sujet officiel du DNB · correction officielle : site STI Éduscol. Résumé reformulé."
      },
      {
        id: "asie-2022-techno",
        images: 4,
        titre: "L'overboard et son bracelet connecté",
        niveau: 2,
        source: "Brevet Asie, 2022 — Sciences, partie technologie",
        enonce: `<p>Compléter les chaînes d'énergie et d'information d'un overboard, formes d'énergie, cahier des charges d'un bracelet de commande, choix d'une liaison radio, programme.</p>`,
        sujet: STI + "14626/14626-dnb-2022-asie-overboard.pdf",
        corrige: STI + "14626/14626-dnb-2022-asie-proposition-correction.pdf",
        correction: `<ul><li><strong>Chaîne d'énergie</strong> : batterie 36 V (alimenter) → modulateurs de puissance (distribuer) → moteurs (convertir, électrique → mécanique) → roues (transmettre).</li><li><strong>Chaîne d'information</strong> : capteurs d'inclinaison et de pression (acquérir) → processeur (traiter) → ordres aux modulateurs (communiquer).</li><li>Cahier des charges : piloter l'overboard (boost, musique, anti-vol), diamètre réglable 5 à 12 cm, écran 3 cm, batterie 5 V ≥ 3 h, 80 % recyclable.</li><li>Liaison retenue : <strong>Bluetooth</strong> (données codées, débit &gt; 0,5 Mbit/s, portée 10 m suffisante, faible consommation).</li></ul>`,
        credits: "Sujet officiel du DNB et correction officielle : site STI Éduscol (ministère de l'Éducation nationale). Résumé reformulé."
      },
      {
        id: "pondichery-2021-techno",
        images: 4,
        titre: "Le radar de recul",
        niveau: 1,
        source: "Brevet Pondichéry, 2021 — Sciences, partie technologie",
        enonce: `<p>Fonction d'usage d'un radar de recul, rôle d'un capteur, principe du capteur à ultrasons, chaîne d'information, choix d'un capteur et algorithme des signaux.</p>`,
        sujet: STI + "13781/13781-dnb-gen-2021-tec-pondichery.pdf",
        corrige: STI + "13781/13781-dnb-gen-2021-tec-pondichery-correction.pdf",
        correction: `<ul><li><strong>Fonction d'usage</strong> : faciliter le stationnement en marche arrière.</li><li>Un capteur est un élément capable de <strong>prélever une information</strong>.</li><li>Plus l'obstacle est proche, plus le délai émission/réception est court : c'est ce délai qui donne la distance.</li><li><strong>Chaîne d'information</strong> : acquérir (capteur à ultrasons) → traiter (ordinateur de bord) → communiquer (écran avec voyants, buzzer).</li><li>Capteur choisi : <strong>modèle A</strong> (240 ms &lt; 500 ms et détection jusqu'à 8 m &gt; 2 m).</li></ul>`,
        credits: "Sujet officiel du DNB et correction officielle : site STI Éduscol (ministère de l'Éducation nationale). Résumé reformulé."
      },
      {
        id: "metropole-2020-09-techno",
        images: 5,
        titre: "Le mur végétal anti-CO₂",
        niveau: 2,
        source: "Brevet Métropole, septembre 2020 — Sciences, partie technologie",
        enonce: `<p>Compléter les blocs internes d'un mur végétal autonome, choisir un matériau, compléter le diagramme des flux (matière, énergie, information) et un algorigramme d'arrosage.</p>`,
        sujet: STI + "12453/12453-technologie-sept-2020.pdf",
        corrige: STI + "12453/12453-20gen-techno-cor.pdf",
        correction: `<ul><li>Blocs internes : panneau solaire et batterie (énergie), carte électronique (traitement), motopompe et réservoir (eau), ventilateurs et mousse végétale (captation du CO₂).</li><li>Matériau retenu : <strong>duralumin</strong> — incombustible, sans fumée toxique, résistant aux chocs, recyclable.</li><li>Algorigramme : la nuit, si la mousse est sèche et le réservoir non vide → démarrer la motopompe ; réservoir vide → envoyer une alerte SMS.</li></ul>`,
        credits: "Sujet officiel du DNB et correction officielle : site STI Éduscol (ministère de l'Éducation nationale). Résumé reformulé."
      },
      {
        id: "polynesie-2026-techno",
        images: 6,
        titre: "La montre connectée du coureur",
        niveau: 2,
        source: "Brevet Polynésie, 2026 — Sciences, partie technologie",
        enonce: `<p>Fonctions d'une montre connectée, choix d'une liaison sans fil, chaîne d'information, lecture d'un graphique de fréquence cardiaque, pourcentage et programme.</p>`,
        sujet: STI + "19307/19307-dnb-polynesie-montre-connectee.pdf",
        corrige: STI + "19307/19307-dnb-correction-montre-connectee.pdf",
        correction: `<ul><li>Fonctions : vitesse, fréquence cardiaque, nombre de pas, position GPS, calories.</li><li>Liaison : Bluetooth (moins énergivore) <em>ou</em> Wi-Fi (plus grande portée) — les deux sont acceptés si le choix est argumenté.</li><li><strong>Chaîne d'information</strong> : capteur cardiaque et récepteur GPS (acquérir) → traiter → écran (communiquer).</li><li>Course de <strong>80 min</strong>, FC max <strong>160 bpm</strong>, 70 min sous le seuil : 70/80 = <strong>87,5 %</strong> ≥ 75 % → objectif atteint.</li></ul>`,
        credits: "Sujet officiel du DNB et correction officielle : site STI Éduscol (ministère de l'Éducation nationale). Résumé reformulé."
      }
    ]
  }
];
})();
