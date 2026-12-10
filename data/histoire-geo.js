/*
 * Chapitres d'Histoire-Géographie & EMC — voir data/maths.js pour le format.
 * Sujets officiels : classement par thème de l'académie de Versailles
 *   (https://histoire.ac-versailles.fr/spip.php?rubrique128).
 * Corrigés : SchoolMouv, Groupe Réussite, Digischool (pages en accès libre).
 */
(() => {
const V = "https://histoire.ac-versailles.fr/IMG/pdf/";
const SM = (slug) => `https://www.schoolmouv.fr/corriges-brevet/sujet-brevet-histoire-geographie-enseignement-moral-et-civique-${slug}-corrige/corrige-brevet`;
const GR = "https://groupe-reussite.fr/ressources/wp-content/uploads/";
const credits = (c) => `Sujet officiel du DNB (académie de Versailles) · corrigé complet : ${c}. Résumé reformulé.`;

window.CHAPITRES = [
  {
    id: "civils-militaires-1gm",
    titre: "Histoire — Civils et militaires dans la Première Guerre mondiale",
    description: "Thème 1 : L'Europe, un théâtre majeur des guerres totales (1914-1945)",
    exercices: [
      {
        id: "asie-2025-ex1",
        images: 2,
        titre: "Les femmes dans l'effort de guerre",
        niveau: 2,
        source: "Brevet Asie, 2025 — Exercice 1 (analyse de documents)",
        enonce: `<p>Deux documents : l'appel de René Viviani aux femmes françaises (7 août 1914) et une photo d'un atelier d'obus (1917). Contexte, explication, relevés dans le texte, puis question de synthèse sur la participation des femmes à l'effort de guerre.</p>`,
        sujet: V + "dnb_asie_hg_2025.pdf",
        corrige: SM("2025-sujet-centres-etrangers-asie"),
        correction: `<ul>
          <li><strong>Contexte</strong> : août 1914, début de la guerre ; les hommes sont mobilisés.</li>
          <li><strong>Pourquoi s'adresser aux femmes</strong> : il faut qu'elles remplacent les hommes aux champs pour nourrir le pays et soutenir l'effort de guerre.</li>
          <li><strong>Relevés</strong> : la moisson est inachevée, les vendanges approchent ; il faut « remplacer sur le champ du travail ceux qui sont sur le champ de bataille ».</li>
          <li><strong>Usine d'obus (1917)</strong> : remplacer les ouvriers partis au front et produire massivement des munitions.</li>
          <li><strong>Synthèse</strong> : travail agricole, usines d'armement (« munitionnettes »), infirmières, tenue du foyer, soutien moral (lettres), collectes.</li>
        </ul>`,
        credits: credits("SchoolMouv")
      }
    ]
  },
  {
    id: "aires-urbaines",
    titre: "Géographie — Les aires urbaines, géographie d'une France mondialisée",
    exercices: [
      {
        id: "asie-2026-ex2",
        images: 2,
        titre: "Organisation et dynamiques des aires urbaines",
        niveau: 2,
        source: "Brevet Asie, 2026 — Exercice 2 (développement construit + repères)",
        enonce: `<p>Développement construit sur l'organisation et les dynamiques des aires urbaines, puis repères sur une carte de France (aires urbaines, mers et océans, fleuve, façade maritime).</p>`,
        sujet: V + "diplome-national-du-brevet-2026-histoire-geographie-enseignement-moral-et-civique-serie-generale_0.pdf",
        corrige: GR + "2026/06/corrige-brevet-histoire-geographie-2026-asie.pdf",
        correction: `<ul>
          <li><strong>Organisation</strong> : ville-centre (emplois, services) → banlieue (= pôle urbain) → couronne périurbaine.</li>
          <li><strong>Dynamiques</strong> : étalement urbain, explosion des mobilités (navettes domicile-travail, surtout en voiture), développement des transports en commun (tram, RER).</li>
          <li><strong>Métropolisation</strong> : concentration des fonctions de commandement dans les grandes métropoles (Paris, puis Lyon, Toulouse, Bordeaux…).</li>
          <li><strong>Repères</strong> : ex. Paris et Marseille ; océan Atlantique / mer Méditerranée ; la Loire ; aires urbaines représentées par un figuré ponctuel.</li>
        </ul>`,
        credits: credits("Groupe Réussite")
      },
      {
        id: "metropole-2019-ex2",
        images: 1,
        titre: "Organisation et dynamiques d'une aire urbaine",
        niveau: 2,
        source: "Brevet Métropole, 2019 — Exercice 2 (développement construit)",
        enonce: `<p>Développement construit d'environ vingt lignes sur l'organisation et les dynamiques d'une aire urbaine française étudiée en classe, puis repères géographiques.</p>`,
        sujet: V + "dnbmetro19_hgemc_gen.pdf",
        corrige: SM("2019"),
        correction: `<ul>
          <li><strong>Plan</strong> : 1) organisation de l'aire urbaine ; 2) ses dynamiques actuelles (exemple du corrigé : Montpellier).</li>
          <li><strong>Organisation</strong> : centre-ville historique (activités, emplois), banlieues, couronne périurbaine.</li>
          <li><strong>Dynamiques</strong> : forte croissance depuis les années 1960, périurbanisation et étalement urbain, migrations pendulaires, saturation des routes → tramway ; grignotage des espaces ruraux.</li>
        </ul>`,
        credits: credits("SchoolMouv")
      }
    ]
  },
  {
    id: "espaces-faible-densite",
    titre: "Géographie — Les espaces de faible densité et leurs atouts",
    exercices: [
      {
        id: "metropole-2026-ex1",
        images: 2,
        titre: "Le Morvan, un espace de faible densité attractif",
        niveau: 1,
        source: "Brevet Métropole, 2026 — Exercice 1 (analyse de documents)",
        enonce: `<p>Une campagne publicitaire du Morvan dans le métro parisien et un article sur l'IGP des sapins de Noël du Morvan : identifier l'espace, le public visé, les acteurs, l'intérêt d'un label, puis montrer les atouts des espaces de faible densité.</p>`,
        sujet: V + "diplome-national-du-brevet-2026-histoire-geographie-enseignement-moral-et-civique-serie-generale_2.pdf",
        corrige: "https://www.digischool.fr/annales/corrige-histoire-geo-emc-dnb-metropole-2026-j5vg",
        correction: `<ol>
          <li>Le <strong>Morvan</strong>, en Bourgogne-Franche-Comté.</li>
          <li>Aux usagers du métro parisien, des citadins (sportifs).</li>
          <li>Bourgogne-Franche-Comté Tourisme et le Parc naturel régional du Morvan.</li>
          <li>L'IGP garantit l'origine et la qualité, distingue le produit de la concurrence et valorise une culture plus respectueuse de l'environnement → atout économique.</li>
          <li>Atouts : paysages et nature (tourisme vert, activités de plein air), produits du terroir reconnus, qui attirent visiteurs et activités.</li>
        </ol>`,
        credits: credits("Digischool")
      },
      {
        id: "etrangers-2023-ex1",
        images: 2,
        titre: "La Lozère cherche de nouveaux habitants",
        niveau: 1,
        source: "Brevet Centres étrangers (groupe 1), 2023 — Exercice 1 (analyse de documents)",
        enonce: `<p>Une affiche du département de la Lozère et un article sur les campagnes françaises : auteur et destinataire, objectif de l'affiche, arguments du texte, puis les atouts des espaces de faible densité.</p>`,
        sujet: V + "centres_etrangers_groupe_1_2023.pdf",
        corrige: SM("2023-sujet-centres-etrangers"),
        correction: `<ul>
          <li><strong>Affiche</strong> : réalisée par le conseil départemental de la Lozère pour les personnes qui veulent s'y installer avec un projet (tourisme, agriculture, artisanat) ; deux jours de présentation, rencontres, visites → attirer de nouveaux habitants.</li>
          <li>Les familles recherchent une <strong>meilleure qualité de vie</strong>.</li>
          <li><strong>Arguments du texte</strong> : croissance démographique favorable des territoires peu denses ; bonne dotation en argent public ; création d'emplois et d'activités innovantes.</li>
          <li><strong>Synthèse</strong> : arrivée de néoruraux, emplois, tourisme, cadre de vie → des atouts à valoriser.</li>
        </ul>`,
        credits: credits("SchoolMouv")
      },
      {
        id: "amnord-2019-ex2",
        images: 1,
        titre: "Les atouts des espaces de faible densité",
        niveau: 3,
        source: "Brevet Amérique du Nord, 2019 — Exercice 2 (développement construit)",
        enonce: `<p>Développement construit d'environ vingt lignes : montrer que les espaces de faible densité (espaces ruraux, montagnes, littoraux peu urbanisés) mettent en valeur leurs atouts pour dépasser leurs contraintes.</p>`,
        sujet: V + "hgemc_serie_gen_am19.pdf",
        corrige: GR + "Annales/brevet/correction-sujet-brevet-histoire-geo-2019-amerique-nord.pdf",
        correction: `<ul>
          <li><strong>Intro</strong> : espaces éloignés des métropoles, avec des contraintes, mais des atouts.</li>
          <li><strong>Espaces ruraux</strong> (Bourgogne, Auvergne, Dordogne…) : exode rural passé, mais calme, nature, terroirs → tourisme vert et culturel, installation d'urbains.</li>
          <li><strong>Montagnes</strong> : pentes, froid… mais stations de ski depuis les années 1960 (Alpes, Pyrénées, Jura, Massif central) → tourisme d'hiver.</li>
          <li><strong>Littoraux peu urbanisés</strong> : tourisme et espaces protégés (voir le corrigé complet).</li>
        </ul>`,
        credits: credits("Groupe Réussite")
      }
    ]
  },
  {
    id: "regles-jeu-democratique",
    titre: "EMC — Les règles du jeu démocratique",
    exercices: [
      {
        id: "etrangers-2023-ex3",
        images: 2,
        titre: "Faire vivre la démocratie : le droit de vote",
        niveau: 1,
        source: "Brevet Centres étrangers (groupe 1), 2023 — Exercice 3 (EMC)",
        enonce: `<p>Un texte sur le droit de vote en France et une affiche de Fontenay-sous-Bois contre l'abstention : rôle du vote, pourquoi il n'est pas obligatoire, moyens pour convaincre les jeunes de s'inscrire.</p>`,
        sujet: V + "centres_etrangers_groupe_1_2023.pdf",
        corrige: SM("2023-sujet-centres-etrangers"),
        correction: `<ul>
          <li>Le vote permet d'<strong>élire ses représentants</strong> (députés, maires, président…) et de <strong>décider directement</strong> par référendum.</li>
          <li><strong>Pas obligatoire</strong> car il faudrait une sanction pénale pour le faire respecter, et cela pourrait fausser les résultats (plus de votes blancs ou nuls).</li>
          <li>La mairie veut pousser les jeunes à <strong>s'inscrire sur les listes électorales et à voter</strong> : campagne originale avec des célébrités et un QR code pour s'inscrire facilement.</li>
        </ul>`,
        credits: credits("SchoolMouv")
      },
      {
        id: "asie-2026-emc",
        images: 2,
        titre: "Le rôle des députés dans la démocratie représentative",
        niveau: 1,
        source: "Brevet Asie, 2026 — Exercice 3 (EMC)",
        enonce: `<p>Situation pratique : où siègent les députés, quel pouvoir ils exercent, leurs missions dans le parcours de la loi, et pourquoi ils représentent toute la Nation.</p>`,
        sujet: V + "diplome-national-du-brevet-2026-histoire-geographie-enseignement-moral-et-civique-serie-generale_0.pdf",
        corrige: GR + "2026/06/corrige-brevet-histoire-geographie-2026-asie.pdf",
        correction: `<ol>
          <li>À l'<strong>Assemblée nationale</strong>.</li>
          <li>Le <strong>pouvoir législatif</strong> : ils font et votent la loi.</li>
          <li>Déposer des propositions de loi, proposer des amendements, voter les lois (et le budget).</li>
          <li>Élu dans une circonscription, le député vote des lois pour tout le pays : il représente <strong>la Nation entière</strong>.</li>
          <li>Dans une démocratie représentative, les citoyens élisent des députés qui décident en leur nom : leur rôle est essentiel.</li>
        </ol>`,
        credits: credits("Groupe Réussite")
      },
      {
        id: "metropole-2026-emc",
        images: 2,
        titre: "Faire vivre la démocratie par l'engagement",
        niveau: 1,
        source: "Brevet Métropole, 2026 — Exercice 3 (EMC)",
        enonce: `<p>La plateforme JeVeuxAider.gouv.fr et l'article 2 de la Constitution : identifier l'action du gouvernement, les motivations des jeunes, la valeur républicaine concernée, puis rédiger une candidature de bénévole.</p>`,
        sujet: V + "diplome-national-du-brevet-2026-histoire-geographie-enseignement-moral-et-civique-serie-generale_2.pdf",
        corrige: "https://www.digischool.fr/annales/corrige-histoire-geo-emc-dnb-metropole-2026-j5vg",
        correction: `<ul>
          <li>Action : la plateforme <strong>JeVeuxAider.gouv.fr</strong>, qui facilite le bénévolat.</li>
          <li>Motivations : agir pour l'intérêt général, contribuer au collectif (« chacun pour tous »).</li>
          <li>Valeur de la devise : la <strong>Fraternité</strong> (solidarité).</li>
          <li>Le bénévolat met en pratique fraternité et solidarité, agit pour l'intérêt général → il fait vivre la démocratie au quotidien.</li>
          <li>Production écrite : une candidature précise (mission, lieu, valeurs défendues).</li>
        </ul>`,
        credits: credits("Digischool")
      }
    ]
  }
];
})();
