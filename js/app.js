/* Révisions Brevet — logique commune (aucune dépendance, aucun build). */

const STORAGE_KEY = "revisions-brevet:faits";

/* ---------- Progression (localStorage, propre à chaque navigateur) ---------- */
function lireFaits() {
  try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY)) || []); }
  catch { return new Set(); }
}
function enregistrerFaits(set) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...set])); } catch { /* navigation privée */ }
}

/* ---------- Utilitaires ---------- */
function el(tag, attrs = {}, ...enfants) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k === "html") n.innerHTML = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  for (const e of enfants) if (e != null) n.append(e);
  return n;
}
function slug(s) {
  return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function chargerScript(src) {
  return new Promise((ok, ko) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = ok;
    s.onerror = () => ko(new Error("Impossible de charger " + src));
    document.body.append(s);
  });
}

/* Images de l'énoncé : `images: 3` → img/<matière>/<id>-1.png … -3.png ; ou une liste de noms de fichiers. */
function imagesExo(matiereId, exo) {
  if (!exo.images) return [];
  const noms = Array.isArray(exo.images)
    ? exo.images
    : Array.from({ length: exo.images }, (_, k) => `${exo.id}-${k + 1}.png`);
  return noms.map(n => `img/${matiereId}/${n}`);
}

/* ---------- Page d'accueil ---------- */
function renderAccueil() {
  const nav = document.getElementById("matieres");
  for (const m of window.MATIERES || []) {
    nav.append(
      el("a", { class: "carte", href: `matiere.html?m=${encodeURIComponent(m.id)}`, style: `--accent:${m.couleur}` },
        el("span", { class: "carte__emoji", "aria-hidden": "true" }, m.emoji),
        el("span", { class: "carte__nom" }, m.nom),
        el("span", { class: "carte__desc" }, m.description || "")
      )
    );
  }
}

/* ---------- Page matière ---------- */
async function renderMatiere() {
  const id = new URLSearchParams(location.search).get("m");
  const matiere = (window.MATIERES || []).find(m => m.id === id);
  const titre = document.getElementById("titre");
  const conteneur = document.getElementById("chapitres");

  if (!matiere) {
    titre.textContent = "Matière introuvable";
    conteneur.append(el("p", { class: "vide" }, "Cette matière n'existe pas. ", el("a", { href: "index.html" }, "Retour à l'accueil")));
    return;
  }

  document.title = `${matiere.nom} — Révisions Brevet`;
  document.documentElement.style.setProperty("--accent", matiere.couleur);
  titre.textContent = `${matiere.emoji} ${matiere.nom}`;

  try {
    await chargerScript(`data/${matiere.id}.js`);
  } catch (e) {
    conteneur.append(el("p", { class: "vide" }, "Les chapitres de cette matière n'ont pas pu être chargés."));
    return;
  }

  const chapitres = window.CHAPITRES || [];
  if (!chapitres.length) {
    conteneur.append(el("p", { class: "vide" }, "Aucun chapitre pour le moment — bientôt disponible !"));
    return;
  }

  const faits = lireFaits();
  const cle = (chap, exo) => `${matiere.id}/${chap.id || slug(chap.titre)}/${exo.id || slug(exo.titre)}`;

  const majCompteurs = () => {
    let total = 0, fait = 0;
    for (const bloc of conteneur.querySelectorAll(".chapitre")) {
      const cases = bloc.querySelectorAll(".exercice__fait input");
      const coches = [...cases].filter(c => c.checked).length;
      const compteur = bloc.querySelector(".chapitre__compteur");
      compteur.textContent = cases.length ? `${coches}/${cases.length}` : "à venir";
      compteur.classList.toggle("chapitre__compteur--vide", !cases.length);
      bloc.classList.toggle("chapitre--termine", cases.length > 0 && coches === cases.length);
      total += cases.length; fait += coches;
    }
    document.getElementById("progression").hidden = total === 0;
    document.getElementById("barre").style.width = total ? `${(fait / total) * 100}%` : "0";
    document.getElementById("progression-texte").textContent = `${fait} / ${total} exercices faits`;
  };

  for (const chap of chapitres) {
    const exos = chap.exercices || [];
    const liste = el("div", { class: "exercices" });

    if (chap.description) liste.append(el("p", { class: "chapitre__desc" }, chap.description));
    if (!exos.length) liste.append(el("p", { class: "vide" }, "Exercices à venir."));

    exos.forEach((exo, i) => {
      const k = cle(chap, exo);
      const caseFait = el("input", { type: "checkbox", "aria-label": "Marquer comme fait" });
      caseFait.checked = faits.has(k);
      caseFait.addEventListener("change", () => {
        caseFait.checked ? faits.add(k) : faits.delete(k);
        enregistrerFaits(faits);
        exoEl.classList.toggle("exercice--fait", caseFait.checked);
        majCompteurs();
      });
      // Empêche le clic sur la case de replier/déplier l'exercice
      const labelFait = el("label", { class: "exercice__fait", title: "Marquer comme fait", onclick: e => e.stopPropagation() }, caseFait);

      const niveau = Math.min(Math.max(exo.niveau || 1, 1), 3);
      const exoEl = el("details", { class: "exercice" + (caseFait.checked ? " exercice--fait" : "") },
        el("summary", {},
          el("span", { class: "exercice__num" }, `Ex. ${i + 1}`),
          el("span", { class: "exercice__titre" }, exo.titre),
          el("span", { class: "niveau", title: `Difficulté ${niveau}/3` }, "●".repeat(niveau) + "○".repeat(3 - niveau)),
          labelFait
        ),
        el("div", { class: "exercice__corps" },
          exo.source ? el("p", { class: "exercice__source" }, "📌 " + exo.source) : null,
          el("div", { class: "enonce", html: exo.enonce || "" }),
          imagesExo(matiere.id, exo).length
            ? el("div", { class: "enonce-images" },
                ...imagesExo(matiere.id, exo).map((src, k) =>
                  el("a", { href: src, target: "_blank", title: "Agrandir" },
                    el("img", { src, loading: "lazy", alt: `${exo.titre} — énoncé, partie ${k + 1}` }))))
            : null,
          exo.sujet
            ? el("div", { class: "liens" },
                el("a", { class: "lien lien--sujet", href: exo.sujet, target: "_blank", rel: "noopener" }, "📄 Sujet original (PDF)"))
            : null,
          (exo.correction || exo.corrige)
            ? el("details", { class: "correction" },
                el("summary", {}, "Voir la correction"),
                el("div", { class: "correction__corps" },
                  exo.correction ? el("div", { html: exo.correction }) : null,
                  exo.corrige ? el("div", { class: "liens" },
                    el("a", { class: "lien lien--corrige", href: exo.corrige, target: "_blank", rel: "noopener" }, "✅ Corrigé complet détaillé")) : null))
            : null,
          exo.credits ? el("p", { class: "exercice__credits" }, exo.credits) : null
        )
      );
      liste.append(exoEl);
    });

    conteneur.append(
      el("details", { class: "chapitre", id: chap.id || slug(chap.titre) },
        el("summary", {},
          el("span", { class: "chapitre__titre" }, chap.titre),
          el("span", { class: "chapitre__compteur" })
        ),
        liste
      )
    );
  }

  majCompteurs();

  // Lien direct vers un chapitre : matiere.html?m=maths#probabilites
  if (location.hash) {
    const cible = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (cible && cible.tagName === "DETAILS") { cible.open = true; cible.scrollIntoView(); }
  }

  document.getElementById("outils").hidden = false;
  document.getElementById("tout-ouvrir").onclick = () => conteneur.querySelectorAll(".chapitre, .exercice").forEach(d => d.open = true);
  document.getElementById("tout-fermer").onclick = () => conteneur.querySelectorAll("details").forEach(d => d.open = false);
}
