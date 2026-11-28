/**
 * Fiends & Fables Prime 0.49.2 — verifier for tools/inner-reserve-0.49.2.mjs.
 *
 *   node tools/verify-inner-reserve-0.49.2.mjs
 */
import path from "node:path";
import { readRaw, assemble } from "./lib/packs.mjs";
import { chapterNine } from "../scripts/effective-level.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const MODULE = "fiends-and-fables-prime";
let pass = 0; const failures = [];
const check = (label, ok, detail = "") => { if (ok) pass++; else failures.push(`${label}${detail ? `: ${detail}` : ""}`); };
const creatures = assemble(await readRaw(path.join(ROOT, "packs", "creatures"))).top.filter((t) => t.kind === "actors").map((t) => t.doc);
check("294 creatures", creatures.length === 294);
const withFeat = creatures.filter((c) => c.items.some((i) => i.type === "feat" && i.name === "Inner Reserve"));
check("four creatures have Inner Reserve", withFeat.map((c) => c.name).sort().join("; ") === "Ankheg, Queen; Avoral; Gondathel; Mammoth", withFeat.map((c) => c.name).join("; "));
for (const actor of creatures) {
  const record = actor.flags?.["trg-prime"]?.innerReserveHPGranted;
  const has = withFeat.includes(actor);
  check(`${actor.name}: an Inner Reserve record only with the feat`, has === (record !== undefined));
  if (!has) continue;
  const level = Number(actor.system.identity.level);
  check(`${actor.name}: the record equals its level`, record === level, `${record}`);
  check(`${actor.name}: Max HP (misc) holds the grant`, Number(actor.system.resources.hp.other) === level, `${actor.system.resources.hp.other}`);
  check(`${actor.name}: stored HP is the published HP`, actor.system.resources.hp.max === actor.flags[MODULE].published.hp && actor.system.resources.hp.value === actor.flags[MODULE].published.hp);
}
const expected = { "Avoral": 189, "Gondathel": 279, "Mammoth": 291, "Ankheg, Queen": 249 };
for (const [name, hp] of Object.entries(expected)) check(`${name}: published HP ${hp}`, creatures.find((c) => c.name === name).flags[MODULE].published.hp === hp);
const queen = creatures.find((c) => c.name === "Ankheg, Queen");
check("Ankheg Queen keeps the book's 240 as hpBook", queen.flags[MODULE].published.hpBook === 240);
check("Ankheg Queen 224.6 DP on the actor and in its record", Number(queen.system.gm.dp) === 224.6 && queen.flags[MODULE].codex.dp === 224.6);
check("Ankheg Queen Effective Level 8 by Chapter 9", chapterNine(224.6, 9).effectiveLevel === 8 && Number(queen.system.gm.challenge) === 8 && queen.flags[MODULE].codex.effectiveLevel === 8);
for (const actor of creatures) {
  const gm = actor.system?.gm ?? {};
  if (!(Number(gm.dp) > 0)) continue;
  const el = Number(gm.challenge) > 0 ? Number(gm.challenge) : gm.challengeZero === true ? 0 : Number(actor.system.identity.level);
  check(`${actor.name}: stored Effective Level follows Chapter 9`, chapterNine(Number(gm.dp), Number(actor.system.identity.level)).effectiveLevel === el);
  check(`${actor.name}: stored DP equals its record`, Number(gm.dp) === Number(actor.flags[MODULE].codex.dp));
}
console.log(`${pass} checks passed, ${failures.length} failed.`);
if (failures.length) { console.log(failures.join("\n")); process.exit(1); }
