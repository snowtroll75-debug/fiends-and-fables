/**
 * Fiends & Fables Prime 0.50.9 — verify that no document names one of the five
 * missing files, that every portrait of this module's own is shipped, and that
 * the documents corrected show the picture decided. With TRG_PRIME_ROOT set,
 * every TRG Prime picture named is looked for there too. Exits non-zero on the
 * first difference.
 *
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> [TRG_PRIME_ROOT=<system>] node tools/verify-pictures-0.50.9.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw } from "./lib/packs.mjs";
import { MISSING, PICTURES } from "./data/pictures-0.50.9.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CORE = process.env.TRG_PRIME_ROOT;
const fail = (m) => { console.error(`FAIL ${m}`); process.exit(1); };
const OWN = "modules/fiends-and-fables-prime/";
const SYSTEM = "systems/trg-prime/";
let shown = 0;
for (const pack of fs.readdirSync(path.join(ROOT, "packs"))) {
  for (const [key, doc] of await readRaw(path.join(ROOT, "packs", pack))) {
    const text = JSON.stringify(doc);
    for (const m of MISSING) if (text.includes(m)) fail(`${pack} ${key} (${doc.name}) names ${m}`);
    const img = String(doc.img ?? "");
    if (img.startsWith(OWN) && !fs.existsSync(path.join(ROOT, img.slice(OWN.length)))) fail(`${pack} ${key} (${doc.name}): ${img} is not shipped`);
    if (CORE && img.startsWith(SYSTEM) && !fs.existsSync(path.join(CORE, img.slice(SYSTEM.length)))) fail(`${pack} ${key} (${doc.name}): TRG Prime has no ${img}`);
    if (PICTURES[doc.type]?.[doc.name] === img) shown += 1;
  }
}
if (shown < 306) fail(`${shown} documents show the picture decided; 306 were corrected`);
console.log(`verify-pictures-0.50.9: no missing picture is named; ${shown} documents show the picture decided`);
