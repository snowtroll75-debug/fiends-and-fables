/**
 * Verifies Fiends & Fables Prime 0.50.3 (tools/categories-0.50.3.mjs).
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> node tools/verify-categories-0.50.3.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw, assemble } from "./lib/packs.mjs";
import { refile, FEAT_CATEGORY } from "./categories-0.50.3.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
let pass = 0; const failures = [];
const check = (label, ok, detail = "") => { if (ok) pass++; else failures.push(`${label}${detail ? `: ${detail}` : ""}`); };
// What the TRG Prime sheet files (module/sheets/actor-sheet.mjs); anything else is "Uncategorised".
const SHOWN = { feat: ["Racial", "Archetype", "Class", "General"], ability: ["Racial", "Creature", "Class", "Proficiency", "Archetype"] };

const creatures = assemble(await readRaw(path.join(ROOT, "packs", "creatures"))).top.filter((t) => t.kind === "actors").map((t) => t.doc);
const templates = assemble(await readRaw(path.join(ROOT, "packs", "templates"))).top.filter((t) => t.kind === "items").map((t) => t.doc);
const all = [...creatures.flatMap((a) => a.items.map((i) => ({ owner: a.name, i }))), ...templates.map((i) => ({ owner: "templates", i }))];

check("294 creatures, 13 templates", creatures.length === 294 && templates.length === 13);
const left = all.filter(({ i }) => SHOWN[i.type] && !SHOWN[i.type].includes(i.system?.category));
check("no creature or template feat or ability is Uncategorised", left.length === 0, left.slice(0, 5).map(({ owner, i }) => `${owner}: ${i.name} ${i.type}/${i.system?.category}`).join("; "));
check("nothing left to refile", all.every(({ i }) => refile(i) === null));
const m = creatures.find((a) => a.name === "Marilith");
check("Marilith: Monstrous Grab is a Creature ability", m.items.find((i) => i.name === "Monstrous Grab")?.system.category === "Creature");
check("Marilith: Combat Reflexes, Improved is a Class feat", m.items.find((i) => i.name === "Combat Reflexes, Improved")?.system.category === "Class");
const named = (c, n) => creatures.find((a) => a.name === c)?.items.find((i) => i.name === n);
check("Hold Breath (Lustrian Brave, Lustrian Khrissk) and Wingless Flight (Glimmerwick) are Creature abilities",
  [named("Lustrian Brave", "Hold Breath"), named("Lustrian Khrissk", "Hold Breath"), named("Glimmerwick", "Wingless Flight")].every((i) => i?.type === "ability" && i.system.category === "Creature" && !("sourceArchetype" in i.system)));
check("Iron Walker is Racial, Skirmish Class, Mettle General, as the core files them",
  named("Azur", "Iron Walker")?.system.category === "Racial" && named("Thel", "Skirmish")?.system.category === "Class" && named("Minotaur", "Mettle")?.system.category === "General");
check("the decided categories are Class, General or Racial only", Object.values(FEAT_CATEGORY).every((c) => ["Class", "General", "Racial"].includes(c)));
check("every template is a Creature ability", templates.every((t) => t.type === "ability" && t.system.category === "Creature"));
const fw = fs.readFileSync(path.join(ROOT, "scripts", "template-framework.mjs"), "utf8");
check("a template's granted abilities are created as Creature", /category: "Creature", tier: ""/.test(fw) && !/Creature Template/.test(fw.replace(/\/\/.*$/gm, "")));
// 0.50.3 or a later version: the check failed the moment the next version was cut.
check("0.50.3 or later in module.json", (() => { const [a, b, c] = JSON.parse(fs.readFileSync(path.join(ROOT, "module.json"), "utf8")).version.split(".").map(Number); return a > 0 || b > 50 || (b === 50 && c >= 3); })());

if (failures.length) { console.log(`verify-categories-0.50.3: ${pass} passed, ${failures.length} FAILED`); for (const f of failures) console.log(`  ✗ ${f}`); process.exit(1); }
console.log(`verify-categories-0.50.3: ${pass} checks — all green.`);
