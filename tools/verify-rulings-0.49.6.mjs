/**
 * Verifies Fiends & Fables Prime 0.49.6 (tools/rulings-0.49.6.mjs).
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> node tools/verify-rulings-0.49.6.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw, assemble } from "./lib/packs.mjs";
import { chapterNine } from "../scripts/effective-level.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const MODULE = "fiends-and-fables-prime";
let pass = 0; const failures = [];
const check = (label, ok, detail = "") => { if (ok) pass++; else failures.push(`${label}${detail ? `: ${detail}` : ""}`); };

const { top } = assemble(await readRaw(path.join(ROOT, "packs", "creatures")));
const actors = top.filter((t) => t.kind === "actors").map((t) => t.doc);
const elOf = (a) => { const gm = a.system.gm; return Number(gm.challenge) > 0 ? Number(gm.challenge) : gm.challengeZero === true ? 0 : Number(a.system.identity.level); };
const LATER_0497 = {"Banshee": -4, "Banshee Dirge Singer": -4, "Bugbear": 1.0, "Bugbear Soldier": 1, "Cave Bear": 1.0, "Dread Shadow": -5, "Ghast": -5.0, "Ghoul": -5.0, "Grizzly Bear": 1.0, "Human Ghost": -5.0, "Magnuslamnia": 1, "Mortivor": -5, "Mournkin": -5.0, "Nocturnus": -5, "Noxmortis": -5.0, "Polar Bear": 1.0, "Queldor": -5, "Reaver": -5, "River Troll": 1.0, "Shade Stalker": -5, "Shade Walker": -5, "Shade Wing": -5, "Shade Wraith": -5, "Shadow": -5, "Skeleton Champion": -5.0, "Skeleton Warrior": -5.0, "Soul Shade": -5, "Spectre": -5, "Tenebrax": -5.0, "Violith": -5, "Wight": -5.0, "Wraith": -3.0, "Wrathmorta": -4.0, "Zombie, Human": -3}; // further rulings of 28 November 2026 (0.49.7)
// 0.50.4: "New codex figures" (Graham, 22 December 2026) moved the stored Development Points of 23 creatures.
// The change each took is read from that version's own table; tools/verify-categories-0.50.4.mjs checks the figures.
const LATER_0504 = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "categories-0.50.4.json"), "utf8")).creatures.map((r) => [r.name, Math.round((r.dp - r.dpBefore) * 10) / 10]));
const table = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "rulings-0.49.6.json"), "utf8")).creatures;

check("294 creatures", actors.length === 294, String(actors.length));
check("25 creatures corrected", table.length === 25, String(table.length));
check("22 rise by 1 DP (a sense at double range)", table.filter((r) => r.dp - r.dpBefore === 1 && /double the normal range/.test(r.reason)).length === 22);
check("3 fall for the natural-attack size cap", table.filter((r) => r.dp < r.dpBefore && /at colossal/.test(r.reason)).map((r) => r.name).join() === "Kraken,Roc,Somnichan");
check("only Roc changes Effective Level", table.filter((r) => r.effectiveLevel !== r.effectiveLevelBefore).map((r) => `${r.name} ${r.effectiveLevelBefore}>${r.effectiveLevel}`).join() === "Roc 16>15");
for (const row of table) {
  const actor = actors.find((a) => a._id === row.id);
  check(`${row.name}: found by its id`, actor?.name === row.name);
  const now = Math.round((row.dp + (LATER_0497[row.name] ?? 0) + (LATER_0504[row.name] ?? 0)) * 10) / 10;
  check(`${row.name}: ${now} DP stored and recorded`, Number(actor?.system.gm.dp) === now && actor?.flags[MODULE].codex.dp === now);
  check(`${row.name}: Effective Level ${row.effectiveLevel} stored and recorded`, actor && elOf(actor) === row.effectiveLevel && actor.flags[MODULE].codex.effectiveLevel === row.effectiveLevel);
  check(`${row.name}: the ruling is recorded`, /rulings of 28 November 2026/.test(actor?.flags[MODULE].codex.rulings0496 ?? ""));
}
const roc = actors.find((a) => a.name === "Roc");
check("Roc: challenge is its level, XPM 0", roc.system.gm.challenge === 15 && roc.flags[MODULE].codex.xpm === 0);
for (const actor of actors) {
  const gm = actor.system.gm;
  check(`${actor.name}: stored Effective Level follows Chapter 9`, chapterNine(Number(gm.dp), Number(actor.system.identity.level)).effectiveLevel === elOf(actor));
  check(`${actor.name}: stored DP equals its record`, Number(gm.dp) === Number(actor.flags[MODULE].codex.dp));
  check(`${actor.name}: recorded Effective Level equals the stored one`, actor.flags[MODULE].codex.effectiveLevel === elOf(actor));
}
// Nothing but the figures moved: the senses and attacks the rulings read are as printed.
const named = (creature, re) => actors.find((a) => a.name === creature)?.items.some((i) => re.test(i.name));
check("Wight still has Life Sense (45 ft.)", named("Wight", /^Life Sense \(45 ft\.\)$/));
check("Boar still has Scent (70 ft.)", named("Boar", /^Scent \(70 ft\.\)$/));
check("Roc is still Colossal", roc.system.identity.size === "colossal");

console.log(`${pass} passed, ${failures.length} failed`);
for (const f of failures) console.log(`FAIL ${f}`);
process.exit(failures.length ? 1 : 0);
