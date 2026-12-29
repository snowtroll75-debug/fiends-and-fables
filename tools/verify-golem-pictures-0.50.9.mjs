/**
 * Fiends & Fables Prime 0.50.9 — verify that no document names
 * icons/svg/golem.svg (Foundry does not have it), and that each golem race and
 * heritage, in its pack and on the five golem creatures, shows a portrait this
 * module ships. Exits non-zero on the first difference.
 *
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> node tools/verify-golem-pictures-0.50.9.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw } from "./lib/packs.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const fail = (m) => { console.error(`FAIL ${m}`); process.exit(1); };
const seen = [];
for (const pack of fs.readdirSync(path.join(ROOT, "packs"))) {
  for (const [key, doc] of await readRaw(path.join(ROOT, "packs", pack))) {
    if (JSON.stringify(doc).includes("icons/svg/golem.svg")) fail(`${pack} ${key} (${doc.name}) names the missing picture`);
    const race = doc.type === "race" && doc.name === "Golem";
    if (!race && !(doc.type === "heritage" && /^(Clay|Flesh|Iron|Stone) Golem$/.test(doc.name))) continue;
    const want = `assets/creatures/${race ? "Stone Golem" : doc.name}.png`;
    if (doc.img !== `modules/fiends-and-fables-prime/${want}`) fail(`${pack} ${key} (${doc.name}) shows ${doc.img}`);
    if (!fs.existsSync(path.join(ROOT, want))) fail(`${want} is not shipped`);
    seen.push(pack);
  }
}
const count = (pack) => seen.filter((p) => p === pack).length;
if (count("races") !== 1 || count("heritages") !== 4 || count("creatures") !== 9) fail(`found ${count("races")} race, ${count("heritages")} heritages and ${count("creatures")} on creatures; expected 1, 4 and 9`);
console.log("verify-golem-pictures-0.50.9: the Golem race, four heritages and nine copies on creatures show a portrait this module ships");
