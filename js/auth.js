/*
 * Code d'accès du site.
 * Le code n'est écrit nulle part : seule son empreinte PBKDF2-SHA-256 (avec sel) est stockée ici.
 * Pour changer de code : `node tools/changer-code.js`, puis remplacer les trois valeurs ci-dessous.
 *
 * ⚠️ Limite d'un site 100 % statique : ce verrou empêche d'ouvrir les pages sans le code,
 * mais les fichiers (images, données) restent téléchargeables par quelqu'un qui connaît leur adresse.
 */
const ACCES = {
  sel: "d77b14993d2a80b5c14bc484be25a609",
  iterations: 310000,
  empreinte: "de63bfd1c6fdf5996e76f5a8f3ed7cbfa438e493fc19c5378c37d3f683a41117"
};
const CLE_ACCES = "revisions-brevet:acces";

async function empreinteCode(code) {
  const enc = new TextEncoder();
  const sel = new Uint8Array(ACCES.sel.match(/../g).map(h => parseInt(h, 16)));
  const cle = await crypto.subtle.importKey("raw", enc.encode(code), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: sel, iterations: ACCES.iterations }, cle, 256);
  return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function estDeverrouille() {
  try { return localStorage.getItem(CLE_ACCES) === ACCES.empreinte; } catch { return false; }
}

/** Lance `demarrer` seulement une fois le bon code saisi (ou déjà mémorisé sur cet appareil). */
function protege(demarrer) {
  const ouvrir = () => { document.documentElement.classList.remove("verrouille"); demarrer(); };
  if (estDeverrouille()) return ouvrir();

  const champ = Object.assign(document.createElement("input"), {
    type: "password", id: "code-acces", autocomplete: "current-password", required: true, placeholder: "Code d'accès"
  });
  const erreur = Object.assign(document.createElement("p"), { className: "verrou__erreur", hidden: true });
  const bouton = Object.assign(document.createElement("button"), { type: "submit", className: "btn btn--grand", textContent: "Entrer" });
  const souvenir = Object.assign(document.createElement("input"), { type: "checkbox", id: "se-souvenir", checked: true });
  const lbl = document.createElement("label");
  lbl.append(souvenir, " Se souvenir de cet appareil");

  const form = document.createElement("form");
  form.className = "verrou__carte";
  form.innerHTML = '<p class="verrou__icone">🔒</p><h1>Révisions Brevet</h1><p>Ce site est privé. Entre le code d\'accès.</p>';
  form.append(champ, lbl, bouton, erreur);

  const verrou = document.createElement("div");
  verrou.id = "verrou";
  verrou.append(form);
  document.body.prepend(verrou);
  champ.focus();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!window.crypto || !crypto.subtle) {
      erreur.textContent = "Ce navigateur ne permet pas de vérifier le code (ouvre le site en https).";
      erreur.hidden = false;
      return;
    }
    bouton.disabled = true; bouton.textContent = "Vérification…"; erreur.hidden = true;
    const ok = (await empreinteCode(champ.value)) === ACCES.empreinte;
    bouton.disabled = false; bouton.textContent = "Entrer";
    if (!ok) {
      erreur.textContent = "Code incorrect.";
      erreur.hidden = false;
      champ.select();
      return;
    }
    try {
      if (souvenir.checked) localStorage.setItem(CLE_ACCES, ACCES.empreinte);
    } catch { /* navigation privée */ }
    verrou.remove();
    ouvrir();
  });
}

/** Verrouille à nouveau cet appareil (bouton « Se déconnecter »). */
function verrouiller() {
  try { localStorage.removeItem(CLE_ACCES); } catch { /* rien */ }
  location.reload();
}
