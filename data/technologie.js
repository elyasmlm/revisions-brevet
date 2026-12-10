/*
 * Chapitres de Technologie — voir data/maths.js pour le format.
 * Exercices tirés de la partie technologie de l'épreuve de sciences du brevet.
 */
(() => {
const GR = "https://groupe-reussite.fr/ressources/wp-content/uploads/";

window.CHAPITRES = [
  {
    id: "bete-a-cornes",
    titre: "L'expression du besoin : la bête à cornes",
    description: "Méthode APTE · À qui rend-il service ? Sur quoi agit-il ? Dans quel but ?",
    exercices: []
  },
  {
    id: "pieuvre",
    titre: "Le diagramme pieuvre",
    description: "Fonctions principales et fonctions contraintes d'un objet technique",
    exercices: []
  },
  {
    id: "chaine-energie-information",
    titre: "Chaîne d'énergie et chaîne d'information",
    description: "Alimenter, distribuer, convertir, transmettre · Acquérir, traiter, communiquer",
    exercices: [
      {
        id: "asie-2026-techno",
        images: 4,
        titre: "Le vélo hydrofoil à assistance électrique",
        niveau: 2,
        source: "Brevet Asie, 2026 — Sciences, partie technologie",
        enonce: `<p>Associer fonctions techniques et solutions, compléter la chaîne d'information et la chaîne d'énergie du vélo, justifier un choix de matériau, compléter un programme, calculer un temps de charge et identifier le besoin auquel répond l'objet.</p>`,
        sujet: "https://www.education.gouv.fr/sites/default/files/document/diplome-national-du-brevet-2026-sciences-serie-generale-517688.pdf#page=5",
        corrige: GR + "2026/06/corrige-brevet-sciences-2026-asie.pdf",
        correction: `<ul>
          <li><strong>Fonctions → solutions</strong> : s'asseoir → selle ; diriger → guidon ; propulser → hélice ; soulever le vélo → foils ; stocker l'énergie → batterie ; assistance → moteur électrique ; afficher la charge → contrôleur/afficheur.</li>
          <li><strong>Chaîne d'information</strong> : Acquérir = capteur de couple (+ consigne de l'utilisateur) ; Traiter = carte électronique ; Communiquer = afficheur LED.</li>
          <li><strong>Chaîne d'énergie</strong> : Alimenter/stocker = batterie ; Distribuer = interface de puissance ; Convertir = moteur (électrique → mécanique) ; Transmettre = hélice. Énergie de sortie : mécanique.</li>
          <li>Fibre de carbone : plus légère, plus rigide, résiste mieux à la corrosion.</li>
          <li>Temps de charge = 23,8 Ah ÷ 6 A ≈ <strong>4 h</strong>, cohérent avec le constructeur.</li>
          <li><strong>Besoin</strong> : se déplacer sur l'eau de façon ludique, sans bruit ni pollution, en faisant de l'exercice.</li>
        </ul>`,
        credits: "Sujet officiel du DNB (épreuve de sciences) · corrigé complet : Groupe Réussite. Résumé reformulé."
      }
    ]
  }
];
})();
