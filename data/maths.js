/*
 * Chapitres de Mathématiques.
 * Format d'un chapitre : { id, titre, description (optionnel), exercices: [...] }
 * Format d'un exercice :
 *   { id, titre, niveau (1 à 3),
 *     source      : "Brevet … — Exercice n",
 *     enonce      : ce que travaille l'exercice (HTML, résumé — pas une copie du sujet),
 *     sujet       : lien vers le sujet officiel (PDF),
 *     corrige     : lien vers le corrigé complet correspondant (PDF),
 *     correction  : résumé de la méthode et des résultats (HTML, reformulé),
 *     credits     : mention de la source }
 * ⚠️ Les "id" servent à mémoriser la progression : ne pas les changer une fois publiés.
 *
 * Source : annales du brevet publiées par l'APMEP (https://www.apmep.fr/Annales-du-Brevet-des-colleges).
 */
(() => {
const A = "https://www.apmep.fr/IMG/pdf/";
const CREDITS = "Sujet officiel du DNB · énoncé et corrigé complet : APMEP. Résumé de correction reformulé.";
const ex = (o) => ({ credits: CREDITS, ...o });

window.CHAPITRES = [
  {
    id: "pythagore-racines",
    titre: "Égalité de Pythagore et racines carrées",
    description: "Calculer une longueur dans un triangle rectangle · Démontrer qu'un triangle est rectangle ou non",
    exercices: [
      ex({
        id: "metro-2023-06-ex2",
        images: 2,
        titre: "Rectangle et triangle rectangle",
        niveau: 2,
        source: "Brevet Métropole, juin 2023 — Exercice 2",
        enonce: `<p>Aire d'un rectangle, longueur AE dans un triangle rectangle (Pythagore), aire d'un triangle, puis droites parallèles et Thalès pour calculer AH.</p>`,
        sujet: A + "Brevet_Metropole_26_juin_2023_FK.pdf#page=1",
        corrige: A + "Corrige_Brevevet_Metropole_26_06_2023_DV.pdf",
        correction: `<ol>
          <li>Aire(BCDE) = 4,2 × 7 = <strong>29,4 cm²</strong>.</li>
          <li>a. Pythagore dans ABE rectangle en A : AE² = 7² − 4,2² = 31,36 → <strong>AE = 5,6 cm</strong>.<br>
              b. Aire(ABE) = 4,2 × 5,6 ÷ 2 = <strong>11,76 cm²</strong>.</li>
          <li>a. (AH) et (ED) sont toutes deux perpendiculaires à (CD) → elles sont parallèles.<br>
              b. Thalès (FA = 7 + 5,6 = 12,6) : 7/12,6 = 4,2/AH → <strong>AH = 7,56 cm</strong>.</li>
        </ol>`
      }),
      ex({
        id: "metro-2024-07-ex3",
        images: 2,
        titre: "Triangle inscrit dans un cercle",
        niveau: 2,
        source: "Brevet Métropole, juillet 2024 — Exercice 3",
        enonce: `<p>Diamètre d'un cercle, réciproque de Pythagore pour prouver qu'un triangle est rectangle, Thalès, aire d'un triangle et d'un disque, pourcentage.</p>`,
        sujet: A + "Brevet_Metropole_1_07_2024_DV.pdf#page=2",
        corrige: A + "Corrige_brevet_Metropole_1_07_2024_DV.pdf",
        correction: `<ol>
          <li>AB = 2 × 4,5 = <strong>9 cm</strong>.</li>
          <li>AD² + DB² = 7,2² + 5,4² = 81 = 9² = AB² → d'après la <strong>réciproque de Pythagore</strong>, ABD est rectangle en D.</li>
          <li>Thalès : AE/AB = AF/AD → 2,7/9 = AF/7,2 → <strong>AF = 2,16 cm</strong>.</li>
          <li>a. Aire(ABD) = 5,4 × 7,2 ÷ 2 = 19,44 cm². b. Aire du disque = π × 4,5² ≈ <strong>63,62 cm²</strong>.</li>
          <li>19,44 ÷ 63,62 × 100 ≈ <strong>30,6 %</strong>.</li>
        </ol>`
      }),
      ex({
        id: "amnord-2023-05-ex2",
        images: 1,
        titre: "Réciproque de Pythagore et triangles semblables",
        niveau: 2,
        source: "Brevet Amérique du Nord, mai 2023 — Exercice 2",
        enonce: `<p>Montrer qu'un triangle est rectangle, utiliser Thalès, calculer un angle avec le cosinus, justifier que deux triangles sont semblables, aires et proportion.</p>`,
        sujet: A + "Brevet_Ameri_Nord_mai_2023_DV.pdf#page=2",
        corrige: A + "Corrige_Amerique_Nord_Mai_2023_v3_adreluefk.pdf",
        correction: `<ol>
          <li>AN² = 169 et LN² + AL² = 25 + 144 = 169 → LNA est <strong>rectangle en L</strong> (réciproque de Pythagore).</li>
          <li>(AL) et (HO) perpendiculaires à (LN) donc parallèles ; Thalès : 3/5 = OH/12 → <strong>OH = 7,2 cm</strong>.</li>
          <li>cos(LNA) = 5/13 → <strong>LNA ≈ 67°</strong>.</li>
          <li>Ils ont un angle commun et un angle droit → deux paires d'angles égaux → <strong>semblables</strong>.</li>
          <li>Aire(LNA) = 30 cm², Aire(ONH) = 10,8 cm² → Aire(LOHA) = <strong>19,2 cm²</strong>, soit <strong>64 %</strong> de LNA.</li>
        </ol>`
      }),
      ex({
        id: "polynesie-2025-06-ex2",
        images: 1,
        titre: "Le jardin botanique",
        niveau: 2,
        source: "Brevet Polynésie, juin 2025 — Exercice 2",
        enonce: `<p>Calculer une longueur avec Pythagore, utiliser le sinus pour trouver un angle, Thalès pour une autre longueur, puis un problème de vitesse.</p>`,
        sujet: A + "Brevet_Polynesie_26_06_2025_DV_2.pdf#page=2",
        corrige: A + "Corrige__Brevet_Polyne_sie_26_06_2025_FK-v2.pdf",
        correction: `<ol>
          <li>DB = 250 + 750 = <strong>1 000 m</strong>.</li>
          <li>Pythagore dans ABD rectangle en A : AD² = 1 000² − 500² = 750 000 → <strong>AD ≈ 866 m</strong>.</li>
          <li>sin(EAB) = 250/500 = 1/2 → <strong>EAB = 30°</strong>.</li>
          <li>a. (AB) et (CD) perpendiculaires à (AD) → parallèles. b. Thalès : 250/750 = 500/DC → <strong>DC = 1 500 m</strong>.</li>
          <li>Comparer le périmètre parcouru à 1,1 m/s avec 3 600 s (voir le corrigé complet).</li>
        </ol>`
      }),
      ex({
        id: "caledonie-2025-12-ex2",
        images: 1,
        titre: "Le cerf-volant",
        niveau: 3,
        source: "Brevet Nouvelle-Calédonie, décembre 2025 — Exercice 2",
        enonce: `<p>Calculer une longueur dans un cerf-volant (Pythagore), l'altitude du cerf-volant (Pythagore), puis une conversion de vitesse (nœuds → km/h).</p>`,
        sujet: A + "Brevet_Nlle_Caledonie_11_12_2025_DV_2.pdf#page=2",
        corrige: A + "Corrige_Brevet_Nlle_Caledo_dec_2025_DV-v2.pdf",
        correction: `<ol>
          <li>Le triangle BCD est équilatéral de côté 40 cm ; Pythagore dans BDE : BE² = 40² − 20² = 1 200 → <strong>BE ≈ 34,6 cm</strong>.</li>
          <li>Pythagore dans SHT rectangle en T : TH² = 20,5² − 7,6² = 362,49 → <strong>TH ≈ 19 m</strong>.</li>
          <li>15 nœuds = 15 × 0,514 = 7,71 m/s ≈ <strong>27,8 km/h</strong> &gt; 20 km/h → il ne peut pas le faire voler sans risque.</li>
        </ol>`
      }),
      ex({
        id: "amsud-2025-11-ex4",
        images: 1,
        titre: "Parallèles, Thalès et Pythagore",
        niveau: 2,
        source: "Brevet Amérique du Sud, novembre 2025 — Exercice 4",
        enonce: `<p>Prouver que deux droites sont parallèles, calculer une longueur avec Thalès, une autre avec Pythagore, puis comparer deux aires.</p>`,
        sujet: A + "Brevet_Ameri_du_Sud_27_11_2025_MCB4.pdf#page=4",
        corrige: A + "Corrige_Ameri_Sud_27_11_2025_MCB-v3.pdf",
        correction: `<ol>
          <li>(AD) et (BC) sont perpendiculaires à (AB) → <strong>parallèles</strong>.</li>
          <li>Thalès : AD/9 = 9,6/5,4 → <strong>AD = 16 cm</strong>.</li>
          <li>Pythagore dans BEC rectangle en E : BE² = 81 − 29,16 = 51,84 → <strong>BE = 7,2 cm</strong>.</li>
          <li>AB = 12 cm (Pythagore dans ABC), Aire(ABD) = 96 cm² ; le rapport trouvé vaut 0,36 ≠ 1/3 → <strong>c'est faux</strong>.</li>
        </ol>`
      }),
      ex({
        id: "asie-2024-06-ex3",
        images: 2,
        titre: "Trois pièces pour former un disque",
        niveau: 3,
        source: "Brevet Asie, juin 2024 — Exercice 3",
        enonce: `<p>Calculer une longueur avec Pythagore (racine carrée), une aire, puis un angle avec le cosinus pour savoir si trois pièces forment un disque.</p>`,
        sujet: A + "Brevet_Asie_18_06_2024_DV.pdf#page=2",
        corrige: A + "Corrige__Asie_18_06_2024_FK.pdf",
        correction: `<ol>
          <li>Pythagore dans BCG rectangle en C : BC² = 20² − 10² = 300 → <strong>BC = √300 ≈ 17,3 cm</strong>.</li>
          <li>AB = 2 × BC ; Aire(BAG) = AB × CG ÷ 2 = 100√3 ≈ <strong>173 cm²</strong>.</li>
          <li>a. cos(CGB) = 10/20 = 0,5 → <strong>CGB = 60°</strong>. b. AGB = 2 × 60 = <strong>120°</strong>.</li>
          <li>3 × 120° = 360° → les trois pièces peuvent former un disque complet.</li>
        </ol>`
      }),
      ex({
        id: "polynesie-2022-09-ex2",
        images: 1,
        titre: "Le poteau, le câble et les deux araignées",
        niveau: 2,
        source: "Brevet Polynésie, septembre 2022 — Exercice 2",
        enonce: `<p>Longueur d'un câble avec Pythagore, angle avec le cosinus, vitesse et durée, puis Thalès pour comparer deux trajets.</p>`,
        sujet: A + "Brevet_Polynesie_sept_2022_DV-2.pdf#page=2",
        corrige: A + "Corrige_brevet_Polynesie_sept_2022_DV-2.pdf",
        correction: `<ol><li>Pythagore dans ABC rectangle en B : AC² = 3,9² + 5,2² = 42,25 → <strong>AC = 6,5 m</strong>.</li><li>cos(ACB) = 5,2/6,5 = 0,8 → <strong>ACB ≈ 37°</strong>.</li><li>t = 6,5 ÷ 0,2 = <strong>32,5 s</strong>.</li><li>Thalès ((FH) // (CB)) : FH = <strong>3,2 m</strong> et AH = <strong>2,4 m</strong>.</li><li>2<sup>e</sup> araignée : 4,9 m ÷ 0,2 = 24,5 s + 3,2 ÷ 0,8 = 4 s → <strong>28,5 s</strong> : c'est elle qui arrive la première.</li></ol>`
      }),
      ex({
        id: "caledonie-2022-12-ex4",
        images: 1,
        titre: "Construction et réciproque de Pythagore",
        niveau: 1,
        source: "Brevet Nouvelle-Calédonie, décembre 2022 — Exercice 4",
        enonce: `<p>Construire un triangle, prouver qu'il est rectangle, calculer un angle, puis utiliser Thalès pour une longueur.</p>`,
        sujet: A + "Brevet_Caledonie_13_12_2022_DV-2.pdf#page=2",
        corrige: A + "Corrige_Brevet_Caledonie_13_12_2022_DV-2.pdf",
        correction: `<ol><li>Construction (voir le corrigé).</li><li>MB² = 56,25 et MW² + WB² = 36 + 20,25 = 56,25 → MWB <strong>rectangle en W</strong> (réciproque de Pythagore).</li><li>cos(BMW) = 6/7,5 = 0,8 → <strong>BMW ≈ 37°</strong>.</li><li>Thalès : WE/6 = 3/4,5 → <strong>WE = 4 cm</strong>.</li><li>WT = 10 − 6 = 4 → <strong>TE = 8 cm</strong>.</li></ol>`
      }),
      ex({
        id: "caledonie-2021-12-ex3",
        images: 2,
        titre: "Les vitres et l'adhésif anti-cyclone",
        niveau: 1,
        source: "Brevet Nouvelle-Calédonie, décembre 2021 — Exercice 3",
        enonce: `<p>Calculer la diagonale d'un rectangle avec Pythagore, puis un problème de quantité d'adhésif.</p>`,
        sujet: A + "Brevet_Caledonie_7_12_2021_DV.pdf#page=1",
        corrige: A + "Corrige_brevet_Caledonie_dec_2021_DV.pdf",
        correction: `<ol><li>Pythagore : BI² = 210² + 155² = 68 125 → <strong>BI ≈ 261 cm</strong>.</li><li>Deux diagonales par vitre : 2 × 261 = 522 cm = <strong>5,22 m</strong>.</li><li>15 vitres : 15 × 5,22 = 78,3 m &gt; 7 × 10 = 70 m → <strong>pas assez</strong> d'adhésif (il manque un rouleau).</li></ol>`
      })
    ]
  },
  {
    id: "fonctions",
    titre: "Fonctions",
    description: "Notion de fonction et notations · Fonctions linéaires et affines",
    exercices: [
      ex({
        id: "metro-2024-09-ex4",
        images: 2,
        titre: "Images et antécédents avec un tableur",
        niveau: 2,
        source: "Brevet Métropole, septembre 2024 — Exercice 4",
        enonce: `<p>Calculer une image, choisir une formule de tableur, lire un antécédent, factoriser pour trouver un autre antécédent de 0.</p>`,
        sujet: A + "Brevet_19_09_2024_Metro_Ant__DV_3.pdf#page=3",
        corrige: A + "Corrige_Brevet_19_09_2024_Metro_Ant__FH.pdf",
        correction: `<ol>
          <li>f(6) = 36 + 60 + 16 = <strong>112</strong>.</li>
          <li>a. Formule : <code>=B1*B1+10*B1+16</code>. b. Dans le tableau, f(−2) = 0 → <strong>−2</strong> est un antécédent de 0.</li>
          <li>a. On développe (x + 2)(x + 8) = x² + 10x + 16 = f(x). b. Produit nul : x = −2 ou x = −8 → <strong>−8</strong> est un autre antécédent.</li>
        </ol>`
      }),
      ex({
        id: "polynesie-2024-06-ex5",
        images: 2,
        titre: "Résoudre f(x) = g(x) de trois façons",
        niveau: 3,
        source: "Brevet Polynésie, juin 2024 — Exercice 5",
        enonce: `<p>Calculer une image, un antécédent, puis résoudre f(x) = g(x) avec un tableur, un programme et par le calcul (équation produit nul).</p>`,
        sujet: A + "Brevet_Polynesie_27_06_2024_DV-2.pdf#page=5",
        corrige: A + "Corrige_Brevet_Polynesie_27_06_2024_DV.pdf",
        correction: `<ol>
          <li>Partie A : f(−4) = (−2)² + 4 = <strong>8</strong> ; g(x) = 3 ⇔ 7x + 4 = 3 → <strong>x = −1/7</strong>.</li>
          <li>Partie B : formule <code>=7*B1+4</code> ; le tableau donne la solution <strong>0</strong>.</li>
          <li>Par le calcul : x² + 4x + 4 − x = 7x + 4 ⇔ x² − 4x = 0 ⇔ x(x − 4) = 0 → <strong>x = 0 ou x = 4</strong>.</li>
          <li>Le tableur ne testait que les entiers de −3 à 3 : il a raté la solution 4.</li>
        </ol>`
      }),
      ex({
        id: "metro-2025-06-ex5",
        images: 2,
        titre: "Acheter ou louer une voiture ?",
        niveau: 2,
        source: "Brevet Métropole, juin 2025 — Exercice 5",
        enonce: `<p>Comparer deux offres : calculs de coût, formule de tableur, modélisation par une fonction affine et une fonction linéaire, lecture graphique.</p>`,
        sujet: A + "Brevet_Me_tropole_26_06_2025_FK.pdf#page=5",
        corrige: A + "Corrige_Brevet_Metropole_26_06_2025_DV.pdf",
        correction: `<ol>
          <li>Achat sur 1 an : 22 400 + 12 × 75 = <strong>23 300 €</strong>.</li>
          <li>Sur 36 mois : achat 25 100 €, location 36 × 425 = 15 300 € → économie de <strong>9 800 €</strong>.</li>
          <li>Formule : <code>=425*B1</code>.</li>
          <li>Location : g(x) = 425x (linéaire) ; achat : f(x) = 22 400 + 75x (affine).</li>
          <li>Les droites se coupent vers x = 64 → à partir de <strong>65 mois</strong>, l'achat est plus avantageux.</li>
        </ol>`
      }),
      ex({
        id: "amnord-2024-05-ex3",
        images: 2,
        titre: "Les tarifs du cinéma",
        niveau: 1,
        source: "Brevet Amérique du Nord, mai 2024 — Exercice 3",
        enonce: `<p>Trois tarifs à associer à trois fonctions (constante, affine, linéaire) et à leurs droites, puis lectures graphiques.</p>`,
        sujet: A + "Brevet_Ameri_Nord_mai_2024_FK.pdf#page=2",
        corrige: A + "Corrige_Brevet_Am_du_No_29_05_2024_DV.pdf",
        correction: `<ol>
          <li>3 × 11 = <strong>33 €</strong>.</li>
          <li>50 + 8 × 5 = <strong>90 €</strong>.</li>
          <li>f (50 + 5x) → Essentiel ; g (240) → Liberté ; h (11x) → Classique.</li>
          <li>Le tarif proportionnel est le <strong>Classique</strong> (fonction linéaire).</li>
          <li>Lectures : 20 places max avec 150 € (Essentiel) ; Liberté moins cher à partir de 39 places ; avec 200 €, l'Essentiel donne le plus de places.</li>
        </ol>`
      }),
      ex({
        id: "metro-2023-09-ex3",
        images: 1,
        titre: "Deux tarifs de piscine",
        niveau: 1,
        source: "Brevet Métropole, septembre 2023 — Exercice 3",
        enonce: `<p>Exprimer deux tarifs par des fonctions f (linéaire) et g (affine), résoudre une équation pour trouver quand ils sont égaux, puis statistiques.</p>`,
        sujet: A + "Brevet_Metropole_18_sept_2023_DV.pdf#page=4",
        corrige: A + "Corrige_Brevet_Metropole_18_sept_2023_JCS.pdf",
        correction: `<ol>
          <li>10 entrées : tarif A = <strong>59 €</strong> ; tarif B = 44 + 30 = <strong>74 €</strong>.</li>
          <li><strong>f(x) = 5,9x</strong> et <strong>g(x) = 4,4x + 30</strong>.</li>
          <li>5,9x = 4,4x + 30 ⇔ 1,5x = 30 ⇔ <strong>x = 20</strong> entrées.</li>
          <li>Partie statistique : voir le corrigé complet.</li>
        </ol>`
      }),
      ex({
        id: "etrangers-2023-06-ex5",
        images: 2,
        titre: "Location de bateaux électriques",
        niveau: 2,
        source: "Brevet Centres étrangers, juin 2023 — Exercice 5",
        enonce: `<p>Lire un graphique, reconnaître une situation de proportionnalité (fonction linéaire), tracer une fonction affine et comparer deux tarifs.</p>`,
        sujet: A + "Brevet_Etranger_gr_I_14_juin_2023_DV.pdf#page=5",
        corrige: A + "Corrige_Brevet_Etranger_14_06_2023_DV.pdf",
        correction: `<ol>
          <li>Société A : 2 h → <strong>60 €</strong> ; avec 100 € → <strong>3 h</strong> (4 h coûtent 120 €).</li>
          <li>La courbe est une droite qui passe par l'origine → prix proportionnel : f(x) = 30x, donc 10 h → <strong>300 €</strong>.</li>
          <li>Société B : 60 + 2 × 15 = <strong>90 €</strong> pour 2 h ; fonction affine x ↦ 15x + 60.</li>
          <li>Comparaison graphique des deux tarifs : voir le corrigé complet.</li>
        </ol>`
      }),
      ex({
        id: "polynesie-2022-09-ex4",
        images: 1,
        titre: "Image, antécédent et programme de calcul",
        niveau: 1,
        source: "Brevet Polynésie, septembre 2022 — Exercice 4",
        enonce: `<p>Lire images et antécédents dans un tableau, traduire un programme de calcul en fonction, calculer des images, associer des courbes aux fonctions.</p>`,
        sujet: A + "Brevet_Polynesie_sept_2022_DV-2.pdf#page=5",
        corrige: A + "Corrige_brevet_Polynesie_sept_2022_DV-2.pdf",
        correction: `<ol><li>f(3) = <strong>−5</strong> ; −2 a pour image 5 ; un antécédent de 1 est <strong>0</strong>.</li><li>Avec 1 → 4 ; avec −2 → 1 ; <strong>g(x) = (x + 1)²</strong>.</li><li>h(3) = 2 × 9 − 3 = <strong>15</strong> ; h(−4) = 2 × 16 − 3 = 29.</li><li>Association courbes/fonctions : voir le corrigé complet.</li></ol>`
      }),
      ex({
        id: "polynesie-2022-06-ex2",
        images: 2,
        titre: "Deux tarifs de salle de sport",
        niveau: 1,
        source: "Brevet Polynésie, juin 2022 — Exercice 2",
        enonce: `<p>Reconnaître une situation de proportionnalité sur un graphique, lire image et antécédent, comparer deux tarifs, trouver l'expression d'une fonction linéaire.</p>`,
        sujet: A + "brevet_polynesie_23_juin_2022_dv.pdf#page=1",
        corrige: A + "Corrige_Brevet_Polynesie_juin_2022_Patazzi-2.pdf",
        correction: `<ol><li>(d1) passe par l'origine → prix <strong>proportionnel</strong>.</li><li>f(5) = <strong>25</strong> ; l'antécédent de 10 par g est <strong>1</strong>.</li><li>Moins de 3 h → tarif liberté ; 3 h → égalité ; plus de 3 h → tarif abonné.</li><li>f(x) = 5x, donc 15 h coûtent <strong>75 €</strong>.</li></ol>`
      }),
      ex({
        id: "etrangers-2021-06-ex5",
        images: 2,
        titre: "Trois formules de forfait de ski",
        niveau: 2,
        source: "Brevet Centres étrangers, juin 2021 — Exercice 5",
        enonce: `<p>Exprimer trois formules par des fonctions (linéaire, affine, constante), résoudre une équation, lire un graphique pour un budget donné.</p>`,
        sujet: A + "brevet_centres_etrangers_g1_2021_fk.pdf#page=3",
        corrige: A + "corrige_etranger_juin_2021_dv.pdf",
        correction: `<ol><li>f(x) = 90 + 18,5x (B) ; g(x) = 448,5 (C) ; h(x) = 36,5x (A) — seule <strong>h</strong> est proportionnelle.</li><li>36,5x = 90 + 18,5x ⇔ 18x = 90 ⇔ <strong>x = 5</strong> jours (182,50 € dans les deux cas).</li><li>(d1) → g, (d2) → h, (d3) → f.</li><li>Budget 320 € : formule A → 8 jours ; formule B → <strong>12 jours</strong>.</li></ol>`
      }),
      ex({
        id: "polynesie-2021-06-ex5",
        images: 2,
        titre: "Les tours Eiffel miniatures",
        niveau: 2,
        source: "Brevet Polynésie, juin 2021 — Exercice 5",
        enonce: `<p>Lire deux graphiques de prix, reconnaître une fonction linéaire, trouver son expression, comparer des fournisseurs et résoudre une équation.</p>`,
        sujet: A + "brevet_polynesie_25_06_2021_dv.pdf#page=3",
        corrige: A + "Corrige_brevet_Polynesie_juin_2021_DV-2.pdf",
        correction: `<ol><li>200 tours chez A coûtent <strong>500 €</strong> ; 1 300 € chez B → <strong>600 tours</strong>.</li><li>A : droite passant par l'origine → proportionnel ; B : non.</li><li>f(x) = <strong>2,5x</strong> ; f(1 000) = 2 500 €.</li><li>Fournisseur C et équation 2,5x = 150 + 2x : voir le corrigé complet.</li></ol>`
      })
    ]
  },
  {
    id: "puissances",
    titre: "Puissances",
    description: "Exposants positifs et négatifs · Formules sur les puissances · Écriture scientifique",
    exercices: [
      ex({
        id: "metro-2025-09-ex2-q3",
        images: 2,
        titre: "Lire une écriture scientifique (QCM)",
        niveau: 1,
        source: "Brevet Métropole, septembre 2025 — Exercice 2, question 3",
        enonce: `<p>Retrouver le nombre décimal dont l'écriture scientifique est 8,6 × 10<sup>−4</sup>.</p>`,
        sujet: A + "Brevet_Metropole_sept_2025_DV.pdf#page=1",
        corrige: A + "Corrige_Brevet_Metro_sept_2025_DV-v3-2.pdf",
        correction: `<p>10<sup>−4</sup> = 0,0001 : on décale la virgule de 4 rangs vers la gauche → <strong>0,000 86</strong>.</p>`
      }),
      ex({
        id: "etrangers-2024-06-ex1-q1",
        images: 1,
        titre: "Écriture scientifique avec exposant négatif (QCM)",
        niveau: 1,
        source: "Brevet Centres étrangers, juin 2024 — Exercice 1, question 1",
        enonce: `<p>Donner l'écriture scientifique de 0,193 × 10<sup>−100</sup>.</p>`,
        sujet: A + "Brevet_Centres_Etrangers_juin_2024_FK.pdf#page=1",
        corrige: A + "Corrige__Brevet_Centres_Etrangers_juin_2024_FK.pdf",
        correction: `<p>0,193 = 1,93 × 10<sup>−1</sup>, donc 0,193 × 10<sup>−100</sup> = 1,93 × 10<sup>−1 + (−100)</sup> = <strong>1,93 × 10<sup>−101</sup></strong>.</p>`
      }),
      ex({
        id: "etrangers-2023-06-ex1-q2",
        images: 2,
        titre: "Écriture scientifique d'un grand nombre (QCM)",
        niveau: 1,
        source: "Brevet Centres étrangers, juin 2023 — Exercice 1, partie A, question 2",
        enonce: `<p>Donner l'écriture scientifique de 302,4 × 10<sup>18</sup>.</p>`,
        sujet: A + "Brevet_Etranger_gr_I_14_juin_2023_DV.pdf#page=1",
        corrige: A + "Corrige_Brevet_Etranger_14_06_2023_DV.pdf",
        correction: `<p>302,4 = 3,024 × 10<sup>2</sup>, donc 302,4 × 10<sup>18</sup> = 3,024 × 10<sup>2 + 18</sup> = <strong>3,024 × 10<sup>20</sup></strong>.</p>`
      }),
      ex({
        id: "caledonie-2020-12-ex1-q2",
        images: 1,
        titre: "Écriture scientifique (QCM)",
        niveau: 1,
        source: "Brevet Nouvelle-Calédonie, décembre 2020 — Exercice 1, question 2",
        enonce: `<p>Donner l'écriture scientifique de 245 × 10<sup>−5</sup>.</p>`,
        sujet: A + "Brevet_Caledonie_dec_2020_DV-2.pdf#page=1",
        corrige: A + "Corrige_Caledonie_dec_2020_DV-2.pdf",
        correction: `<p>245 = 2,45 × 10<sup>2</sup>, donc 245 × 10<sup>−5</sup> = 2,45 × 10<sup>2 − 5</sup> = <strong>2,45 × 10<sup>−3</sup></strong>.</p>`
      }),
      ex({
        id: "etrangers-2020-09-ex1-q3",
        images: 1,
        titre: "Comparer deux longueurs écrites avec des puissances de 10",
        niveau: 2,
        source: "Brevet Centres étrangers, septembre 2020 — Exercice 1, question 3",
        enonce: `<p>Comparer 11 × 10<sup>−8</sup> m et 0,9 × 10<sup>−5</sup> m.</p>`,
        sujet: A + "Brevet_etranger_sept_2020_DV.pdf#page=1",
        corrige: A + "Corrige_brevet_etrangers_sept_2020_DV.pdf",
        correction: `<p>On écrit les deux nombres avec la même puissance de 10 : 0,9 × 10<sup>−5</sup> = 0,9 × 10<sup>3</sup> × 10<sup>−8</sup> = 900 × 10<sup>−8</sup>.<br>Comme 11 &lt; 900, <strong>11 × 10<sup>−8</sup> m est la plus petite</strong>.</p>`
      })
    ]
  },
  {
    id: "thales-homotheties",
    titre: "Théorème de Thalès et homothéties",
    description: "Agrandir/réduire par homothétie · Triangles semblables · Calculer une longueur · Droites parallèles ou non",
    exercices: [
      ex({
        id: "asie-2025-06-ex2",
        images: 1,
        titre: "Thalès et triangles semblables",
        niveau: 2,
        source: "Brevet Asie, juin 2025 — Exercice 2",
        enonce: `<p>Pythagore pour une longueur, aire d'un triangle, Thalès pour GF, puis rapport d'aires et triangles semblables.</p>`,
        sujet: A + "Brevet_Asie_9_06_2025_JCS_FH2.pdf#page=2",
        corrige: A + "Corrige_Brevet_Asie_9_06_2025_LGFK-v2.pdf",
        correction: `<ol>
          <li>Pythagore dans CDE : DE² = 29,1² − 21,6² = 380,25 → <strong>DE = 19,5 cm</strong>.</li>
          <li>Aire(CDE) = 21,6 × 19,5 ÷ 2 = <strong>210,6 cm²</strong>.</li>
          <li>Thalès : GF/19,5 = 17,2/21,6 → <strong>GF ≈ 15,5 cm</strong>.</li>
          <li>a. 210,6 ÷ 9 = 23,4 cm² : l'aire de ABC est bien 1/9 de celle de CDE.<br>
              b. Rapport des aires 1/9 → rapport des longueurs 1/3 → <strong>AB = 19,5 ÷ 3 = 6,5 cm</strong>.</li>
        </ol>`
      }),
      ex({
        id: "metro-2025-09-ex3",
        images: 1,
        titre: "Thalès puis réciproque de Pythagore",
        niveau: 2,
        source: "Brevet Métropole, septembre 2025 — Exercice 3",
        enonce: `<p>Calculer une longueur par soustraction, puis avec Thalès ; montrer qu'un triangle est rectangle ; calculer un angle (tangente) ; triangles semblables.</p>`,
        sujet: A + "Brevet_Metropole_sept_2025_DV.pdf#page=2",
        corrige: A + "Corrige_Brevet_Metro_sept_2025_DV-v3-2.pdf",
        correction: `<ol>
          <li>a. CE = 7,5 − 3 = <strong>4,5 cm</strong>. b. Thalès : 4,5/7,5 = EF/6 → <strong>EF = 3,6 cm</strong>.</li>
          <li>2,7² + 3,6² = 7,29 + 12,96 = 20,25 = 4,5² → CEF <strong>rectangle en F</strong>.</li>
          <li>a. tan(BCA) = 10/7,5 → <strong>BCA ≈ 53°</strong>.<br>
              b. Angle droit + angle C commun → les triangles ABC et CEF sont <strong>semblables</strong>.</li>
        </ol>`
      }),
      ex({
        id: "etrangers-2024-06-ex4",
        images: 1,
        titre: "Thalès et rapport d'homothétie",
        niveau: 2,
        source: "Brevet Centres étrangers, juin 2024 — Exercice 4",
        enonce: `<p>Réciproque de Pythagore, calcul d'un angle (cosinus), Thalès pour une longueur, puis rapport d'une homothétie.</p>`,
        sujet: A + "Brevet_Centres_Etrangers_juin_2024_FK.pdf#page=4",
        corrige: A + "Corrige__Brevet_Centres_Etrangers_juin_2024_FK.pdf",
        correction: `<ol>
          <li>AE² + EB² = 19,36 + 10,89 = 30,25 = AB² → ABE <strong>rectangle en E</strong>.</li>
          <li>cos(ABE) = 3,3/5,5 = 0,6 → <strong>ABE ≈ 53°</strong>.</li>
          <li>Thalès : 3,3/9,9 = 5,5/FD → <strong>FD = 16,5 cm</strong>.</li>
          <li>Rapport de l'homothétie : ED/EB = 9,9/3,3 = <strong>3</strong>.</li>
        </ol>`
      }),
      ex({
        id: "metro-2024-09-ex2",
        images: 1,
        titre: "Moisson d'un champ triangulaire",
        niveau: 2,
        source: "Brevet Métropole, septembre 2024 — Exercice 2",
        enonce: `<p>Thalès dans un champ triangulaire, aire d'un triangle rectangle, proportionnalité, puis périmètre avec Pythagore.</p>`,
        sujet: A + "Brevet_19_09_2024_Metro_Ant__DV_3.pdf#page=2",
        corrige: A + "Corrige_Brevet_19_09_2024_Metro_Ant__FH.pdf",
        correction: `<ol>
          <li>a. BG = 5 × 12 = <strong>60 m</strong>. b. CG = 150 − 60 = <strong>90 m</strong>.</li>
          <li>(AB) // (FG) : Thalès → GF/200 = 90/150 → <strong>GF = 120 m</strong>.</li>
          <li>a. Aire(CGF) = 120 × 90 ÷ 2 = <strong>5 400 m²</strong>. b. 9 600 m² ↔ 80 min, donc 5 400 m² ↔ <strong>45 min</strong>.</li>
          <li>AC² = 200² + 150² = 62 500 → AC = 250 m ; clôture = 200 + 150 + 250 = <strong>600 m</strong>.</li>
        </ol>`
      }),
      ex({
        id: "caledonie-2025-12-ex5",
        images: 1,
        titre: "Angles correspondants, Thalès et aires",
        niveau: 2,
        source: "Brevet Nouvelle-Calédonie, décembre 2025 — Exercice 5",
        enonce: `<p>Prouver que deux droites sont parallèles avec des angles, calculer une longueur avec Thalès, puis déduire une aire grâce au coefficient d'agrandissement.</p>`,
        sujet: A + "Brevet_Nlle_Caledonie_11_12_2025_DV_2.pdf#page=4",
        corrige: A + "Corrige_Brevet_Nlle_Caledo_dec_2025_DV-v2.pdf",
        correction: `<ol>
          <li>Les angles AEB et EDC sont correspondants et égaux (110°) → (BE) // (CD).</li>
          <li>Thalès : 6/15 = 4/DC → <strong>DC = 10 cm</strong>.</li>
          <li>Coefficient d'agrandissement k = 2,5 ; les aires sont multipliées par k² = 6,25 → 11,3 × 6,25 ≈ <strong>70,6 cm²</strong>.</li>
        </ol>`
      }),
      ex({
        id: "metro-2023-09-ex5",
        images: 2,
        titre: "Pythagore, trigonométrie et Thalès",
        niveau: 3,
        source: "Brevet Métropole, septembre 2023 — Exercice 5",
        enonce: `<p>Exercice complet : longueur avec Pythagore, angle avec le sinus, longueur avec le cosinus, puis Thalès pour vérifier une affirmation et calcul d'aire.</p>`,
        sujet: A + "Brevet_Metropole_18_sept_2023_DV.pdf#page=5",
        corrige: A + "Corrige_Brevet_Metropole_18_sept_2023_JCS.pdf",
        correction: `<ol>
          <li>AB = 2,7 + 2,5 = <strong>5,2 cm</strong>.</li>
          <li>Pythagore dans AHB : AH² = 5,2² − 2² = 23,04 → <strong>AH = 4,8 cm</strong>.</li>
          <li>sin(ACH) = 4,8/8,5 → <strong>ACH ≈ 34°</strong>.</li>
          <li>HC = 8,5 × cos(34°) ≈ <strong>7 cm</strong>.</li>
          <li>Thalès : 2,7/5,2 = AN/8,5 → AN ≈ 4,4 cm → l'élève <strong>a tort</strong>.</li>
          <li>Aire(AHC) ≈ 4,8 × 7 ÷ 2 ≈ <strong>16,8 cm²</strong>.</li>
        </ol>`
      }),
      ex({
        id: "asie-2022-06-ex2",
        images: 1,
        titre: "Thalès, Pythagore et homothétie",
        niveau: 2,
        source: "Brevet Asie, juin 2022 — Exercice 2",
        enonce: `<p>Calculer une longueur avec Thalès, vérifier qu'un triangle est rectangle, identifier une homothétie et étudier l'effet sur les aires.</p>`,
        sujet: A + "brevet_asie_juin_2022_fk.pdf#page=2",
        corrige: A + "corrige_brevet_asie_2022_a_batazzi.pdf",
        correction: `<ol><li>Thalès : 9/6 = 7,2/EC → <strong>EC = 4,8 cm</strong>.</li><li>3,6² + 4,8² = 36 = 6² → ECD <strong>rectangle en E</strong>.</li><li>C'est une <strong>homothétie</strong> (centre E, rapport −1,5).</li><li>Faux : les aires sont multipliées par 1,5² = 2,25, pas par 1,5.</li></ol>`
      }),
      ex({
        id: "metro-2022-06-ex1",
        images: 1,
        titre: "La largeur de la rivière",
        niveau: 1,
        source: "Brevet Métropole, juin 2022 — Exercice 1",
        enonce: `<p>Prouver que deux droites sont parallèles, appliquer Thalès en nombre de pas, puis Pythagore et un calcul de vitesse.</p>`,
        sujet: A + "Brevet_metro_juin_2022_DV.pdf#page=1",
        corrige: A + "corrige_brevet_metropole_30_06_2022_cp-2.pdf",
        correction: `<ol><li>(AC) et (BD) sont perpendiculaires à (AB) → parallèles.</li><li>Thalès : 20/5 = AC/1 → <strong>AC = 4 pas</strong>.</li><li>AC = 2,6 m, AE = 13 m ; Pythagore : CE² = 175,76 → <strong>CE ≈ 13,3 m</strong>.</li><li>v = 13,3 ÷ 5 = 2,66 m/s ≈ 9,6 km/h &lt; 10 km/h → <strong>vrai</strong>.</li></ol>`
      }),
      ex({
        id: "etrangers-2022-06-ex3",
        images: 1,
        titre: "Réciproque de Thalès",
        niveau: 2,
        source: "Brevet Centres étrangers, juin 2022 — Exercice 3",
        enonce: `<p>Calculer une longueur avec le cosinus, prouver que deux droites sont parallèles (réciproque de Thalès), en déduire une perpendicularité, calculer une aire.</p>`,
        sujet: A + "brevet_centres_etrangers_14_06_2022_dv.pdf#page=2",
        corrige: A + "corrige_brevet_centres_etrangers_14_06_2022_fh_2.pdf",
        correction: `<ol><li>cos 60° = AB/8 = 1/2 → <strong>AB = 4 cm</strong>.</li><li>AC/AB = 8/4 = 2 et AE/AD = 19,2/9,6 = 2 → (BC) // (DE) (<strong>réciproque de Thalès</strong>).</li><li>(DB) ⊥ (BC) et (BC) // (DE) → (DB) ⊥ (DE).</li><li>Pythagore : DE² = 276,48 ; aire = DE × AD ÷ 2 ≈ <strong>80 cm²</strong>.</li></ol>`
      }),
      ex({
        id: "caledonie-2021-12-ex8",
        images: 2,
        titre: "Le phare Amédée et la balise",
        niveau: 2,
        source: "Brevet Nouvelle-Calédonie, décembre 2021 — Exercice 8",
        enonce: `<p>Utiliser Thalès pour calculer la hauteur d'une balise, puis des angles et un programme Scratch.</p>`,
        sujet: A + "Brevet_Caledonie_7_12_2021_DV.pdf#page=4",
        corrige: A + "Corrige_brevet_Caledonie_dec_2021_DV.pdf",
        correction: `<ol><li>OH = 151 + 260 = <strong>411 m</strong>.</li><li>Thalès : AB/56 = 151/411 → <strong>AB ≈ 20,6 m</strong>.</li><li>Angle a = 180 − 72 = <strong>108°</strong>.</li><li>Scripts Scratch (tourner de 144°) : voir le corrigé complet.</li></ol>`
      }),
      ex({
        id: "amnord-2022-06-ex1",
        images: 1,
        titre: "Pythagore, Thalès et homothétie",
        niveau: 2,
        source: "Brevet Amérique du Nord, juin 2022 — Exercice 1",
        enonce: `<p>Pythagore pour une longueur, Thalès pour une autre, angle avec le cosinus, identifier une homothétie et l'effet d'un agrandissement sur les aires.</p>`,
        sujet: A + "Brevet_Amerique_Nord_juin_2022_DV_FK-3.pdf#page=1",
        corrige: A + "Corrige_Brevet_Amerique_Nord_juin_2022_FK.pdf",
        correction: `<ol><li>Pythagore : HS² = 13² − 5² = 144 → <strong>HS = 12 cm</strong>.</li><li>(HS) // (TA) ; Thalès : 5/7 = 12/AT → <strong>AT = 16,8 cm</strong>.</li><li>cos(HMS) = 5/13 → <strong>HMS ≈ 67°</strong>.</li><li>C'est une <strong>homothétie</strong> (centre M, rapport −7/5).</li><li>Faux : l'aire est multipliée par 1,4² = 1,96.</li></ol>`
      })
    ]
  }
];
})();
