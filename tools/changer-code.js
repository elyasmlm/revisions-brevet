/*
 * Génère les valeurs de js/auth.js pour un nouveau code d'accès.
 * Usage : node tools/changer-code.js   (le code est demandé au clavier, il n'est enregistré nulle part)
 */
const crypto = require("crypto");
const rl = require("readline").createInterface({ input: process.stdin, output: process.stdout });
rl.question("Nouveau code d'accès : ", (code) => {
  rl.close();
  if (!code) return console.error("Code vide.");
  const sel = crypto.randomBytes(16);
  const iterations = 310000;
  const empreinte = crypto.pbkdf2Sync(code, sel, iterations, 32, "sha256").toString("hex");
  console.log("\nRemplace l'objet ACCES dans js/auth.js par :\n");
  console.log(`const ACCES = {\n  sel: "${sel.toString("hex")}",\n  iterations: ${iterations},\n  empreinte: "${empreinte}"\n};`);
});
