/**
 * Verifies Fiends & Fables Prime 0.47.2 (tools/codex-el-0.47.2.mjs).
 *
 *   node tools/verify-codex-el-0.47.2.mjs [<path to a 0.46.2 packs/creatures folder>]
 *
 * 1. Every creature's stored EL, DP, EL 0 marker and audit record match the table.
 * 2. Each Codex EL in the table is reproduced here from its DP by Chapter 9:
 *    percentage of 250, XPM band, floor(level x (1 + XPM)), minimum 0.
 * 3. With a 0.46.2 pack given: nothing else in the pack changed — same keys,
 *    and every row identical once the written fields are set aside.
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw } from "./lib/packs.mjs";
import { codexFlag } from "./codex-el-0.47.2.mjs";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SCOPE = "fiends-and-fables-prime";
const TABLE = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "codex-el-0.47.2.json"), "utf8"));
const fails = []; const ok = (cond, text) => { if (!cond) fails.push(text); };
function chapter9(dp, level) { const n = BigInt(Math.round(dp * 1000)), d = 250000n; const ceil = (a, b) => (a + b - 1n) / b; let s = 0n;
  if (n * 100n > 110n * d) s = ceil(n * 100n - 110n * d, 20n * d); else if (n * 100n < 90n * d) s = -ceil(90n * d - n * 100n, 20n * d);
  if (s < -5n) s = -5n; return Math.max(0, Number(BigInt(level) * (10n + s) / 10n)); }
// SUPERSEDED BY A LATER VERSION. A creature whose content changed after 0.47.2
// has a new DP figure and audit record; the later version's own verifier checks
// them. Its level, Effective Level and EL 0 marker are still checked here.
//   Human Ghost: 0.49.1 added Wail of the Departed (303.5 to 312.5 DP; EL still 5). tools/verify-grants-0.49.1.mjs
//   Ankheg, Queen: 0.49.2 gave it Inner Reserve's HP (222.8 to 224.6 DP; EL still 8). tools/verify-inner-reserve-0.49.2.mjs
//   0.49.4 corrected the audit on 20 creatures (DP on all, Effective Level on nine). tools/verify-audit-corrections-0.49.4.mjs
const CORRECTED_0494 = new Set(["Forest Troll", "Gondathel", "Magnuslamnia", "Nettlehide", "Nightmare", "Nightmare Lord", "Noxmortis", "Nubifor", "Pyraquenil", "Rumellor", "Salamaxis", "Shade Wraith", "Shambler", "Shark", "Somnichan", "Storm Crow", "Storm Giant Shaman", "Wraith", "Wysp", "Yulussil"]);
//   0.49.5 prices constant innate spells as constant on 38 creatures (DP only). tools/verify-placeholders-0.49.5.mjs
const CONSTANT_0495 = new Set(["Archangel", "Aroch", "Avoral", "Balor", "Blink Dog", "Blink Dog, Alpha", "Dracoral", "Draeglir Vyair", "Dryad", "Eclipse", "Feloral", "Forest Troll", "Jann", "Khavar", "Luporal", "Marilith", "Morndulir Soldier", "Mortivor", "Nettlehide", "Nimblespring", "Nocturnus", "Noxmortis", "Nubifor", "Phasmus", "Phoenix", "Pyroral", "Queldor", "Reaver", "Seraphim", "Somnichan", "Soul Shade", "Storm Giant", "Storm Giant Shaman", "Tenebrax", "Thel", "Vampire", "Violith", "Wrathmorta"]);
// 0.49.6: rulings of 28 November 2026 (natural-attack size cap, sense ranges).
const RULINGS_0496 = new Set(["Bat Swarm", "Blightborn", "Boar", "Bulette", "Dread Shadow", "Ghast", "Ghoul", "Giant Bat", "Human Ghost", "Kothorn", "Kraken", "Mortivor", "Mournkin", "Nocturnus", "Noxmortis", "Queldor", "Reaver", "Roc", "Shade Wing", "Shadow", "Skeleton Warrior", "Somnichan", "Soul Shade", "Werebat", "Wight"]);
// 0.49.7: further rulings of 28 November 2026 (Life Sense 3 DP, senses at a Primary range).
const RULINGS_0497 = new Set(["Banshee", "Banshee Dirge Singer", "Bugbear", "Bugbear Soldier", "Cave Bear", "Dread Shadow", "Ghast", "Ghoul", "Grizzly Bear", "Human Ghost", "Magnuslamnia", "Mortivor", "Mournkin", "Nocturnus", "Noxmortis", "Polar Bear", "Queldor", "Reaver", "River Troll", "Shade Stalker", "Shade Walker", "Shade Wing", "Shade Wraith", "Shadow", "Skeleton Champion", "Skeleton Warrior", "Soul Shade", "Spectre", "Tenebrax", "Violith", "Wight", "Wraith", "Wrathmorta", "Zombie, Human"]);
// 0.50.4: "New codex figures" (Graham, 22 December 2026): 23 creatures, read from that version's own table. tools/verify-categories-0.50.4.mjs
const CATEGORIES_0504 = new Map(JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "categories-0.50.4.json"), "utf8")).creatures.map((r) => [r.name, r]));
// 0.50.8: a built-in Initiative bonus counts (28 December 2026): 12 creatures. tools/verify-initiative-0.50.8.mjs
const INITIATIVE_0508 = new Map(JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "initiative-0.50.8.json"), "utf8")).creatures.map((r) => [r.name, r]));
const SUPERSEDED = new Set(["Human Ghost", "Ankheg, Queen", ...CORRECTED_0494, ...CONSTANT_0495, ...RULINGS_0496, ...RULINGS_0497, ...CATEGORIES_0504.keys(), ...INITIATIVE_0508.keys()]);
const rows = await readRaw(path.join(ROOT, "packs", "creatures"));
let actors = 0, firm = 0;
for (const [k, a] of rows) { if (!k.startsWith("!actors!")) continue; actors++; const row = TABLE[a._id];
  ok(!!row, `${a.name}: not in the table`); if (!row) continue;
  ok(Number(a.system.identity.level) === row.level, `${a.name}: level ${a.system.identity.level} is not the audited ${row.level}`);
  ok(CORRECTED_0494.has(a.name) || a.name === "Roc" /* EL 16 to 15 in 0.49.6 */ || a.name === "Shade Walker" /* EL 19 to 18 in 0.49.7 */ || (CATEGORIES_0504.get(a.name)?.effectiveLevelBefore === row.el && CATEGORIES_0504.get(a.name).effectiveLevel === a.system.gm.challenge) /* Oceanidh Hunter 5 to 4, Glimmerwick 1 to 2 in 0.50.4 */ || INITIATIVE_0508.get(a.name)?.effectiveLevel === a.system.gm.challenge /* Cold Dragon, Sovereign 25 to 27 in 0.50.8 */ || a.system.gm.challenge === row.el, `${a.name}: stored EL ${a.system.gm.challenge}, expected ${row.el}`);
  ok(SUPERSEDED.has(a.name) || a.system.gm.dp === (row.firm ? row.dp : 0), `${a.name}: stored DP ${a.system.gm.dp}`);
  ok((a.system.gm.challengeZero === true) === (row.el === 0) && (row.el === 0 || !("challengeZero" in a.system.gm)), `${a.name}: EL 0 marker ${a.system.gm.challengeZero} at EL ${row.el}`);
  ok(SUPERSEDED.has(a.name) || JSON.stringify(a.flags?.[SCOPE]?.codex) === JSON.stringify(codexFlag(row)), `${a.name}: audit record differs`);
  ok(chapter9(row.dp, row.level) === row.codexEL, `${a.name}: Chapter 9 gives ${chapter9(row.dp, row.level)} from ${row.dp} DP, table says ${row.codexEL}`);
  ok(chapter9(row.dpLow, row.level) === row.elLow && chapter9(row.dpHigh, row.level) === row.elHigh, `${a.name}: range ELs do not follow from the DP range`);
  ok(row.firm === (row.elLow === row.elHigh && row.elLow === row.codexEL), `${a.name}: firm flag inconsistent`);
  if (row.firm) { firm++; ok(row.el === row.codexEL, `${a.name}: firm but not at its Codex EL`); } else ok(row.el === row.printedEL, `${a.name}: provisional but not at its printed EL`);
  const printed = a.flags?.[SCOPE]?.published?.effectiveLevel ?? a.flags?.[SCOPE]?.published?.el; ok(Number(printed) === row.printedEL, `${a.name}: recorded published EL ${printed}, table ${row.printedEL}`); }
ok(actors === 294 && Object.keys(TABLE).length === 294, `expected 294 creatures, found ${actors} in the pack and ${Object.keys(TABLE).length} in the table`);
if (process.argv[2]) { const old = await readRaw(process.argv[2]); let touched = 0;
  ok(old.size === rows.size, `row count ${old.size} → ${rows.size}`);
  const strip = (v) => { const c = structuredClone(v); if (c?.system?.gm) { delete c.system.gm.challenge; delete c.system.gm.dp; delete c.system.gm.challengeZero; } if (c?.flags?.[SCOPE]) { delete c.flags[SCOPE].codex; if (c.name === "Flame Drake" && c.flags[SCOPE].published) delete c.flags[SCOPE].published.effectiveLevel; } return JSON.stringify(c); };
  for (const [k, v] of rows) { const o = old.get(k); if (o === undefined) { fails.push(`new row ${k}`); continue; }
    if (JSON.stringify(o) !== JSON.stringify(v)) { touched++; ok(k.startsWith("!actors!") && strip(o) === strip(v), `${k} (${v.name}): changed outside the EL, DP, EL 0 marker and audit fields`); } }
  console.log(`Compared with 0.46.2: ${touched} actor rows differ, each only in the EL, DP, EL 0 marker and audit fields; ${rows.size - touched} rows identical.`); }
console.log(fails.length ? `FAILED (${fails.length}):\n` + fails.slice(0, 40).join("\n") : `PASS: ${actors} creatures; ${firm} at a firm Codex EL, ${actors - firm} at their printed EL.`);
process.exit(fails.length ? 1 : 0);
