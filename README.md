# 🎓 Révisions Brevet

Site statique de révisions pour le brevet des collèges : HTML + CSS + JavaScript, **aucune dépendance, aucun build**.
Hébergé sur GitHub Pages.

## Structure

```
index.html          Page d'accueil (un bouton par matière)
matiere.html        Page d'une matière : matiere.html?m=<id>
css/style.css       Styles (clair / sombre automatique, responsive)
js/app.js           Affichage des pages + progression (localStorage)
data/matieres.js    Liste des matières
data/<id>.js        Chapitres et exercices d'une matière
.nojekyll           Désactive Jekyll sur GitHub Pages
```

## Ajouter / modifier du contenu

Tout se passe dans `data/<matiere>.js` :

```js
window.CHAPITRES = [
  {
    id: "probabilites",              // identifiant unique (lettres, chiffres, tirets)
    titre: "Probabilités",
    exercices: [
      {
        id: "proba-1",                 // identifiant unique dans le chapitre
        titre: "Tirage dans une urne",
        niveau: 1,                     // difficulté : 1, 2 ou 3
        enonce: `<p>Énoncé en HTML…</p>`,
        correction: `<p>Correction en HTML…</p>`   // optionnel
      }
    ]
  }
];
```

- `enonce` et `correction` acceptent du HTML (`<p>`, `<strong>`, `<ul>`, `<img src="img/…">`, `<sup>`…).
- **Ne pas changer un `id` déjà publié** : la progression « fait » des élèves est mémorisée par id.
- Lien direct vers un chapitre : `matiere.html?m=maths#probabilites`.
- Nouvelle matière : ajouter une entrée dans `data/matieres.js` + créer `data/<id>.js`.

## Tester en local

Ouvrir `index.html` directement dans le navigateur fonctionne, ou bien :

```
python -m http.server 8000
```
puis http://localhost:8000

## Déploiement GitHub Pages

1. Pousser sur la branche `main`.
2. Sur GitHub : **Settings → Pages → Build and deployment → Source : Deploy from a branch**, branche `main`, dossier `/ (root)`, **Save**.
3. Le site est en ligne après ~1 min sur : https://elyasmlm.github.io/revisions-brevet/

Chaque `git push` sur `main` redéploie automatiquement. GitHub Pages met en cache ~10 min : faire Ctrl+F5 si une modif n'apparaît pas.
