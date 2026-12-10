/*
 * Français — pas de thème particulier : les exercices se ressemblent,
 * ils sont donc regroupés dans un seul bloc. Voir data/maths.js pour le format.
 * Chaque exercice = une épreuve de brevet (texte, questions, grammaire, dictée, rédaction).
 * Le sujet est reproduit sur la page du corrigé (SchoolMouv / Digischool, accès libre).
 */
(() => {
const SM = (slug) => `https://www.schoolmouv.fr/corriges-brevet/${slug}/corrige-brevet`;
const credits = (c) => `Sujet officiel du DNB · sujet et corrigé complet : ${c}. Résumé reformulé.`;

window.CHAPITRES = [
  {
    id: "exercices-brevet",
    titre: "Exercices type brevet",
    description: "Compréhension, grammaire, réécriture, dictée, rédaction",
    exercices: [
      {
        id: "metropole-2026-comprehension",
        images: ["metropole-2026-comprehension-1.png","metropole-2026-comprehension-2.png","metropole-2026-comprehension-3.png","metropole-2026-comprehension-4.png","metropole-2026-redaction-1.png"],
        titre: "Cendrars, L'Homme foudroyé — compréhension et rédaction",
        niveau: 2,
        source: "Brevet Métropole, 2026 — Français (épreuve complète)",
        enonce: `<p>Un soldat de la Première Guerre mondiale, seul la nuit près des tranchées ennemies, guette un ennemi invisible. Questions de compréhension et d'analyse des procédés, grammaire, dictée et rédaction.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-grammaire/annees/annee-2026/metropole/sujet-et-correction/brevet-francais-grammaire-metropole-2026-sujet.pdf",
        corrige: "https://www.digischool.fr/annales/corrige-de-francais-dnb-metropole-2026-4xs0",
        correction: `<ul>
          <li><strong>Titres des parties</strong> : l'attente angoissée d'un ennemi invisible ; une peur nourrie par une fausse alerte ; le feu jaillit de la nuit ; l'illusion du retour au calme.</li>
          <li><strong>Émotion</strong> : une peur intense — « J'aurais crié de frayeur », signes physiques (sueur).</li>
          <li><strong>Procédés</strong> : répétition de « Rien » en phrases très courtes (attente insoutenable) ; points de suspension et rythme rapide.</li>
          <li><strong>Rédaction</strong> : le corrigé propose un récit à la 1<sup>re</sup> personne où le soldat raconte sa nuit à ses camarades.</li>
        </ul>`,
        credits: credits("Digischool")
      },
      {
        id: "etrangers-2025-comprehension",
        images: 5,
        titre: "Molière, Tartuffe — compréhension, grammaire, dictée",
        niveau: 2,
        source: "Brevet Centres étrangers (groupe 1), 2025 — Français",
        enonce: `<p>La scène où Elmire fait parler Tartuffe pendant qu'Orgon est caché sous la table : choisir le bon résumé, analyser la situation et les répliques, grammaire et dictée.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-grammaire/annees/annee-2025/centres-etrangers/sujet-et-correction/brevet-francais-grammaire-centres-etrangers-2025-sujet.pdf",
        corrige: SM("centres-etrangers-groupe-1-francais-2025-grammaire-comprehension-et-dictee"),
        correction: `<ul>
          <li><strong>Bon résumé : b</strong> — Elmire fait parler Tartuffe tout en repoussant ses avances pour qu'Orgon le chasse.</li>
          <li>Justification par citations : elle le pousse à se dévoiler (« Quoi ! de votre poursuite on ne peut se parer… ») alors que son mari entend tout.</li>
          <li>Méthode : toujours justifier avec des citations expliquées et répondre à chaque partie d'une question double.</li>
        </ul>`,
        credits: credits("SchoolMouv")
      },
      {
        id: "etrangers-2025-redaction",
        images: 1,
        titre: "Rédaction : le monologue d'Orgon",
        niveau: 3,
        source: "Brevet Centres étrangers (groupe 1), 2025 — Français, rédaction",
        enonce: `<p>Sujet d'imagination : Orgon sort de sa cachette, seul sur scène. Écrire son monologue théâtral : il comprend ce qui s'est passé, exprime ses sentiments et ses doutes, puis prend une décision.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-redaction/annees/annee-2025/centres-etrangers/sujet-et-correction/brevet-francais-redaction-centres-etrangers-2025-sujet.pdf",
        corrige: SM("sujet-brevet-corrige-centres-etrangers-groupe-1-francais-2025-redaction"),
        correction: `<ul>
          <li>Analyse du sujet : <strong>quand</strong> (après le départ de Tartuffe et d'Elmire), <strong>qui</strong> (Orgon seul, s'adressant au public), <strong>quoi</strong> (ce qu'il a vu, ses sentiments, une décision).</li>
          <li>Plan en 3 temps : I. il comprend progressivement ; II. sentiments et doutes (paroles + didascalies) ; III. décision finale.</li>
          <li>Respecter la forme théâtrale : monologue, didascalies, ponctuation expressive.</li>
        </ul>`,
        credits: credits("SchoolMouv")
      },
      {
        id: "amnord-2024-comprehension",
        images: 3,
        titre: "Daudet, Wood'stown — compréhension, grammaire, dictée",
        niveau: 2,
        source: "Brevet Amérique du Nord, 2024 — Français",
        enonce: `<p>Une ville construite au milieu d'une forêt qui reprend ses droits : donner un titre au passage, analyser la « résistance » de la forêt, questions de langue et dictée.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-grammaire/annees/annee-2024/amerique-du-nord/sujet-et-correction/brevet-francais-grammaire-amerique-du-nord-2024-sujet.pdf",
        corrige: SM("sujet-brevet-corrige-sujet-amerique-du-nord-francais-2024-grammaire-comprehension-et-dictee"),
        correction: `<ul>
          <li><strong>Titre possible</strong> : « Une forêt contre les hommes » — la nature résiste aux hommes qui veulent bâtir une ville.</li>
          <li>Citations : « L'emplacement était superbe pour bâtir une ville » / les murailles « croulaient sous l'effort des racines ».</li>
          <li>Le titre <em>Wood'stown</em> associe <em>wood</em> (forêt) et <em>town</em> (ville) : l'opposition est au cœur du texte.</li>
          <li>La « résistance » est celle de la forêt : à justifier par trois citations expliquées.</li>
        </ul>`,
        credits: credits("SchoolMouv")
      },
      {
        id: "amnord-2024-redaction",
        images: 1,
        titre: "Rédaction (réflexion ou imagination)",
        niveau: 3,
        source: "Brevet Amérique du Nord, 2024 — Français, rédaction",
        enonce: `<p>Deux sujets au choix, en lien avec le texte de Daudet : un sujet de réflexion argumenté et un sujet d'imagination.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-redaction/annees/annee-2024/amerique-du-nord/sujet-et-correction/brevet-francais-redaction-amerique-du-nord-2024-sujet.pdf",
        corrige: SM("sujet-brevet-corrige-sujet-amerique-du-nord-francais-2024-redaction"),
        correction: `<ul>
          <li>Ne traiter qu'<strong>un seul</strong> des deux sujets ; utiliser le brouillon pour trier ses idées.</li>
          <li>Réflexion : répondre à la question posée avec des arguments et des exemples (cours, texte étudié, culture personnelle).</li>
          <li>Imagination : respecter toutes les contraintes de la consigne ; viser 40 à 60 lignes dans un français correct.</li>
        </ul>`,
        credits: credits("SchoolMouv")
      },
      {
        id: "etrangers-2023-comprehension",
        images: 4,
        titre: "Un poème sur un rouge-gorge — compréhension, grammaire, dictée",
        niveau: 1,
        source: "Brevet Centres étrangers, 2023 — Français",
        enonce: `<p>Un poème en vers libres où le poète raconte une scène de nature avec un rouge-gorge : qui parle, thème, actions du poète, interprétation, langue et dictée.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-grammaire/annees/annee-2023/centres-etrangers/sujet-et-correction/brevet-francais-grammaire-centres-etrangers-2023-sujet.pdf",
        corrige: SM("sujet-brevet-corrige-centres-etrangers-francais-2023"),
        correction: `<ul>
          <li>C'est le <strong>poète</strong> qui parle ; il décrit la nature qui l'entoure, en particulier un <strong>rouge-gorge</strong>.</li>
          <li>Attention : c'est un poème en vers libres, à ne pas confondre avec un récit.</li>
          <li>Méthode : lire le paratexte (sans le citer), lire toutes les questions avant de répondre, adapter la longueur au nombre de points.</li>
        </ul>`,
        credits: credits("SchoolMouv")
      },
      {
        id: "etrangers-2023-redaction",
        images: 1,
        titre: "Rédaction (deux sujets au choix)",
        niveau: 3,
        source: "Brevet Centres étrangers, 2023 — Français, rédaction",
        enonce: `<p>Deux sujets en lien avec le poème, l'image et la dictée de la première partie.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-redaction/annees/annee-2023/centres-etrangers/sujet-et-correction/brevet-francais-redaction-centres-etrangers-2023-sujet.pdf",
        corrige: SM("sujet-brevet-corrige-centres-etrangers-francais-2023-redaction"),
        correction: `<ul>
          <li>La rédaction est notée sur <strong>40 points</strong> ; viser au moins une quarantaine de lignes si rien n'est précisé.</li>
          <li>S'appuyer sur le texte, l'image et la dictée de la 1<sup>re</sup> partie pour ne pas être hors-sujet.</li>
          <li>Ne rien écrire qui permette de vous identifier (nom, signature).</li>
        </ul>`,
        credits: credits("SchoolMouv")
      },
      {
        id: "metropole-2019-comprehension",
        titre: "Souvenirs d'enfance à la plage — grammaire et compréhension",
        niveau: 2,
        source: "Brevet 2019 — Français",
        enonce: `<p>Un récit de souvenirs d'enfance (les frites partagées, la course sur la plage) : grammaire (compléments, expansions du nom), réécriture, compréhension.</p>`,
        corrige: SM("sujet-brevet-corrige-francais-2019"),
        correction: `<ul>
          <li>COD de « savourait » : « l'unique friandise chaude et parfumée d'huile forte qu'il leur laissait ».</li>
          <li>Expansions du nom « friandise » : trois adjectifs (unique, chaude, parfumée — complété par « d'huile forte ») + une proposition relative.</li>
          <li>« Après que » + <strong>indicatif</strong> : l'action a réellement eu lieu.</li>
          <li>Réécriture : accorder tous les mots qui dépendent du sujet modifié.</li>
        </ul>`,
        credits: credits("SchoolMouv")
      }
    ]
  }
];
})();
