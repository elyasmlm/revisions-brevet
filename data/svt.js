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
      }
    ]
  },
  {
    id: "activite-interne-risques",
    titre: "Activité interne de la Terre : séismes, volcans et risques",
    description: "4ème · Séismes, volcanisme · Aléa / enjeu / risque · Lutte contre les risques géologiques",
    exercices: []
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
      }
    ]
  }
];
})();
