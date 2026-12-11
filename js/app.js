/* Révisions Brevet — logique commune (aucune dépendance, aucun build). */

/* À changer à chaque mise en ligne : force le rechargement des données (cache des navigateurs, Safari iPad…).
   Penser aussi à mettre le même numéro dans les « ?v= » des fichiers HTML. */
const VERSION = "20261211";

/* ================= Résultats (localStorage, propres à ce navigateur) =================
 * { "<matière>/<chapitre>/<exercice>": { statut: "reussi" | "a-revoir", date: 1712345678901 } }
 */
const CLE_RESULTATS = "revisions-brevet:resultats";
const CLE_ANCIENS_FAITS = "revisions-brevet:faits"; // ancienne version (simple case « fait »)

function lireResultats() {
  let r = {};
  try { r = JSON.parse(localStorage.getItem(CLE_RESULTATS)) || {}; } catch { r = {}; }
  // Migration : les anciennes cases « fait » deviennent « réussi »
  try {
    const anciens = JSON.parse(localStorage.getItem(CLE_ANCIENS_FAITS) || "[]");
    if (anciens.length) {
      for (const k of anciens) if (!r[k]) r[k] = { statut: "reussi", date: Date.now() };
      localStorage.removeItem(CLE_ANCIENS_FAITS);
      ecrireResultats(r);
    }
  } catch { /* rien */ }
  return r;
}
function ecrireResultats(r) {
  try { localStorage.setItem(CLE_RESULTATS, JSON.stringify(r)); } catch { /* navigation privée */ }
}
function noterExercice(cle, statut) {
  const r = lireResultats();
  if (statut) r[cle] = { statut, date: Date.now() }; else delete r[cle];
  ecrireResultats(r);
}

/* ================= Utilitaires ================= */
function el(tag, attrs = {}, ...enfants) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") n.className = v;
    else if (k === "html") n.innerHTML = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  for (const e of enfants.flat()) if (e != null && e !== false) n.append(e);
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
/** Charge data/<id>.js et renvoie ses chapitres (chaque fichier remplit window.CHAPITRES). */
async function chargerChapitres(matiereId) {
  window.CHAPITRES = undefined;
  await chargerScript(`data/${matiereId}.js?v=${VERSION}`);
  const ch = window.CHAPITRES || [];
  for (const c of ch) { c.id = c.id || slug(c.titre); for (const e of c.exercices || []) e.id = e.id || slug(e.titre); }
  return ch;
}
const cleExo = (matiereId, chap, exo) => `${matiereId}/${chap.id}/${exo.id}`;
const ancreExo = (chap, exo) => `ex-${chap.id}--${exo.id}`;
const matiereParId = (id) => (window.MATIERES || []).find(m => m.id === id);
function melanger(t) {
  const a = [...t];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* Images de l'énoncé : `images: 3` → img/<matière>/<id>-1.png … -3.png ; ou une liste de noms de fichiers. */
function imagesExo(matiereId, exo) {
  if (!exo.images) return [];
  const noms = Array.isArray(exo.images)
    ? exo.images
    : Array.from({ length: exo.images }, (_, k) => `${exo.id}-${k + 1}.png`);
  return noms.map(n => `img/${matiereId}/${n}`);
}

/* ================= Rendu d'un exercice (page matière ET mode examen) =================
 * options : { num, sousTitre, avecCorrection (défaut true), ouvert, onNote(statut) }
 */
function rendreExercice(matiere, chap, exo, options = {}) {
  const cle = cleExo(matiere.id, chap, exo);
  const avecCorrection = options.avecCorrection !== false;
  const niveau = Math.min(Math.max(exo.niveau || 1, 1), 3);
  const badge = el("span", { class: "statut" });

  const majStatut = () => {
    const s = (lireResultats()[cle] || {}).statut;
    exoEl.classList.toggle("exercice--reussi", s === "reussi");
    exoEl.classList.toggle("exercice--a-revoir", s === "a-revoir");
    badge.textContent = s === "reussi" ? "✅ Réussi" : s === "a-revoir" ? "🔁 À revoir" : "";
    badge.hidden = !s;
    for (const b of boutonsNote.querySelectorAll("button[data-statut]")) b.classList.toggle("actif", b.dataset.statut === s);
  };
  const noter = (statut) => {
    const actuel = (lireResultats()[cle] || {}).statut;
    noterExercice(cle, actuel === statut ? null : statut); // re-cliquer = annuler
    majStatut();
    options.onNote && options.onNote();
  };
  const boutonsNote = el("div", { class: "note" },
    el("span", { class: "note__question" }, "Après avoir comparé avec la correction :"),
    el("button", { type: "button", class: "btn btn--reussi", "data-statut": "reussi", onclick: () => noter("reussi") }, "✅ Réussi"),
    el("button", { type: "button", class: "btn btn--revoir", "data-statut": "a-revoir", onclick: () => noter("a-revoir") }, "🔁 À revoir")
  );

  const images = imagesExo(matiere.id, exo);
  const exoEl = el("details", { class: "exercice", id: ancreExo(chap, exo), "data-cle": cle, open: options.ouvert ? "" : null },
    el("summary", {},
      el("span", { class: "exercice__num" }, options.num || ""),
      el("span", { class: "exercice__titre" }, exo.titre, options.sousTitre ? el("small", { class: "exercice__sous-titre" }, options.sousTitre) : null),
      badge,
      el("span", { class: "niveau", title: `Difficulté ${niveau}/3` }, "●".repeat(niveau) + "○".repeat(3 - niveau))
    ),
    el("div", { class: "exercice__corps" },
      exo.source ? el("p", { class: "exercice__source" }, "📌 " + exo.source) : null,
      el("div", { class: "enonce", html: exo.enonce || "" }),
      images.length
        ? el("div", { class: "enonce-images" },
            images.map((src, k) =>
              el("a", { href: src, target: "_blank", title: "Agrandir" },
                el("img", { src, loading: "lazy", alt: `${exo.titre} — énoncé, partie ${k + 1}` }))))
        : null,
      avecCorrection && exo.sujet
        ? el("div", { class: "liens" },
            el("a", { class: "lien lien--sujet", href: exo.sujet, target: "_blank", rel: "noopener" }, "📄 Sujet original (PDF)"))
        : null,
      avecCorrection && (exo.correction || exo.corrige)
        ? el("details", { class: "correction" },
            el("summary", {}, "Voir la correction"),
            el("div", { class: "correction__corps" },
              exo.correction ? el("div", { html: exo.correction }) : null,
              exo.corrige ? el("div", { class: "liens" },
                el("a", { class: "lien lien--corrige", href: exo.corrige, target: "_blank", rel: "noopener" }, "✅ Corrigé complet détaillé")) : null),
            boutonsNote)
        : null,
      avecCorrection && exo.credits ? el("p", { class: "exercice__credits" }, exo.credits) : null
    )
  );
  majStatut();
  return exoEl;
}

/* ================= Page d'accueil ================= */
async function renderAccueil() {
  const nav = document.getElementById("matieres");
  const zone = document.getElementById("a-revoir");
  const resultats = lireResultats();
  const blocs = [];
  let nbRevoir = 0, nbReussi = 0;

  for (const m of window.MATIERES || []) {
    let chapitres = [];
    try { chapitres = await chargerChapitres(m.id); } catch { /* matière sans données */ }
    let total = 0, reussis = 0, revoir = 0;
    const parChap = [];
    for (const chap of chapitres) {
      const aRevoir = [];
      for (const exo of chap.exercices || []) {
        total++;
        const s = (resultats[cleExo(m.id, chap, exo)] || {}).statut;
        if (s === "reussi") reussis++;
        if (s === "a-revoir") { revoir++; aRevoir.push(exo); }
      }
      if (aRevoir.length) parChap.push({ chap, aRevoir });
    }
    nbRevoir += revoir; nbReussi += reussis;

    nav.append(
      el("div", { class: "carte", style: `--accent:${m.couleur}` },
        el("a", { class: "carte__lien", href: `matiere.html?m=${encodeURIComponent(m.id)}` },
          el("span", { class: "carte__emoji", "aria-hidden": "true" }, m.emoji),
          el("span", { class: "carte__nom" }, m.nom),
          el("span", { class: "carte__desc" }, m.description || "")),
        total
          ? el("div", { class: "carte__bas" },
              el("span", { class: "carte__stats" }, `${reussis}/${total} réussis` + (revoir ? ` · ${revoir} à revoir` : "")),
              m.examen ? el("a", { class: "btn btn--examen", href: `examen.html?m=${encodeURIComponent(m.id)}` }, "⏱ Mode examen") : null)
          : el("div", { class: "carte__bas" }, el("span", { class: "carte__stats" }, "Bientôt disponible"))
      )
    );

    if (parChap.length) {
      blocs.push(el("div", { class: "revoir__matiere", style: `--accent:${m.couleur}` },
        el("h3", {}, `${m.emoji} ${m.nom}`),
        parChap.map(({ chap, aRevoir }) =>
          el("div", { class: "revoir__chapitre" },
            el("p", { class: "revoir__chap-titre" }, chap.titre),
            chap.description ? el("p", { class: "revoir__notions" }, "À revoir : ", el("span", {}, chap.description)) : null,
            el("ul", {}, aRevoir.map(exo =>
              el("li", {}, el("a", { href: `matiere.html?m=${encodeURIComponent(m.id)}#${ancreExo(chap, exo)}` }, exo.titre),
                exo.source ? el("span", { class: "revoir__source" }, ` — ${exo.source}`) : null)))
          ))
      ));
    }
  }

  zone.append(
    el("h2", {}, "🔁 À revoir"),
    blocs.length
      ? el("div", { class: "revoir" }, blocs)
      : el("p", { class: "vide" }, nbReussi
          ? "Rien à revoir pour l'instant, bravo ! 🎉"
          : "Fais des exercices puis, après la correction, indique « Réussi » ou « À revoir » : les exercices à retravailler et les notions correspondantes apparaîtront ici.")
  );
  zone.hidden = false;
}

/* ================= Page matière ================= */
async function renderMatiere() {
  const id = new URLSearchParams(location.search).get("m");
  const matiere = matiereParId(id);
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

  let chapitres;
  try { chapitres = await chargerChapitres(matiere.id); }
  catch { conteneur.append(el("p", { class: "vide" }, "Les chapitres de cette matière n'ont pas pu être chargés.")); return; }

  if (!chapitres.length) {
    conteneur.append(el("p", { class: "vide" }, "Aucun chapitre pour le moment — bientôt disponible !"));
    return;
  }

  const majCompteurs = () => {
    const r = lireResultats();
    let total = 0, reussis = 0, revoir = 0;
    for (const bloc of conteneur.querySelectorAll(".chapitre")) {
      const cles = [...bloc.querySelectorAll(".exercice")].map(e => e.dataset.cle);
      const ok = cles.filter(k => (r[k] || {}).statut === "reussi").length;
      const ko = cles.filter(k => (r[k] || {}).statut === "a-revoir").length;
      const compteur = bloc.querySelector(".chapitre__compteur");
      compteur.textContent = cles.length ? `${ok}/${cles.length}` + (ko ? ` · ${ko} 🔁` : "") : "à venir";
      compteur.classList.toggle("chapitre__compteur--vide", !cles.length);
      bloc.classList.toggle("chapitre--termine", cles.length > 0 && ok === cles.length);
      total += cles.length; reussis += ok; revoir += ko;
    }
    document.getElementById("progression").hidden = total === 0;
    document.getElementById("barre").style.width = total ? `${(reussis / total) * 100}%` : "0";
    document.getElementById("progression-texte").textContent =
      `${reussis} / ${total} réussis` + (revoir ? ` · ${revoir} à revoir` : "");
  };

  for (const chap of chapitres) {
    const exos = chap.exercices || [];
    const liste = el("div", { class: "exercices" },
      chap.description ? el("p", { class: "chapitre__desc" }, chap.description) : null,
      exos.length ? null : el("p", { class: "vide" }, "Exercices à venir."),
      exos.map((exo, i) => rendreExercice(matiere, chap, exo, { num: `Ex. ${i + 1}`, onNote: majCompteurs }))
    );
    conteneur.append(
      el("details", { class: "chapitre", id: chap.id },
        el("summary", {}, el("span", { class: "chapitre__titre" }, chap.titre), el("span", { class: "chapitre__compteur" })),
        liste)
    );
  }
  majCompteurs();

  if (matiere.examen && exosDisponibles(chapitres).length) {
    const lien = document.getElementById("lien-examen");
    lien.href = `examen.html?m=${encodeURIComponent(matiere.id)}`;
    lien.hidden = false;
  }

  // Liens directs : #<chapitre> ou #ex-<chapitre>--<exercice>
  if (location.hash) {
    const cible = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (cible && cible.tagName === "DETAILS") {
      for (let n = cible; n; n = n.parentElement) if (n.tagName === "DETAILS") n.open = true;
      setTimeout(() => cible.scrollIntoView({ block: "start" }), 50);
    }
  }

  document.getElementById("outils").hidden = false;
  document.getElementById("tout-ouvrir").onclick = () => conteneur.querySelectorAll(".chapitre, .exercice").forEach(d => d.open = true);
  document.getElementById("tout-fermer").onclick = () => conteneur.querySelectorAll("details").forEach(d => d.open = false);
}

/* ================= Mode examen ================= */
const exosDisponibles = (chapitres) => chapitres.flatMap(chap => (chap.exercices || []).map(exo => ({ chap, exo })));

/** Tire les exercices selon matiere.examen.tirage : [{ nb, chapitres?: [ids], filtre?: "texte dans l'id" }] */
function tirerExercices(matiere, chapitres) {
  // en examen, on ne tire que des exercices dont l'énoncé est affiché sur le site
  const tous = exosDisponibles(chapitres).filter(x => imagesExo(matiere.id, x.exo).length);
  const choisis = [];
  for (const regle of matiere.examen.tirage || [{ nb: 3 }]) {
    let pool = tous.filter(x =>
      !choisis.includes(x) &&
      (!regle.chapitres || regle.chapitres.includes(x.chap.id)) &&
      (!regle.filtre || x.exo.id.includes(regle.filtre)));
    pool = melanger(pool);
    // on privilégie des chapitres différents, puis des sessions différentes
    const pris = [];
    for (const x of pool) {
      if (pris.length >= regle.nb) break;
      if (!pris.some(p => p.chap.id === x.chap.id)) pris.push(x);
    }
    for (const x of pool) {
      if (pris.length >= regle.nb) break;
      if (!pris.includes(x)) pris.push(x);
    }
    choisis.push(...pris);
    // associer : ["comprehension", "redaction"] → ajoute l'exercice de la même session (même texte)
    if (regle.associer) {
      const [de, vers] = regle.associer;
      for (const p of pris) {
        const lie = tous.find(x => x.exo.id === p.exo.id.replace(de, vers) && x !== p);
        if (lie && !choisis.includes(lie)) choisis.push(lie);
      }
    }
  }
  return choisis.map(x => cleExo(matiere.id, x.chap, x.exo));
}

const formatDuree = (min) => min >= 60 ? `${Math.floor(min / 60)} h${min % 60 ? String(min % 60).padStart(2, "0") : ""}` : `${min} min`;
const formatChrono = (ms) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return (h ? `${h}:${String(m).padStart(2, "0")}` : `${m}`) + `:${String(sec).padStart(2, "0")}`;
};
const heure = (ts) => new Date(ts).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

async function renderExamen() {
  const id = new URLSearchParams(location.search).get("m");
  const matiere = matiereParId(id);
  const titre = document.getElementById("titre");
  const zone = document.getElementById("examen");
  document.getElementById("retour-matiere").href = matiere ? `matiere.html?m=${encodeURIComponent(matiere.id)}` : "index.html";

  if (!matiere || !matiere.examen) {
    titre.textContent = "Mode examen indisponible";
    zone.append(el("p", { class: "vide" }, "Pas de mode examen pour cette matière. ", el("a", { href: "index.html" }, "Retour à l'accueil")));
    return;
  }
  document.title = `Examen ${matiere.nom} — Révisions Brevet`;
  document.documentElement.style.setProperty("--accent", matiere.couleur);
  titre.textContent = `⏱ Épreuve de ${matiere.nom}`;

  const chapitres = await chargerChapitres(matiere.id);
  const index = new Map(exosDisponibles(chapitres).map(x => [cleExo(matiere.id, x.chap, x.exo), x]));
  const CLE = `revisions-brevet:examen:${matiere.id}`;
  const CLE_CHRONO = "revisions-brevet:chrono-cache";
  const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)); } catch { return null; } };
  const ecrire = (e) => e ? localStorage.setItem(CLE, JSON.stringify(e)) : localStorage.removeItem(CLE);
  const { duree } = matiere.examen;
  let tic = null;

  const ecranAccueil = () => {
    clearInterval(tic);
    zone.replaceChildren(
      el("div", { class: "examen__intro" },
        el("p", {}, el("strong", {}, `Durée : ${formatDuree(duree)}`), " — ", matiere.examen.description || ""),
        el("p", {}, `Les exercices sont tirés au hasard parmi les ${index.size} exercices de ${matiere.nom}. ` +
          "Les corrections restent cachées jusqu'à la fin de l'épreuve. Travaille sur une feuille, comme le jour J."),
        el("p", { class: "vide" }, "Le chrono continue même si tu fermes la page : tu peux reprendre là où tu en étais."),
        index.size
          ? el("button", { type: "button", class: "btn btn--grand", onclick: () => {
              ecrire({ cles: tirerExercices(matiere, chapitres), debut: Date.now(), duree, fini: false });
              ecranEpreuve();
            } }, "▶ Commencer l'épreuve")
          : el("p", { class: "vide" }, "Aucun exercice disponible pour cette matière.")
      )
    );
  };

  const ecranEpreuve = () => {
    const etat = lire();
    if (!etat) return ecranAccueil();
    const fin = etat.debut + etat.duree * 60000;
    const exos = etat.cles.map(k => index.get(k)).filter(Boolean);

    const chrono = el("span", { class: "chrono__temps" });
    const infoFin = el("span", { class: "chrono__fin" }, `Fin à ${heure(fin)}`);
    const zoneChrono = el("span", { class: "chrono__affichage" }, "⏱ ", chrono, " ", infoFin);
    const btnCacher = el("button", { type: "button", class: "btn btn--petit" });
    const majCache = () => {
      const cache = localStorage.getItem(CLE_CHRONO) === "1";
      zoneChrono.hidden = cache;
      btnCacher.textContent = cache ? "👁 Afficher le chrono" : "🙈 Masquer le chrono";
    };
    btnCacher.onclick = () => { localStorage.setItem(CLE_CHRONO, localStorage.getItem(CLE_CHRONO) === "1" ? "0" : "1"); majCache(); };
    const alerte = el("div", { class: "chrono__alerte", hidden: "" });

    const terminer = () => {
      if (!etat.fini && !confirm("Terminer l'épreuve et afficher les corrections ?")) return;
      etat.fini = true; etat.finReelle = etat.finReelle || Date.now(); ecrire(etat); ecranEpreuve();
    };
    const nouvelle = () => {
      if (!etat.fini && !confirm("Abandonner cette épreuve et en tirer une nouvelle ?")) return;
      ecrire(null); ecranAccueil();
    };

    const barre = el("div", { class: "chrono" + (etat.fini ? " chrono--fini" : "") },
      etat.fini
        ? el("span", { class: "chrono__affichage" }, `✅ Épreuve terminée — ${formatChrono((etat.finReelle || fin) - etat.debut)} utilisées sur ${formatDuree(etat.duree)}`)
        : [zoneChrono, btnCacher],
      el("span", { class: "chrono__actions" },
        etat.fini ? null : el("button", { type: "button", class: "btn btn--petit btn--reussi", onclick: terminer }, "Terminer et corriger"),
        el("button", { type: "button", class: "btn btn--petit", onclick: nouvelle }, etat.fini ? "🔀 Nouvelle épreuve" : "Abandonner"))
    );

    zone.replaceChildren(...[
      barre, alerte,
      etat.fini ? el("p", { class: "examen__consigne" }, "Compare tes réponses avec chaque correction, puis indique « Réussi » ou « À revoir » : les exercices à revoir apparaîtront sur la page d'accueil.") : null,
      el("div", { class: "exercices exercices--examen" },
        exos.map((x, i) => rendreExercice(matiere, x.chap, x.exo, {
          num: `Exercice ${i + 1}`,
          sousTitre: x.chap.titre,
          avecCorrection: etat.fini,
          ouvert: true
        })))
    ].filter(Boolean));

    clearInterval(tic);
    if (etat.fini) return;
    majCache();
    let alerte10 = false;
    const maj = () => {
      const reste = fin - Date.now();
      chrono.textContent = reste > 0 ? formatChrono(reste) + " restantes" : "Temps écoulé";
      barre.classList.toggle("chrono--bientot", reste > 0 && reste <= 10 * 60000);
      if (reste <= 10 * 60000 && reste > 0 && !alerte10) {
        alerte10 = true;
        alerte.textContent = "⏳ Plus que 10 minutes : pense à relire ta copie.";
        alerte.hidden = false;
      }
      if (reste <= 0) {
        clearInterval(tic);
        barre.classList.add("chrono--termine");
        alerte.textContent = "⏰ Fin de l'épreuve ! Pose ton stylo, puis clique sur « Terminer et corriger ».";
        alerte.hidden = false;
        document.title = "⏰ Fin de l'épreuve — " + matiere.nom;
        try { navigator.vibrate && navigator.vibrate([300, 150, 300]); } catch { /* rien */ }
      }
    };
    maj();
    tic = setInterval(maj, 1000);
  };

  lire() ? ecranEpreuve() : ecranAccueil();
}
