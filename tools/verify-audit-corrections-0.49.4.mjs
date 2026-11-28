/**
 * Fiends & Fables Prime 0.49.4 — verifier for tools/audit-corrections-0.49.4.mjs.
 *
 *   node tools/verify-audit-corrections-0.49.4.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw, assemble } from "./lib/packs.mjs";
import { chapterNine } from "../scripts/effective-level.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const MODULE = "fiends-and-fables-prime";
let pass = 0; const failures = [];
const check = (label, ok, detail = "") => { if (ok) pass++; else failures.push(`${label}${detail ? `: ${detail}` : ""}`); };
const creatures = assemble(await readRaw(path.join(ROOT, "packs", "creatures"))).top.filter((t) => t.kind === "actors").map((t) => t.doc);
const table = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "audit-corrections-0.49.4.json"), "utf8")).creatures;
const by = (name) => creatures.find((c) => c.name === name);
const LATER_0497 = {"Banshee": -4, "Banshee Dirge Singer": -4, "Bugbear": 1.0, "Bugbear Soldier": 1, "Cave Bear": 1.0, "Dread Shadow": -5, "Ghast": -5.0, "Ghoul": -5.0, "Grizzly Bear": 1.0, "Human Ghost": -5.0, "Magnuslamnia": 1, "Mortivor": -5, "Mournkin": -5.0, "Nocturnus": -5, "Noxmortis": -5.0, "Polar Bear": 1.0, "Queldor": -5, "Reaver": -5, "River Troll": 1.0, "Shade Stalker": -5, "Shade Walker": -5, "Shade Wing": -5, "Shade Wraith": -5, "Shadow": -5, "Skeleton Champion": -5.0, "Skeleton Warrior": -5.0, "Soul Shade": -5, "Spectre": -5, "Tenebrax": -5.0, "Violith": -5, "Wight": -5.0, "Wraith": -3.0, "Wrathmorta": -4.0, "Zombie, Human": -3}; // further rulings of 28 November 2026
const LATER_0496 = {"Bat Swarm": 1, "Blightborn": 1.0, "Boar": 1, "Bulette": 1, "Dread Shadow": 1, "Ghast": 1.0, "Ghoul": 1.0, "Giant Bat": 1, "Human Ghost": 1.0, "Kothorn": 1, "Kraken": -1, "Mortivor": 1, "Mournkin": 1.0, "Nocturnus": 1, "Noxmortis": 1.0, "Queldor": 1, "Reaver": 1, "Roc": -2.0, "Shade Wing": 1, "Shadow": 1, "Skeleton Warrior": 1.0, "Somnichan": -1.0, "Soul Shade": 1, "Werebat": 1.0, "Wight": 1.0}; // rulings of 28 November 2026
const LATER_0495 = {"Forest Troll": 2, "Nettlehide": 4, "Noxmortis": 2.0, "Nubifor": 2, "Somnichan": 2.0, "Storm Giant Shaman": 2};
check("294 creatures", creatures.length === 294);
check("20 corrected creatures", table.length === 20, String(table.length));

for (const [name, [cantrips, spells]] of Object.entries({ "Shade Wraith": [2, 20], "Noxmortis": [4, 22], "Salamaxis": [2, 9] })) {
  const cards = by(name).items.filter((i) => i.type === "ability" && /repertoire/i.test(i.name));
  check(`${name}: one repertoire card`, cards.length === 1);
  check(`${name}: ${cantrips} cantrips and ${spells} spells recorded`, cards[0]?.flags?.[MODULE]?.learnedCantrips === cantrips && cards[0]?.flags?.[MODULE]?.learnedSpells === spells
    && new RegExp(`${cantrips} cantrips and ${spells} additional spells`).test(cards[0]?.system?.description ?? ""));
}
const y = by("Yulussil"); const ys = y.items.filter((i) => i.type === "spell");
check("Yulussil: 31 class spells", ys.filter((s) => s.system.innate === false).length === 31);
check("Yulussil: 4 class cantrips and 27 spells of PP 2 to 16", ys.filter((s) => s.system.innate === false && Number(s.system.ppCost) === 0).length === 4
  && ys.filter((s) => s.system.innate === false && Number(s.system.ppCost) >= 2 && Number(s.system.ppCost) <= 16).length === 27);
const innate = Object.fromEntries(ys.filter((s) => s.system.innate === true).map((s) => [s.name, s]));
check("Yulussil: its four innate spells", Object.keys(innate).sort().join("; ") === "Conjure Elemental; Shadow Blast; Solid Fog; True Seeing");
check("Yulussil: True Seeing constant, Conjure Elemental at will, the other two Focus", innate["True Seeing"]?.system.usesPerDay === "constant" && innate["Conjure Elemental"]?.system.usesPerDay === "at will"
  && ["Shadow Blast", "Solid Fog"].every((n) => /\bFocus\b/.test(innate[n]?.system.traits ?? "") && innate[n]?.flags?.[MODULE]?.sourceUsage === "focus"));
check("Yulussil: printed PP (14, 10, 8, 4)", [["True Seeing", 14], ["Shadow Blast", 10], ["Solid Fog", 8], ["Conjure Elemental", 4]].every(([n, pp]) => Number(innate[n]?.system.ppCost) === pp));
check("Yulussil: printed innate DC 35 (+25)", Object.values(innate).every((s) => s.flags?.["trg-prime"]?.innatePrinted?.dc === 35 && s.flags["trg-prime"].innatePrinted.attack === 25));
check("Yulussil: every spell is the core's item", ys.every((s) => /^Compendium\.trg-prime\.spells\.Item\./.test(s._stats?.compendiumSource ?? "")));
check("Yulussil: no spell twice", new Set(ys.map((s) => s.name)).size === ys.length);
for (const [name, dr] of Object.entries({ Shark: 1, Magnuslamnia: 6, Shambler: 6 })) check(`${name}: printed DR ${dr} recorded`, by(name).flags[MODULE].published.dr === dr);

for (const row of table) {
  const actor = creatures.find((c) => c._id === row.id);
  check(`${row.name}: found by id`, actor?.name === row.name);
  if (!actor) continue;
  // 0.49.5 adds 2 to 4 DP to six of these for constant innate spells (tools/verify-placeholders-0.49.5.mjs).
  const later = (LATER_0495[row.name] ?? 0) + (LATER_0496[row.name] ?? 0) + (LATER_0497[row.name] ?? 0);
  check(`${row.name}: ${row.dp + later} DP stored and recorded`, Number(actor.system.gm.dp) === row.dp + later && actor.flags[MODULE].codex.dp === row.dp + later);
  check(`${row.name}: Effective Level ${row.effectiveLevel} stored and recorded`, Number(actor.system.gm.challenge) === row.effectiveLevel && actor.flags[MODULE].codex.effectiveLevel === row.effectiveLevel);
  check(`${row.name}: Chapter 9 gives that Effective Level`, chapterNine(row.dp + later, Number(actor.system.identity.level)).effectiveLevel === row.effectiveLevel);
  check(`${row.name}: the correction is recorded`, actor.flags[MODULE].codex.corrected === "0.49.4" && !!actor.flags[MODULE].codex.correction);
}
const changedEL = table.filter((r) => r.effectiveLevel !== r.effectiveLevelBefore).map((r) => `${r.name} ${r.effectiveLevelBefore}>${r.effectiveLevel}`).sort().join("; ");
check("nine Effective Levels change", changedEL === "Nightmare 9>8; Nightmare Lord 16>15; Noxmortis 28>30; Salamaxis 10>11; Shade Wraith 28>30; Somnichan 38>36; Storm Crow 13>14; Storm Giant Shaman 21>23; Yulussil 30>34", changedEL);
for (const actor of creatures) {
  const gm = actor.system?.gm ?? {};
  const el = Number(gm.challenge) > 0 ? Number(gm.challenge) : gm.challengeZero === true ? 0 : Number(actor.system.identity.level);
  check(`${actor.name}: stored Effective Level follows Chapter 9`, chapterNine(Number(gm.dp), Number(actor.system.identity.level)).effectiveLevel === el);
  check(`${actor.name}: stored DP equals its record`, Number(gm.dp) === Number(actor.flags[MODULE].codex.dp));
  const ids = actor.items.map((i) => i._id);
  check(`${actor.name}: item ids unique and 16 characters`, new Set(ids).size === ids.length && ids.every((id) => /^[A-Za-z0-9]{16}$/.test(id)));
}
console.log(`${pass} checks passed, ${failures.length} failed.`);
if (failures.length) { console.log(failures.join("\n")); process.exit(1); }
