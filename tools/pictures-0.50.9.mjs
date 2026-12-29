/**
 * Fiends & Fables Prime 0.50.9 — pictures that do not load. Documents named
 * five files neither Foundry nor TRG Prime has; each takes the picture decided
 * for it in tools/data/pictures-0.50.9.mjs. Graham, 29 December 2026. Nothing
 * but `img` changes. Idempotent.
 *
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> node tools/pictures-0.50.9.mjs [--check]
 */
import path from "node:path";
import { readRaw, writeRaw } from "./lib/packs.mjs";
import { MISSING, PICTURES } from "./data/pictures-0.50.9.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHECK = process.argv.includes("--check");

let total = 0;
for (const pack of ["races", "heritages", "creatures"]) {
  const dir = path.join(ROOT, "packs", pack);
  const rows = await readRaw(dir);
  let changed = 0;
  for (const [key, doc] of rows) {
    if (!MISSING.includes(doc?.img)) continue;
    const img = PICTURES[doc.type]?.[doc.name];
    if (!img) throw new Error(`${pack} ${key}: no picture decided for the ${doc.type} "${doc.name}"`);
    doc.img = img;
    changed += 1;
  }
  console.log(`${pack}: ${changed} pictures`);
  total += changed;
  if (changed && !CHECK) await writeRaw(dir, rows);
}
if (CHECK && total) process.exit(1);
