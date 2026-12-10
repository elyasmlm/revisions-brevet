/*
 * Chapitres de Mathématiques.
 * Format d'un chapitre : { id, titre, description (optionnel), exercices: [...] }
 * Format d'un exercice : { id, titre, niveau (1 à 3), enonce (HTML), correction (HTML) }
 * ⚠️ Les "id" servent à mémoriser la progression : ne pas les changer une fois publiés.
 */
window.CHAPITRES = [
  {
    id: "pythagore-racines",
    titre: "Égalité de Pythagore et racines carrées",
    description: "Calculer une longueur dans un triangle rectangle · Démontrer qu'un triangle est rectangle ou non",
    exercices: []
  },
  {
    id: "fonctions",
    titre: "Fonctions",
    description: "Notion de fonction et notations · Fonctions linéaires et affines",
    exercices: []
  },
  {
    id: "puissances",
    titre: "Puissances",
    description: "Exposants positifs et négatifs · Formules sur les puissances · Écriture scientifique",
    exercices: []
  },
  {
    id: "thales-homotheties",
    titre: "Théorème de Thalès et homothéties",
    description: "Agrandir/réduire par homothétie · Triangles semblables · Calculer une longueur · Droites parallèles ou non",
    exercices: []
  }
];
