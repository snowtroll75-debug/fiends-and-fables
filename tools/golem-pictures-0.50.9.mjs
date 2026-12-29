/**
 * Fiends & Fables Prime 0.50.9 — the golems' race and heritages, and the copies
 * the five golem creatures carry, named icons/svg/golem.svg, which Foundry does
 * not have, so each showed a broken picture. Each heritage now shows its own
 * golem's portrait; the Golem race shows the Stone Golem's. Graham, 29 December
 * 2026. Nothing but `img` changes. Idempotent.
 *
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> node tools/golem-pictures-0.50.9.mjs [--check]
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw, writeRaw } from "./lib/packs.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHECK = process.argv.includes("--check");
const MISSING = "icons/svg/golem.svg";
const PORTRAIT = (name) => `modules/fiends-and-fables-prime/assets/creatures/${name}.png`;
const PICTURES = Object.freeze({
  "race:Golem": PORTRAIT("Stone Golem"),
  "heritage:Clay Golem": PORTRAIT("Clay Golem"),
  "heritage:Flesh Golem": PORTRAIT("Flesh Golem"),
  "heritage:Iron Golem": PORTRAIT("Iron Golem"),
  "heritage:Stone Golem": PORTRAIT("Stone Golem")
});

let total = 0;
for (const pack of ["races", "heritages", "creatures"]) {
  const dir = path.join(ROOT, "packs", pack);
  const rows = await readRaw(dir);
  let changed = 0;
  for (const [key, doc] of rows) {
    if (doc?.img !== MISSING) continue;
    const img = PICTURES[`${doc.type}:${doc.name}`];
    if (!img) throw new Error(`${pack} ${key}: no picture decided for the ${doc.type} "${doc.name}"`);
    if (!fs.existsSync(path.join(ROOT, img.replace("modules/fiends-and-fables-prime/", "")))) throw new Error(`${img}: not shipped`);
    doc.img = img;
    changed += 1;
  }
  console.log(`${pack}: ${changed} pictures`);
  total += changed;
  if (changed && !CHECK) await writeRaw(dir, rows);
}
if (CHECK && total) process.exit(1);
