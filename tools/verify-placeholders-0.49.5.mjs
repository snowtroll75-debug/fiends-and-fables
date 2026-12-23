/**
 * Fiends & Fables Prime 0.49.5 — verifier for tools/placeholders-0.49.5.mjs.
 *
 *   node tools/verify-placeholders-0.49.5.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw, assemble } from "./lib/packs.mjs";
import { chapterNine } from "../scripts/effective-level.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const MODULE = "fiends-and-fables-prime";
let pass = 0; const failures = [];
const check = (label, ok, detail = "") => { if (ok) pass++; else failures.push(`${label}${detail ? `: ${detail}` : ""}`); };
const load = async (pack) => assemble(await readRaw(path.join(ROOT, "packs", pack))).top.map((t) => t.doc);
const creatures = assemble(await readRaw(path.join(ROOT, "packs", "creatures"))).top.filter((t) => t.kind === "actors").map((t) => t.doc);
const by = (name) => creatures.find((c) => c.name === name);
const weapon = (creature, name) => by(creature).items.find((i) => i.type === "weapon" && i.name === name);
check("294 creatures", creatures.length === 294);
for (const pack of ["creatures", "abilities", "feats", "heritages", "races", "templates"]) {
  check(`${pack}: no placeholder marker left`, !/INTERIM PLACEHOLDER/i.test(JSON.stringify(pack === "creatures" ? creatures : await load(pack))));
}
// The book's attack lines (Fiends & Fables 3.0): bonus, traits, printed damage, type.
const BOOK = [["Cave Bear", "Bite", 14, "Finesse", "1d10+7 piercing"], ["Cave Bear", "Claw", 14, "Agile, Finesse", "1d8+7 slashing"],
  ["Behir", "Bite", 19, "Finesse, Magical", "2d12+7 piercing"], ["Behir", "Claw", 19, "Agile, Finesse, Magical", "2d10+7 slashing"],
  ["Bulette", "Bite", 17, "Finesse", "2d12+7 piercing"], ["Bulette", "Claw", 17, "Agile, Finesse", "2d10+7 slashing"],
  ["Blink Dog", "Bite", 7, "Finesse, Magical", "1d8+4 piercing"], ["Blink Dog, Alpha", "Bite", 11, "Finesse, Magical", "1d10+4 piercing"]];
for (const [creature, name, bonus, traits, damage] of BOOK) {
  const w = weapon(creature, name);
  check(`${creature} ${name}: printed attack +${bonus} recorded`, w?.flags?.[MODULE]?.expectedAttack === bonus);
  check(`${creature} ${name}: traits ${traits}`, w?.system?.traits === traits, w?.system?.traits);
  check(`${creature} ${name}: description quotes the book's line`, new RegExp(`\\+${bonus}, ${damage.replace("+", "\\+")}`).test(w?.system?.description ?? ""), w?.system?.description);
  check(`${creature} ${name}: damage type and die size`, w?.system?.damageType === damage.split(" ")[1] && w?.system?.damage === `1d${/d(\d+)/.exec(damage)[1]}`, `${w?.system?.damage} ${w?.system?.damageType}`);
}
const behir = by("Behir"); const text = (name) => String(behir.items.find((i) => i.name === name)?.system?.description ?? "");
check("Behir Constrict: 1 AP, 2d10+10 bludgeoning", /1 AP/.test(text("Constrict")) && /2d10\+10 bludgeoning/.test(text("Constrict")));
check("Behir Electricity Breath: 2 AP, 60-foot line, 9d6, basic Reflex", /2 AP/.test(text("Electricity Breath")) && /60-foot line/.test(text("Electricity Breath")) && /9d6/.test(text("Electricity Breath")) && /basic Reflex/.test(text("Electricity Breath")));
check("Behir Storm of Claws: 3 AP, four Claw Strikes", /3 AP/.test(text("Storm of Claws")) && /four Claw Strikes/i.test(text("Storm of Claws")));
check("Behir Monstrous Grab: +4 racial bonus to Grapple", /\+4 racial bonus/.test(text("Monstrous Grab")));
check("Behir Swallow: 1 AP", /1 AP/.test(text("Swallow")));
check("Azur: printed DR 6 recorded", by("Azur").flags[MODULE].published.dr === 6);

const LATER_0497 = {"Banshee": -4, "Banshee Dirge Singer": -4, "Bugbear": 1.0, "Bugbear Soldier": 1, "Cave Bear": 1.0, "Dread Shadow": -5, "Ghast": -5.0, "Ghoul": -5.0, "Grizzly Bear": 1.0, "Human Ghost": -5.0, "Magnuslamnia": 1, "Mortivor": -5, "Mournkin": -5.0, "Nocturnus": -5, "Noxmortis": -5.0, "Polar Bear": 1.0, "Queldor": -5, "Reaver": -5, "River Troll": 1.0, "Shade Stalker": -5, "Shade Walker": -5, "Shade Wing": -5, "Shade Wraith": -5, "Shadow": -5, "Skeleton Champion": -5.0, "Skeleton Warrior": -5.0, "Soul Shade": -5, "Spectre": -5, "Tenebrax": -5.0, "Violith": -5, "Wight": -5.0, "Wraith": -3.0, "Wrathmorta": -4.0, "Zombie, Human": -3}; // further rulings of 28 November 2026
const LATER_0496 = {"Bat Swarm": 1, "Blightborn": 1.0, "Boar": 1, "Bulette": 1, "Dread Shadow": 1, "Ghast": 1.0, "Ghoul": 1.0, "Giant Bat": 1, "Human Ghost": 1.0, "Kothorn": 1, "Kraken": -1, "Mortivor": 1, "Mournkin": 1.0, "Nocturnus": 1, "Noxmortis": 1.0, "Queldor": 1, "Reaver": 1, "Roc": -2.0, "Shade Wing": 1, "Shadow": 1, "Skeleton Warrior": 1.0, "Somnichan": -1.0, "Soul Shade": 1, "Werebat": 1.0, "Wight": 1.0}; // rulings of 28 November 2026
// 0.50.4: "New codex figures" (Graham, 22 December 2026) moved the stored Development Points of 23 creatures.
// The change each took is read from that version's own table; tools/verify-categories-0.50.4.mjs checks the figures.
const LATER_0504 = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "categories-0.50.4.json"), "utf8")).creatures.map((r) => [r.name, Math.round((r.dp - r.dpBefore) * 10) / 10]));
const table = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "constant-spells-0.49.5.json"), "utf8")).creatures;
check("38 creatures with a constant innate spell", table.length === 38, String(table.length));
for (const row of table) {
  const actor = creatures.find((c) => c._id === row.id);
  const now = Math.round((row.dp + (LATER_0496[row.name] ?? 0) + (LATER_0497[row.name] ?? 0) + (LATER_0504[row.name] ?? 0)) * 10) / 10;
  check(`${row.name}: ${now} DP stored and recorded`, Number(actor?.system.gm.dp) === now && actor?.flags[MODULE].codex.dp === now);
  check(`${row.name}: every listed spell is recorded as constant`, row.spells.every((s) => actor?.items.some((i) => i.type === "spell" && i.name === s && /constant/i.test(i.flags?.[MODULE]?.sourceUsage ?? ""))));
  check(`${row.name}: the rise is small (2 to 5 DP)`, row.dp - row.dpBefore >= 2 && row.dp - row.dpBefore <= 5, String(row.dp - row.dpBefore));
}
for (const actor of creatures) {
  const gm = actor.system?.gm ?? {};
  const el = Number(gm.challenge) > 0 ? Number(gm.challenge) : gm.challengeZero === true ? 0 : Number(actor.system.identity.level);
  check(`${actor.name}: stored Effective Level follows Chapter 9`, chapterNine(Number(gm.dp), Number(actor.system.identity.level)).effectiveLevel === el);
  check(`${actor.name}: stored DP equals its record`, Number(gm.dp) === Number(actor.flags[MODULE].codex.dp));
  check(`${actor.name}: recorded Effective Level equals the stored one`, actor.flags[MODULE].codex.effectiveLevel === el);
}
console.log(`${pass} checks passed, ${failures.length} failed.`);
if (failures.length) { console.log(failures.join("\n")); process.exit(1); }
