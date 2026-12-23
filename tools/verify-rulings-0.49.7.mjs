/**
 * Verifies Fiends & Fables Prime 0.49.7 (tools/rulings-0.49.7.mjs).
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> node tools/verify-rulings-0.49.7.mjs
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
// 0.50.4: "New codex figures" (Graham, 22 December 2026) moved the stored Development Points of 23 creatures.
// The change each took is read from that version's own table; tools/verify-categories-0.50.4.mjs checks the figures.
const LATER_0504 = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "categories-0.50.4.json"), "utf8")).creatures.map((r) => [r.name, Math.round((r.dp - r.dpBefore) * 10) / 10]));
const table = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "rulings-0.49.7.json"), "utf8")).creatures;
const { TEMPLATE_DP } = await import("../scripts/template-dp-data.mjs");

check("294 creatures", actors.length === 294, String(actors.length));
check("34 creatures corrected", table.length === 34, String(table.length));
const withLifeSense = actors.filter((a) => a.items.some((i) => /^Life Sense\b/i.test(i.name)));
check("27 creatures have Life Sense, and all 27 are corrected", withLifeSense.length === 27 && withLifeSense.every((a) => table.some((r) => r.id === a._id && r.lifeSense)), String(withLifeSense.length));
check("12 creatures have a sense printed at a Primary range", table.filter((r) => r.primaryRange).length === 12);
check("two of them at the full Primary range (+2)", table.filter((r) => r.primaryRange === 2).map((r) => r.name).join() === "Wraith,Zombie, Human");
for (const row of table) check(`${row.name}: the change is -5 for Life Sense plus the range`, Math.round((row.dp - row.dpBefore) * 10) / 10 === (row.lifeSense ? -5 : 0) + row.primaryRange, String(row.dp - row.dpBefore));
check("only Shade Walker changes Effective Level", table.filter((r) => r.effectiveLevel !== r.effectiveLevelBefore).map((r) => `${r.name} ${r.effectiveLevelBefore}>${r.effectiveLevel}`).join() === "Shade Walker 19>18");
for (const row of table) {
  const actor = actors.find((a) => a._id === row.id);
  check(`${row.name}: found by its id`, actor?.name === row.name);
  const now = Math.round((row.dp + (LATER_0504[row.name] ?? 0)) * 10) / 10;
  check(`${row.name}: ${now} DP stored and recorded`, Number(actor?.system.gm.dp) === now && actor?.flags[MODULE].codex.dp === now);
  check(`${row.name}: Effective Level ${row.effectiveLevel} stored and recorded`, actor && elOf(actor) === row.effectiveLevel && actor.flags[MODULE].codex.effectiveLevel === row.effectiveLevel);
  check(`${row.name}: the ruling is recorded`, /further rulings of 28 November 2026/.test(actor?.flags[MODULE].codex.rulings0497 ?? ""));
}
// Templates: Life Sense is 3 DP, and the four that grant it are 5 less.
const reference = Object.fromEntries(Object.entries(TEMPLATE_DP).map(([k, t]) => [k, t.reference]));
check("template totals", JSON.stringify(reference) === JSON.stringify({ ghost: 145.5, lich: 142, werebat: 69, werebear: 77.5, wereboar: 49, werecat: 67.5, wererat: 51.5, wereraven: 78.5, werewolf: 52.5, mournkin: 22, skeleton: 69.5, vampire: 243.5, zombie: 36 }), JSON.stringify(reference));
for (const [key, t] of Object.entries(TEMPLATE_DP)) {
  check(`${key}: the total is the sum of its rows`, Math.abs(t.rows.reduce((s, r) => s + r.dp, 0) - t.reference) < 1e-9);
  check(`${key}: Life Sense, where granted, is 3`, t.rows.filter((r) => r.label === "Life Sense").every((r) => r.dp === 3));
}
for (const actor of actors) {
  const gm = actor.system.gm;
  check(`${actor.name}: stored Effective Level follows Chapter 9`, chapterNine(Number(gm.dp), Number(actor.system.identity.level)).effectiveLevel === elOf(actor));
  check(`${actor.name}: stored DP equals its record`, Number(gm.dp) === Number(actor.flags[MODULE].codex.dp));
  check(`${actor.name}: recorded Effective Level equals the stored one`, actor.flags[MODULE].codex.effectiveLevel === elOf(actor));
}
// Nothing but the figures moved.
const named = (creature, re) => actors.find((a) => a.name === creature)?.items.some((i) => re.test(i.name));
check("Wraith still has Life Sense (150 ft.)", named("Wraith", /^Life Sense \(150 ft\.\)$/));
check("Bugbear still has Scent (55 ft.)", named("Bugbear", /^Scent \(55 ft\.\)$/));
check("Gorgon still has Scent (30 ft.)", named("Gorgon", /^Scent \(30 ft\.\)$/));

console.log(`${pass} passed, ${failures.length} failed`);
for (const f of failures) console.log(`FAIL ${f}`);
process.exit(failures.length ? 1 : 0);
