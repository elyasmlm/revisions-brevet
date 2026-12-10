/*
 * Chapitres de Mathématiques.
 * Format d'un chapitre : { id, titre, exercices: [...] }
 * Format d'un exercice : { id, titre, niveau (1 à 3), enonce (HTML), correction (HTML) }
 * ⚠️ Les "id" servent à mémoriser la progression : ne pas les changer une fois publiés.
 * ⚠️ Contenu provisoire (exemples) — à remplacer.
 */
window.CHAPITRES = [
  {
    id: "calcul-litteral",
    titre: "Calcul littéral",
    exercices: [
      {
        id: "developper-1",
        titre: "Développer et réduire",
        niveau: 1,
        enonce: `<p>Développer et réduire l'expression : <code>A = 3(2x − 5) − (x + 4)</code></p>`,
        correction: `<p>A = 6x − 15 − x − 4 = <strong>5x − 19</strong></p>`
      },
      {
        id: "factoriser-1",
        titre: "Factoriser avec une identité remarquable",
        niveau: 2,
        enonce: `<p>Factoriser : <code>B = x² − 49</code></p>`,
        correction: `<p>On reconnaît a² − b² = (a − b)(a + b) avec a = x et b = 7.</p><p>B = <strong>(x − 7)(x + 7)</strong></p>`
      }
    ]
  },
  {
    id: "pythagore-thales",
    titre: "Pythagore et Thalès",
    exercices: [
      {
        id: "pythagore-1",
        titre: "Calculer une longueur",
        niveau: 1,
        enonce: `<p>ABC est rectangle en A avec AB = 6 cm et AC = 8 cm. Calculer BC.</p>`,
        correction: `<p>D'après le théorème de Pythagore : BC² = AB² + AC² = 36 + 64 = 100, donc <strong>BC = 10 cm</strong>.</p>`
      }
    ]
  },
  {
    id: "probabilites",
    titre: "Probabilités",
    exercices: [
      {
        id: "proba-1",
        titre: "Tirage dans une urne",
        niveau: 1,
        enonce: `<p>Une urne contient 3 boules rouges et 5 boules bleues. On tire une boule au hasard. Quelle est la probabilité d'obtenir une boule rouge ?</p>`,
        correction: `<p>Il y a 8 boules dont 3 rouges : <strong>p = 3/8</strong>.</p>`
      },
      {
        id: "proba-2",
        titre: "Deux tirages successifs",
        niveau: 3,
        enonce: `<p>On lance deux fois un dé équilibré à 6 faces. Quelle est la probabilité d'obtenir deux 6 ?</p>`,
        correction: `<p>Les lancers sont indépendants : p = 1/6 × 1/6 = <strong>1/36</strong>.</p>`
      }
    ]
  }
];
