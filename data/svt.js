/*
 * Chapitres de SVT — voir data/maths.js pour le format.
 * Exercices tirés de la partie SVT de l'épreuve de sciences du brevet.
 * Corrigés : SchoolMouv, Groupe Réussite, Digischool (pages en accès libre).
 */
(() => {
const GR = "https://groupe-reussite.fr/ressources/wp-content/uploads/";
const SM = (slug) => `https://www.schoolmouv.fr/corriges-brevet/${slug}/corrige-brevet`;
const credits = (c) => `Sujet officiel du DNB (épreuve de sciences) · corrigé complet : ${c}. Résumé reformulé.`;

window.CHAPITRES = [
  {
    id: "besoins-animaux",
    titre: "Les animaux ont des besoins et les moyens de les satisfaire",
    description: "5ème · Combustion du glucose et du dioxygène, rejet de CO₂ et d'urée · Systèmes digestif, respiratoire, rénal et urinaire",
    exercices: []
  },
  {
    id: "besoins-vegetaux",
    titre: "Les végétaux ont des besoins et les moyens de les satisfaire",
    description: "5ème · Photosynthèse · Besoins en eau, sels minéraux, CO₂ et lumière · Organes et cellules",
    exercices: [
      {
        id: "metropole-2019-svt",
        images: 4,
        titre: "Comment la plante prélève l'eau et les sels minéraux",
        niveau: 2,
        source: "Brevet Métropole, 2019 — Sciences, partie SVT",
        enonce: `<p>Organes de prélèvement d'une plante (racine, feuille, tige), expérience sur une plantule de radis pour trouver la zone de la racine qui absorbe l'eau et les sels minéraux, conception d'une expérience, puis comparaison de deux pratiques agricoles (bactéries Rhizobium / engrais azoté).</p>`,
        sujet: GR + "Annales/brevet/sujet-brevet-sciences-2019-metropole.pdf#page=2",
        corrige: SM("sujet-brevet-annale-sciences-2019-corrige"),
        correction: `<ul>
          <li>La <strong>racine</strong> absorbe l'eau et l'azote, la <strong>feuille</strong> prélève le CO₂, la <strong>tige</strong> transporte la sève.</li>
          <li>Hypothèse retenue : la <strong>zone pilifère</strong> (poils absorbants) absorbe l'eau et les sels minéraux — dans l'expérience, la plante vit tant que la zone pilifère est dans l'eau, elle meurt dans l'huile.</li>
          <li>Pour tester la zone de croissance : un tube témoin (racine dans l'eau), un tube racine dans l'huile, un tube où <strong>seule la zone de croissance</strong> trempe dans l'eau (le reste dans l'huile).</li>
          <li>Les deux pratiques agricoles donnent un rendement comparable (≈ 10 g et 12 g de matière sèche par plante), environ deux fois plus qu'une culture sans apport.</li>
        </ul>`,
        credits: credits("SchoolMouv")
      },
      {
        id: "amnord-2023-svt",
        images: 3,
        titre: "La culture du maïs et le sol compacté",
        niveau: 2,
        source: "Brevet Amérique du Nord, 2023 — Sciences, partie SVT",
        enonce: `<p>Rôle des organes d'une plante (racines, feuilles, sèves), effet du passage des engins agricoles sur la compaction du sol, croissance des racines et rendement du maïs.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/sciences/annees/annee-2023/amerique-du-nord/sujet-et-correction/brevet-sciences-amerique-du-nord-2023-sujet.pdf#page=6",
        corrige: "https://www.kartable.fr/ressources/svt/exercice-type-brevet/amerique-du-nord-2023-la-plante-chlorophylienne/65792/149409",
        correction: `<ol><li>QCM : les racines <strong>absorbent l'eau et les sels minéraux</strong> ; la matière organique est produite <strong>dans les feuilles</strong> à partir de lumière et de matière minérale (eau, sels minéraux, CO₂) ; la <strong>sève élaborée</strong> transporte la matière organique des feuilles vers les autres organes ; les grains stockent la matière organique produite par les feuilles.</li><li>Zone 1 (passages fréquents) : compaction <strong>2 100 g/cm²</strong> contre 1 055 en zone 2 → les passages fréquents augmentent la compaction.</li><li>Au 9<sup>e</sup> jour, la surface des racines est plus faible dans le sol compacté ; moins de racines (et de poils absorbants) → moins d'eau absorbée.</li><li>Zone 1 : plants de 117 cm et <strong>8 t/ha</strong> ; zone 2 : 145 cm et 8,4 t/ha → la compaction limite l'absorption, donc la croissance et la récolte.</li></ol>`,
        credits: "Sujet officiel du DNB · correction : Kartable (questions reformulées en QCM sur leur site, accès gratuit limité). Réponses rattachées ici aux questions officielles."
      }
    ]
  },
  {
    id: "meteos-climats",
    titre: "Météos et climats : passés, présents et futurs",
    description: "5ème · Météorologie, climatologie, facteurs influençant les climats",
    exercices: [
      {
        id: "metropole-2026-svt",
        images: 4,
        titre: "Épisodes méditerranéens et réchauffement climatique",
        niveau: 2,
        source: "Brevet Métropole, 2026 — Sciences, partie SVT",
        enonce: `<p>Les inondations de Cassis (septembre 2025) : distinguer météo et climat, interpréter un modèle d'évaporation/condensation, puis expliquer comment le réchauffement climatique renforce les pluies et les inondations.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/sciences/annees/annee-2026/metropole/sujet-et-correction/brevet-sciences-metropole-2026-sujet.pdf#page=6",
        corrige: "https://www.digischool.fr/annales/corrige-svt-dnb-metropole-2026-3iu2",
        correction: `<ol>
          <li>C'est de la <strong>météo</strong> : un phénomène ponctuel de quelques heures (le climat = moyenne sur plusieurs décennies).</li>
          <li>a. Eau salée → la mer ; eau du bécher → la pluie ; glaçons → l'air froid. b. Propositions <strong>B et D</strong> : plus l'eau est chaude, plus il y a d'évaporation (V1 &lt; V2).</li>
          <li>Réchauffement → mer et air plus chauds → plus d'évaporation et plus de vapeur d'eau dans l'air → condensation sur les reliefs → <strong>pluies plus violentes</strong> → crues et inondations.</li>
        </ol>`,
        credits: credits("Digischool")
      },
      {
        id: "asie-2026-svt",
        images: 3,
        titre: "Lutter contre les îlots de chaleur urbains",
        niveau: 2,
        source: "Brevet Asie, 2026 — Sciences, partie SVT",
        enonce: `<p>Lire un graphique sur l'élévation de température en ville, comprendre comment un arbre rafraîchit l'air, le rôle des mycorhizes face au stress hydrique, puis proposer des solutions contre l'îlot de chaleur urbain.</p>`,
        sujet: "https://www.education.gouv.fr/sites/default/files/document/diplome-national-du-brevet-2026-sciences-serie-generale-517688.pdf#page=2",
        corrige: GR + "2026/06/corrige-brevet-sciences-2026-asie.pdf",
        correction: `<ol>
          <li>Hypercentre dense ≈ <strong>+8 °C</strong>, parc urbain ≈ <strong>+5 °C</strong> : le parc réduit l'élévation d'environ 3 °C.</li>
          <li>L'arbre rafraîchit par <strong>évapotranspiration</strong> et fait de l'<strong>ombre</strong> (seuls ≈ 20 % du rayonnement atteignent le sol).</li>
          <li>Avec mycorhizes, le sol garde plus d'eau en stress hydrique (78 % contre 60 %) → l'arbre résiste mieux.</li>
          <li>Solutions : végétaliser (parcs, arbres d'alignement), rendre les sols perméables, favoriser les mycorhizes, choisir des espèces résistantes (platane, poirier).</li>
        </ol>`,
        credits: credits("Groupe Réussite")
      },
      {
        id: "etrangers-2023-svt",
        images: 3,
        titre: "Le phénomène El Niño et la pêche aux anchois",
        niveau: 2,
        source: "Brevet Centres étrangers, 2023 — Sciences, partie SVT",
        enonce: `<p>Comparer les précipitations avec et sans El Niño, interpréter des images satellites de température, lire des graphiques de nutriments et de phytoplancton, expliquer la baisse des captures d'anchois.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/sciences/annees/annee-2023/centres-etrangers/sujet-et-correction/brevet-sciences-centres-etrangers-2023-sujet.pdf#page=5",
        corrige: "https://www.kartable.fr/ressources/svt/exercice-type-brevet/eau-2023-les-phenomenes-el-nino/65786/149421",
        correction: `<ol><li>Sans El Niño : Pérou sec, Australie pluvieuse ; avec El Niño : <strong>pluies abondantes au Pérou, sécheresse en Australie</strong>.</li><li>L'image 2b montre une eau plus chaude (+4 °C) au large du Pérou → c'est El Niño.</li><li>Les nutriments sont <strong>moins abondants avec El Niño</strong>, nutriments et phytoplancton varient dans le même sens, et ils diminuent quand on s'éloigne des côtes.</li><li>El Niño affaiblit l'<strong>upwelling</strong> → moins de nutriments → moins de phytoplancton → moins de zooplancton → <strong>moins d'anchois</strong>.</li></ol>`,
        credits: "Sujet officiel du DNB · correction : Kartable (questions reformulées en QCM sur leur site, accès gratuit limité). Réponses rattachées ici aux questions officielles."
      },
      {
        id: "caledonie-2022-svt",
        images: 6,
        titre: "Le blanchiment des coraux",
        niveau: 2,
        source: "Brevet Nouvelle-Calédonie, 2022 — Sciences, partie SVT",
        enonce: `<p>Symbiose entre coraux et algues zooxanthelles, effet de la température (expérience), rôle de l'Homme dans le blanchiment, énergies peu émettrices de CO₂ et actions de préservation.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/sciences/annees/annee-2022/nouvelle-caledonie/sujet-et-correction/brevet-sciences-nouvelle-caledonie-2022-sujet.pdf#page=8",
        corrige: "https://www.kartable.fr/ressources/svt/exercice-type-brevet/nouvelle-caledonie-2022-le-blanchiment-des-coraux/65787/149412",
        correction: `<ol><li>Les zooxanthelles font la <strong>photosynthèse</strong> avec les sels minéraux rejetés par les coraux ; les coraux récupèrent une partie de la matière organique produite : c'est une <strong>symbiose</strong>.</li><li>À 28 °C : 100 (u.a.) ; à 32 °C : 80 → la hausse de température <strong>diminue le nombre de zooxanthelles</strong> (seule la température varie entre les montages).</li><li>Combustion des énergies fossiles → plus de CO₂ → réchauffement des océans → rupture de la symbiose ; et aussi acidification, pollution, surpêche.</li><li>Réduire les émissions : éolien, solaire, hydroélectricité (peu de CO₂ par kWh).</li><li>Individuel : moins de plastique et de déchets ; collectif : <strong>aires marines protégées</strong>.</li></ol>`,
        credits: "Sujet officiel du DNB · correction : Kartable (questions reformulées en QCM sur leur site, accès gratuit limité). Réponses rattachées ici aux questions officielles."
      },
      {
        id: "amsud-2022-svt",
        images: 3,
        titre: "Les pins face aux incendies et au réchauffement",
        niveau: 2,
        source: "Brevet Amérique du Sud, 2022 — Sciences, partie SVT",
        enonce: `<p>Lire une carte des feux de forêt, comparer la répartition de deux espèces de pins, exploiter des données de croissance et expliquer pourquoi le réchauffement pourrait faire disparaître le pin de Salzmann.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/sciences/annees/annee-2022/amerique-du-sud/sujet-et-correction/brevet-sciences-amerique-du-sud-2022-sujet.pdf#page=5",
        corrige: "https://www.kartable.fr/ressources/svt/exercice-type-brevet/amerique-du-sud-2022-levolution-de-la-population-de-pins-en-france/65788/149410",
        correction: `<ol><li>Aléa : les <strong>feux de forêt</strong> ; plus de 100 feux surtout dans le <strong>Sud-Est</strong> (et une partie du Sud-Ouest).</li><li>Pin de Salzmann : quelques zones isolées (Languedoc-Roussillon, Ardèche) → <strong>le plus rare</strong> ; pin maritime : Sud-Ouest, Sud-Est, Corse, Nord-Ouest.</li><li>Croissance : pin maritime ≈ <strong>400 mm/an</strong> contre ≈ 100 mm/an → il repeuple plus vite une zone brûlée.</li><li>Réchauffement → plus d'incendies ; les graines du Salzmann sont détruites par le feu alors que les cônes du pin maritime les protègent ; ajouté à sa rareté et à sa croissance lente → le Salzmann pourrait disparaître.</li></ol>`,
        credits: "Sujet officiel du DNB · correction : Kartable (questions reformulées en QCM sur leur site, accès gratuit limité). Réponses rattachées ici aux questions officielles."
      },
      {
        id: "etrangers-2022-svt",
        images: 3,
        titre: "Le gobemouche noir et le changement climatique",
        niveau: 2,
        source: "Brevet Centres étrangers, 2022 — Sciences, partie SVT",
        enonce: `<p>Construire une chaîne alimentaire, lire des graphiques de températures et de développement de la végétation, placer des périodes sur un calendrier et expliquer les conséquences pour les oiseaux.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/sciences/annees/annee-2022/centres-etrangers/sujet-et-correction/brevet-sciences-centres-etrangers-2022-sujet.pdf#page=3",
        corrige: "https://www.kartable.fr/ressources/svt/exercice-type-brevet/eau-2022-le-gobemouche-noir/65789/149420",
        correction: `<ol><li>Chaîne alimentaire : <strong>végétaux → chenilles → gobemouche</strong>.</li><li>Depuis 1990, les températures printanières <strong>augmentent</strong>.</li><li>Le développement de la végétation au printemps est <strong>précoce</strong>.</li><li>Conséquence en Suisse : des végétaux qui se développent de plus en plus tôt.</li><li>Calendriers : voir l'annexe dans le corrigé.</li><li>Le pic de chenilles arrive plus tôt mais la ponte ne suit pas → <strong>décalage</strong> : moins de nourriture pour les oisillons, donc à terme moins de gobemouches.</li></ol>`,
        credits: "Sujet officiel du DNB · correction : Kartable (questions reformulées en QCM sur leur site, accès gratuit limité). Réponses rattachées ici aux questions officielles."
      }
    ]
  },
  {
    id: "activite-interne-risques",
    titre: "Activité interne de la Terre : séismes, volcans et risques",
    description: "4ème · Séismes, volcanisme · Aléa / enjeu / risque · Lutte contre les risques géologiques",
    exercices: [
      {
        id: "amnord-2022-svt",
        images: 3,
        titre: "Se préparer au risque de tsunami en Martinique",
        niveau: 2,
        source: "Brevet Amérique du Nord, 2022 — Sciences, partie SVT",
        enonce: `<p>Justifier que la Martinique est exposée aux tsunamis, comparer deux côtes, lire un sismogramme, définir le risque géologique et expliquer comment prévenir et protéger la population.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/sciences/annees/annee-2022/amerique-du-nord/sujet-et-correction/brevet-sciences-amerique-du-nord-2022-sujet.pdf#page=5",
        corrige: "https://www.kartable.fr/ressources/svt/exercice-type-brevet/amerique-du-nord-2022-le-risque-de-tsunami/65790/149411",
        correction: `<ol><li>Zone à <strong>forte activité sismique</strong> (doc. 1) ; un séisme sous-marin peut déplacer une grande masse d'eau → tsunami (doc. 3).</li><li>La côte <strong>atlantique</strong> est la plus exposée : plus proche de la zone sismique sous-marine.</li><li>QCM : pas d'onde au début car les ondes ne sont <strong>pas encore arrivées</strong> à la station ; ondes 40 fois plus rapides que le tsunami → 37 s × 40 ≈ <strong>25 min</strong>.</li><li>a. Risque = probabilité qu'un aléa géologique (séisme, éruption, tsunami) cause des dégâts aux <strong>enjeux</strong> (personnes, biens). b. Détecter les ondes sismiques avant l'arrivée de la vague, alerter, et préparer l'<strong>évacuation vers les hauteurs</strong> (exercices comme en 2019).</li></ol>`,
        credits: "Sujet officiel du DNB · correction : Kartable (questions reformulées en QCM sur leur site, accès gratuit limité). Réponses rattachées ici aux questions officielles."
      }
    ]
  },
  {
    id: "tectonique-plaques",
    titre: "Activité interne de la Terre : tectonique des plaques",
    description: "3ème · Plaques lithosphériques, tectonique des plaques",
    exercices: [
      {
        id: "asie-2025-svt",
        images: 3,
        titre: "Les volcans d'Islande, source d'énergie",
        niveau: 2,
        source: "Brevet Asie, 2025 — Sciences, partie SVT",
        enonce: `<p>QCM sur la position de l'Islande entre deux plaques et sur son volcanisme, lecture de vitesses d'ondes sismiques pour repérer une chambre magmatique, puis expliquer pourquoi l'Islande développe la géothermie.</p>`,
        sujet: "https://svt.ac-besancon.fr/wp-content/uploads/sites/104/2025/06/25GENSCAA1.pdf#page=5",
        corrige: SM("sujet-brevet-sciences-2025-centres-etrangers-asie-corrige"),
        correction: `<ul>
          <li>L'Islande est à cheval sur les plaques <strong>nord-américaine et eurasiatique</strong>, qui <strong>s'éloignent</strong> (divergence).</li>
          <li>Le Krafla émet des coulées de lave fluide : volcan <strong>effusif</strong> (un volcan explosif a un magma visqueux riche en gaz).</li>
          <li>Les ondes sont plus lentes (4 km/s) dans un milieu plus chaud : à 2 km de profondeur sous le Krafla se trouve une <strong>chambre magmatique</strong>.</li>
          <li>Volcanisme actif lié à la divergence + chaleur proche de la surface → conditions favorables à la <strong>géothermie</strong>.</li>
        </ul>`,
        credits: credits("SchoolMouv")
      },
      {
        id: "asie-2023-svt",
        images: 4,
        titre: "Le Chili, une région sismique",
        niveau: 2,
        source: "Brevet Asie, 2023 — Sciences, partie SVT",
        enonce: `<p>Expliquer la sismicité près de Coquimbo avec la carte des plaques, interpréter des mesures GPS et un modèle (plaque de polystyrène), puis reconstituer l'enchaînement qui mène à un séisme.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/sciences/annees/annee-2023/asie/sujet-et-correction/brevet-sciences-asie-2023-sujet.pdf#page=6",
        corrige: "https://www.kartable.fr/ressources/svt/exercice-type-brevet/asie-2023-le-chili-une-region-sismique/65785/149408",
        correction: `<ol><li>Coquimbo est à la <strong>frontière entre deux plaques</strong> (Nazca et sud-américaine) en mouvement : les contraintes s'y accumulent puis se libèrent brutalement → séismes.</li><li>QCM : les plaques <strong>se rapprochent</strong> ; les vibrations sont dues à la <strong>rupture</strong> de la plaque de polystyrène ; le serre-joint représente des contraintes de <strong>convergence</strong>.</li><li>Enchaînement : convergence des plaques → accumulation de contraintes → déformation des roches → <strong>rupture</strong> et libération d'énergie → propagation des ondes sismiques → conséquences en surface (dégâts, tsunamis).</li></ol>`,
        credits: "Sujet officiel du DNB · correction : Kartable (questions reformulées en QCM sur leur site, accès gratuit limité). Réponses rattachées ici aux questions officielles."
      }
    ]
  }
];
})();
