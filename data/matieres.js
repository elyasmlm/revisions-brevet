/*
 * Liste des matières affichées sur la page d'accueil.
 * - id      : identifiant utilisé dans l'URL (matiere.html?m=<id>) ET nom du fichier data/<id>.js
 * - couleur : couleur d'accent de la matière
 * - examen  : réglages du mode examen (facultatif)
 *     duree  : durée de l'épreuve en minutes
 *     tirage : règles de tirage au hasard, appliquées dans l'ordre :
 *              { nb, chapitres: [ids de chapitres] (facultatif), filtre: "texte contenu dans l'id de l'exercice" (facultatif),
 *                associer: ["comprehension", "redaction"] (facultatif : ajoute l'exercice lié de la même session) }
 * Pour ajouter une matière : ajouter une entrée ici + créer data/<id>.js
 */
window.MATIERES = [
  {
    id: "maths", nom: "Mathématiques", emoji: "📐", couleur: "#6b5bb8",
    description: "Pythagore, fonctions, puissances, Thalès",
    examen: {
      duree: 120,
      description: "comme au brevet : 2 h, plusieurs exercices indépendants.",
      tirage: [
        { nb: 4, chapitres: ["pythagore-racines", "fonctions", "thales-homotheties"] },
        { nb: 1, chapitres: ["puissances"] }
      ]
    }
  },
  {
    id: "francais", nom: "Français", emoji: "📚", couleur: "#a34a70",
    description: "Compréhension, grammaire, rédaction",
    examen: {
      duree: 160,
      description: "compréhension et grammaire (1 h 10) puis rédaction (1 h 30). La dictée n'est pas incluse.",
      // un texte tiré au hasard + la rédaction du même sujet (elle s'appuie sur ce texte)
      tirage: [{ nb: 1, filtre: "comprehension", associer: ["comprehension", "redaction"] }]
    }
  },
  {
    id: "histoire-geo", nom: "Histoire-Géo & EMC", emoji: "🌍", couleur: "#8f5626",
    description: "Première Guerre mondiale, aires urbaines, faible densité, démocratie",
    examen: {
      duree: 120,
      description: "comme au brevet : 2 h, histoire-géographie puis EMC.",
      tirage: [
        { nb: 2, chapitres: ["civils-militaires-1gm", "aires-urbaines", "espaces-faible-densite"] },
        { nb: 1, chapitres: ["regles-jeu-democratique"] }
      ]
    }
  },
  { id: "physique-chimie", nom: "Physique-Chimie", emoji: "⚗️", couleur: "#8459b0", description: "Chapitres à venir" },
  {
    id: "svt", nom: "SVT", emoji: "🧬", couleur: "#367553",
    description: "Besoins du vivant, climats, activité interne de la Terre",
    examen: { duree: 30, description: "la partie SVT de l'épreuve de sciences (30 min).", tirage: [{ nb: 1 }] }
  },
  {
    id: "technologie", nom: "Technologie", emoji: "⚙️", couleur: "#2f7a8f",
    description: "Expression du besoin, pieuvre, chaînes d'énergie et d'information",
    examen: { duree: 30, description: "la partie technologie de l'épreuve de sciences (30 min).", tirage: [{ nb: 1 }] }
  }
];
