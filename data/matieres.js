/*
 * Liste des matières affichées sur la page d'accueil.
 * - id      : identifiant utilisé dans l'URL (matiere.html?m=<id>) ET nom du fichier data/<id>.js
 * - couleur : couleur d'accent de la matière
 * Pour ajouter une matière : ajouter une entrée ici + créer data/<id>.js
 */
window.MATIERES = [
  { id: "maths",           nom: "Mathématiques",       emoji: "📐", couleur: "#2563eb", description: "Calcul, géométrie, fonctions, probabilités" },
  { id: "francais",        nom: "Français",            emoji: "📚", couleur: "#db2777", description: "Grammaire, compréhension, rédaction" },
  { id: "histoire-geo",    nom: "Histoire-Géo & EMC",  emoji: "🌍", couleur: "#d97706", description: "Repères, cartes, développements construits" },
  { id: "physique-chimie", nom: "Physique-Chimie",     emoji: "⚗️", couleur: "#7c3aed", description: "Matière, énergie, mouvements, signaux" },
  { id: "svt",             nom: "SVT",                 emoji: "🧬", couleur: "#16a34a", description: "Vivant, corps humain, planète Terre" },
  { id: "technologie",     nom: "Technologie",         emoji: "⚙️", couleur: "#0891b2", description: "Objets techniques, programmation, réseaux" }
];
