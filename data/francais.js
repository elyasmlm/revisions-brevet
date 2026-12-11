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
        id: "metropole-2022-comprehension",
        images: 4,
        titre: "La Fontaine, « Le Lion et le Moucheron » — compréhension et grammaire",
        niveau: 2,
        source: "Brevet Métropole, 2022 — Français",
        enonce: `<p>Une fable : le Lion méprise le Moucheron, qui lui déclare la guerre et le bat, avant d'être pris dans une toile d'araignée. Questions sur les personnages, le combat, la morale, l'image ; grammaire et réécriture.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-grammaire/annees/annee-2022/metropole/sujet-et-correction/brevet-francais-grammaire-metropole-2022-sujet.pdf",
        corrige: "https://groupe-reussite.fr/ressources/wp-content/uploads/Annales/brevet/corrige-brevet-francais-2022-metropole.pdf",
        correction: `<ul><li>Au vers 1, c'est le <strong>Lion</strong> qui parle, au <strong>Moucheron</strong>.</li><li>Le Moucheron lui déclare la guerre, vexé par le <strong>mépris</strong> du Lion (tutoiement, impératif « Va-t-en », insultes sur sa petitesse).</li><li>C'est le <strong>Moucheron</strong> qui domine le combat : « lui-même », « fut le Trompette et le Héros », « l'invisible ennemi triomphe ».</li><li>Barème : une réponse non rédigée coûte des points ; toujours justifier avec des citations.</li></ul>`,
        credits: "Sujet officiel du DNB · éléments de correction officiels (avec barème), mis en ligne par Groupe Réussite. Résumé reformulé."
      },
      {
        id: "metropole-2022-redaction",
        images: 1,
        titre: "Rédaction : le récit du Moucheron victorieux",
        niveau: 3,
        source: "Brevet Métropole, 2022 — Français, rédaction",
        enonce: `<p>Deux sujets au choix (imagination ou réflexion), en lien avec le texte de La Fontaine.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-redaction/annees/annee-2022/metropole/sujet-et-correction/brevet-francais-redaction-metropole-2022-sujet.pdf",
        corrige: "https://groupe-reussite.fr/ressources/wp-content/uploads/Annales/brevet/corrige-brevet-francais-2022-metropole.pdf",
        correction: `<ul><li><strong>Imagination</strong> : le Moucheron raconte sa victoire aux autres animaux — montrer son caractère (vantard), ses sentiments et les réactions des animaux ; 1<sup>re</sup> ou 3<sup>e</sup> personne.</li><li><strong>Réflexion</strong> : la littérature et les arts peuvent-ils nous aider à réfléchir sur notre propre comportement ? Développement organisé avec des exemples (fables, romans, films…).</li></ul>`,
        credits: "Sujet officiel du DNB · éléments de correction officiels (avec barème), mis en ligne par Groupe Réussite. Résumé reformulé."
      },
      {
        id: "metropole-2023-comprehension",
        images: 5,
        titre: "George Sand, Histoire de ma vie — compréhension et grammaire",
        niveau: 2,
        source: "Brevet Métropole, 2023 — Français",
        enonce: `<p>Souvenir d'enfance : des enfants jouent à traverser une rivière imaginaire dessinée à la craie dans une chambre, jusqu'à y croire vraiment. Questions sur le jeu et l'illusion, une photographie de Doisneau ; grammaire et réécriture.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-grammaire/annees/annee-2023/metropole/sujet-et-correction/brevet-francais-grammaire-metropole-2023-sujet.pdf",
        corrige: "https://groupe-reussite.fr/ressources/wp-content/uploads/Annales/brevet/corrige-brevet-francais-2023-metropole.pdf",
        correction: `<ul><li>« Nous » désigne les <strong>trois enfants</strong> : la narratrice, Ursule et Hippolyte.</li><li>La scène se passe <strong>dans une chambre</strong> : la rivière est dessinée à la craie sur le carreau, c'est une rivière <strong>imaginaire</strong> (« Hippolyte s'était déjà noyé plusieurs fois »).</li><li>L'illusion « gagne » les enfants : ils réagissent comme si le danger était réel (relever trois éléments du texte).</li><li>Barème : 1 point pour l'explication, 1 point pour la citation.</li></ul>`,
        credits: "Sujet officiel du DNB · éléments de correction officiels (avec barème), mis en ligne par Groupe Réussite. Résumé reformulé."
      },
      {
        id: "metropole-2023-redaction",
        images: 1,
        titre: "Rédaction : un jeu qui devient une aventure",
        niveau: 3,
        source: "Brevet Métropole, 2023 — Français, rédaction",
        enonce: `<p>Deux sujets au choix (imagination ou réflexion), en lien avec le texte de George Sand.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-redaction/annees/annee-2023/metropole/sujet-et-correction/brevet-francais-redaction-metropole-2023-sujet.pdf",
        corrige: "https://groupe-reussite.fr/ressources/wp-content/uploads/Annales/brevet/corrige-brevet-francais-2023-metropole.pdf",
        correction: `<ul><li><strong>Imagination</strong> : raconter à la 1<sup>re</sup> personne un jeu qui vous a entraîné dans une aventure imaginaire intense (descriptions, sentiments, sensations).</li><li><strong>Réflexion</strong> : pourquoi parle-t-on de soi dans des œuvres autobiographiques ? Arguments illustrés par des œuvres précises.</li></ul>`,
        credits: "Sujet officiel du DNB · éléments de correction officiels (avec barème), mis en ligne par Groupe Réussite. Résumé reformulé."
      },
      {
        id: "metropole-2024-comprehension",
        images: 4,
        titre: "Marc Dugain, La Chambre des officiers — compréhension et grammaire",
        niveau: 2,
        source: "Brevet Métropole, 2024 — Français",
        enonce: `<p>Des « gueules cassées » de la Grande Guerre, soignés dans le même hôpital, apprennent à communiquer malgré leurs blessures ; Marguerite raconte son histoire. Questions sur les personnages, la communication, l'image ; grammaire et réécriture.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-grammaire/annees/annee-2024/metropole/sujet-et-correction/brevet-francais-grammaire-metropole-2024-sujet.pdf",
        corrige: "https://groupe-reussite.fr/ressources/wp-content/uploads/Annales/brevet/corrige-brevet-francais-2024-metropole.pdf",
        correction: `<ul><li>Personnages : le narrateur <strong>Adrien</strong>, ses amis officiers <strong>Penanster</strong> et <strong>Weil</strong>, et <strong>Marguerite</strong>.</li><li>Points communs : ils ont fait la Grande Guerre, sont <strong>blessés au visage</strong> et soignés dans le même hôpital.</li><li>Ils communiquent difficilement : le narrateur et Weil n'ont plus de bouche, Marguerite est sourde mais lit sur les lèvres… puis ils trouvent d'autres moyens de se comprendre.</li></ul>`,
        credits: "Sujet officiel du DNB · éléments de correction officiels (avec barème), mis en ligne par Groupe Réussite. Résumé reformulé."
      },
      {
        id: "metropole-2024-redaction",
        images: 1,
        titre: "Rédaction : le récit de Marguerite",
        niveau: 3,
        source: "Brevet Métropole, 2024 — Français, rédaction",
        enonce: `<p>Deux sujets au choix (imagination ou réflexion), en lien avec le texte de Marc Dugain.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-redaction/annees/annee-2024/metropole/sujet-et-correction/brevet-francais-redaction-metropole-2024-sujet.pdf",
        corrige: "https://groupe-reussite.fr/ressources/wp-content/uploads/Annales/brevet/corrige-brevet-francais-2024-metropole.pdf",
        correction: `<ul><li><strong>Imagination</strong> : écrire la suite du récit de Marguerite à la 1<sup>re</sup> personne, jusqu'à l'accident qui l'a blessée, en commençant par la phrase imposée ; mêler narration et description.</li><li><strong>Réflexion</strong> : que peuvent apporter les récits de vie, réels ou fictifs, à ceux qui les découvrent ?</li></ul>`,
        credits: "Sujet officiel du DNB · éléments de correction officiels (avec barème), mis en ligne par Groupe Réussite. Résumé reformulé."
      },
      {
        id: "metropole-2025-comprehension",
        images: 4,
        titre: "Simone de Beauvoir, La Force de l'âge — compréhension et grammaire",
        niveau: 2,
        source: "Brevet Métropole, 2025 — Français",
        enonce: `<p>La narratrice arrive à Marseille pour son premier poste de professeure : un moment qui marque le début d'une vie nouvelle et indépendante. Questions sur le récit, l'image ; grammaire et réécriture.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-grammaire/annees/annee-2025/metropole/sujet-et-correction/brevet-francais-grammaire-metropole-2025-sujet.pdf",
        corrige: "https://groupe-reussite.fr/ressources/wp-content/uploads/2026/06/corrige-brevet-francais-metropole-2025.pdf",
        correction: `<ul><li>Elle vient à Marseille pour <strong>enseigner</strong> : « quatorze heures de cours chaque semaine ».</li><li>Moment important : « l'éclat des grands événements », « un tournant absolument neuf ».</li><li>Vie nouvelle : rupture avec le passé, anonymat (« Ici, je n'existais pour personne »), tout est à inventer ; l'escalier descendu marche après marche est symbolique.</li></ul>`,
        credits: "Sujet officiel du DNB · proposition de corrigé : Groupe Réussite. Résumé reformulé."
      },
      {
        id: "metropole-2025-redaction",
        images: 1,
        titre: "Rédaction : une lettre de la narratrice",
        niveau: 3,
        source: "Brevet Métropole, 2025 — Français, rédaction",
        enonce: `<p>Deux sujets au choix (imagination ou réflexion), en lien avec le texte de Simone de Beauvoir.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-redaction/annees/annee-2025/metropole/sujet-et-correction/brevet-francais-redaction-metropole-2025-sujet.pdf",
        corrige: "https://groupe-reussite.fr/ressources/wp-content/uploads/2026/06/corrige-brevet-francais-metropole-2025.pdf",
        correction: `<ul><li><strong>Imagination</strong> : la narratrice écrit à ses parents et raconte ses premiers jours (expériences, lieux, rencontres, impressions) — respecter la forme de la lettre.</li><li><strong>Réflexion</strong> : la littérature et les arts font-ils découvrir des lieux comme si on y était ?</li></ul>`,
        credits: "Sujet officiel du DNB · proposition de corrigé : Groupe Réussite. Résumé reformulé."
      },
      {
        id: "asie-2025-comprehension",
        images: 4,
        titre: "Salma Kojoc, Noir Liban — compréhension et grammaire",
        niveau: 2,
        source: "Brevet Asie, 2025 — Français",
        enonce: `<p>Une broche en perle fait remonter les souvenirs de la narratrice : la séparation de ses parents, le départ pour le Liban, la transmission entre générations. Questions sur la mémoire, une photographie ; grammaire et réécriture.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-grammaire/annees/annee-2025/asie/sujet-et-correction/brevet-francais-grammaire-asie-2025-sujet.pdf",
        corrige: "https://groupe-reussite.fr/ressources/wp-content/uploads/2026/06/corrige-brevet-francais-asie-2025.pdf",
        correction: `<ul><li>Titre possible : « La broche du souvenir » — l'objet est le fil conducteur et déclenche le travail de mémoire.</li><li>La « grande rupture » : la <strong>séparation des parents</strong> (« l'absence de la mère »), puis le départ avec le père vers le Liban.</li><li>Une famille <strong>brisée</strong> : la photo ne montre qu'une « fiction familiale ».</li></ul>`,
        credits: "Sujet officiel du DNB · proposition de corrigé : Groupe Réussite. Résumé reformulé."
      },
      {
        id: "asie-2025-redaction",
        images: 1,
        titre: "Rédaction : un objet et un souvenir",
        niveau: 3,
        source: "Brevet Asie, 2025 — Français, rédaction",
        enonce: `<p>Deux sujets au choix (imagination ou réflexion), en lien avec le texte de Salma Kojoc.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-redaction/annees/annee-2025/asie/sujet-et-correction/brevet-francais-redaction-asie-2025-sujet.pdf",
        corrige: "https://groupe-reussite.fr/ressources/wp-content/uploads/2026/06/corrige-brevet-francais-asie-2025.pdf",
        correction: `<ul><li><strong>Imagination</strong> : vous retrouvez un objet qui évoque un souvenir ; racontez l'histoire qui vous lie à lui.</li><li><strong>Réflexion</strong> : pourquoi les œuvres qui évoquent des souvenirs personnels peuvent-elles nous plaire ?</li></ul>`,
        credits: "Sujet officiel du DNB · proposition de corrigé : Groupe Réussite. Résumé reformulé."
      },
      {
        id: "asie-2026-comprehension",
        images: 4,
        titre: "Mariette Navarro, Ultramarins — compréhension et grammaire",
        niveau: 2,
        source: "Brevet Asie, 2026 — Français",
        enonce: `<p>Une femme commandante de navire marchand : son héritage familial, les obstacles et les préjugés rencontrés dans un métier d'hommes. Questions sur le personnage, l'image ; grammaire et réécriture.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-grammaire/annees/annee-2026/asie/sujet-et-correction/brevet-francais-grammaire-asie-2026-sujet.pdf",
        corrige: "https://groupe-reussite.fr/ressources/wp-content/uploads/2026/06/corrige-brevet-francais-asie-2026.pdf",
        correction: `<ul><li>Métier : <strong>commandante de navire</strong> (« celle qui donne les ordres »).</li><li>Destinée à la mer : <strong>fille de commandant</strong>, elle connaît très tôt les bateaux.</li><li>Obstacles : devoir faire ses preuves sous des regards méfiants, les moqueries, le <strong>préjugé sexiste</strong> (elle n'aurait pas « les bras »).</li></ul>`,
        credits: "Sujet officiel du DNB · proposition de corrigé : Groupe Réussite. Résumé reformulé."
      },
      {
        id: "asie-2026-redaction",
        images: 1,
        titre: "Rédaction : les obstacles et la détermination",
        niveau: 3,
        source: "Brevet Asie, 2026 — Français, rédaction",
        enonce: `<p>Deux sujets au choix (imagination ou réflexion), en lien avec le texte de Mariette Navarro.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-redaction/annees/annee-2026/asie/sujet-et-correction/brevet-francais-redaction-asie-2026-sujet.pdf",
        corrige: "https://groupe-reussite.fr/ressources/wp-content/uploads/2026/06/corrige-brevet-francais-asie-2026.pdf",
        correction: `<ul><li><strong>Réflexion</strong> : les obstacles renforcent-ils la détermination ? Au moins 30 lignes, exemples variés.</li><li><strong>Imagination</strong> : la commandante raconte sa première traversée dans une école et défend son métier.</li></ul>`,
        credits: "Sujet officiel du DNB · proposition de corrigé : Groupe Réussite. Résumé reformulé."
      },
      {
        id: "amnord-2026-comprehension",
        images: 5,
        titre: "Paul Fournel, « Pantoum patate » — compréhension et grammaire",
        niveau: 2,
        source: "Brevet Amérique du Nord, 2026 — Français",
        enonce: `<p>Un poème à forme fixe (pantoum) qui célèbre la pomme de terre, et une photographie de nature morte. Questions sur la forme poétique, l'éloge ; grammaire et réécriture.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-grammaire/annees/annee-2026/amerique-du-nord/sujet-et-correction/brevet-francais-grammaire-amerique-du-nord-2026-sujet.pdf",
        corrige: "https://groupe-reussite.fr/ressources/wp-content/uploads/2026/06/corrige-brevet-francais-amerique-du-nord-2026.pdf",
        correction: `<ul><li>Genre : <strong>poésie</strong> — six quatrains, rimes croisées, répétitions.</li><li>Pantoum : les vers 2 et 4 d'une strophe deviennent les vers 1 et 3 de la suivante.</li><li>Le « je » s'adresse à la pomme de terre, <strong>personnifiée</strong> : apostrophe « Je te salue pomme de terre », tutoiement, ton affectueux.</li></ul>`,
        credits: "Sujet officiel du DNB · proposition de corrigé : Groupe Réussite. Résumé reformulé."
      },
      {
        id: "amnord-2026-redaction",
        images: 1,
        titre: "Rédaction : faire l'éloge d'un aliment",
        niveau: 3,
        source: "Brevet Amérique du Nord, 2026 — Français, rédaction",
        enonce: `<p>Deux sujets au choix (imagination ou réflexion), en lien avec le texte de Paul Fournel.</p>`,
        sujet: "https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/francais-redaction/annees/annee-2026/amerique-du-nord/sujet-et-correction/brevet-francais-redaction-amerique-du-nord-2026-sujet.pdf",
        corrige: "https://groupe-reussite.fr/ressources/wp-content/uploads/2026/06/corrige-brevet-francais-amerique-du-nord-2026.pdf",
        correction: `<ul><li><strong>Réflexion</strong> : la poésie, la littérature et l'art doivent-ils embellir le réel ? Au moins 30 lignes.</li><li><strong>Imagination</strong> : s'adresser à un aliment pour révéler ses qualités, dans une langue poétique (images, sonorités).</li></ul>`,
        credits: "Sujet officiel du DNB · proposition de corrigé : Groupe Réussite. Résumé reformulé."
      },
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
