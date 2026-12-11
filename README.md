# 🎓 Révisions Brevet

Site statique de révisions pour le brevet des collèges : HTML + CSS + JavaScript, **aucune dépendance, aucun build**.
Hébergé sur GitHub Pages.

## Structure

```
index.html          Page d'accueil (un bouton par matière)
matiere.html        Page d'une matière : matiere.html?m=<id>
examen.html         Mode examen : examen.html?m=<id>
js/auth.js          Code d'accès (empreinte uniquement)
tools/              Outil pour changer le code d'accès
img/<matière>/      Énoncés des exercices en image
css/style.css       Styles (clair / sombre automatique, responsive)
js/app.js           Affichage des pages + progression (localStorage)
data/matieres.js    Liste des matières
data/<id>.js        Chapitres et exercices d'une matière
.nojekyll           Désactive Jekyll sur GitHub Pages
```

## Fonctionnalités

- **Réussi / À revoir** : après avoir lu la correction d'un exercice, on indique s'il est réussi ou à revoir (enregistré dans le navigateur).
- **Accueil** : liste des exercices « à revoir », regroupés par matière et par chapitre, avec les notions à retravailler (la description du chapitre).
- **Mode examen** (`examen.html?m=<matière>`) : exercices tirés au hasard, chrono masquable, corrections cachées jusqu'à la fin.
  Durée et règles de tirage : champ `examen` de chaque matière dans `data/matieres.js`.
- **Code d'accès** : seule l'empreinte PBKDF2-SHA-256 (avec sel) du code est stockée dans `js/auth.js`, jamais le code.
  Pour le changer : `node tools/changer-code.js`, puis recopier les valeurs affichées dans `js/auth.js`.
  ⚠️ Sur un site statique, ce verrou bloque l'accès aux pages mais pas aux fichiers (images, données) si on connaît leur adresse.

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
