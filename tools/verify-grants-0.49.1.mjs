/**
 * Fiends & Fables Prime 0.49.1 — verifier for tools/grants-0.49.1.mjs.
 *
 *   node tools/verify-grants-0.49.1.mjs
 */
import path from "node:path";
import { readRaw, assemble } from "./lib/packs.mjs";
import { chapterNine } from "../scripts/effective-level.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const MODULE = "fiends-and-fables-prime";
const docs = async (pack) => assemble(await readRaw(path.join(ROOT, "packs", pack))).top;
const baseName = (name) => String(name ?? "").trim().toLowerCase().replace(/\s*\(.*?\)\s*$/, "").replace(/\s+\d+\s*ft\.?\s*$/, "");
const list = (text) => String(text ?? "").split(",").map((s) => s.trim()).filter(Boolean);
let pass = 0; const failures = [];
const check = (label, ok, detail = "") => { if (ok) pass++; else failures.push(`${label}${detail ? `: ${detail}` : ""}`); };

const creatures = (await docs("creatures")).filter((t) => t.kind === "actors").map((t) => t.doc);
const heritages = (await docs("heritages")).map((t) => t.doc);
const races = (await docs("races")).map((t) => t.doc);
check("294 creatures", creatures.length === 294, String(creatures.length));

// A. every sense a creature's type grants is on the creature
const SENSES = ["nightvision", "darkvision", "blindsight"];
const missing = []; let senseCards = 0;
for (const actor of creatures) {
  const type = actor.items.find((i) => i.type === "creature-type");
  const have = new Set(actor.items.filter((i) => i.type === "ability").map((i) => baseName(i.name)));
  for (const sense of list(type?.system?.grantedAbilities).map((s) => s.toLowerCase()).filter((s) => SENSES.includes(s))) if (!have.has(sense)) missing.push(`${actor.name}: ${sense}`);
  for (const item of actor.items.filter((i) => (i.type === "ability" && SENSES.includes(i.name.toLowerCase()) && /^Compendium\.trg-prime\.abilities\.Item\./.test(i._stats?.compendiumSource ?? "")))) {
    senseCards++;
    check(`${actor.name}: ${item.name} is the core item`, !!item.flags?.["trg-prime"]?.creatureAbility?.derives?.sense);
  }
  const ids = actor.items.map((i) => i._id);
  check(`${actor.name}: item ids unique`, new Set(ids).size === ids.length);
  for (const item of actor.items) check(`${actor.name}: ${item.name} id is 16 characters`, /^[A-Za-z0-9]{16}$/.test(item._id), item._id);
}
check("A. no creature lacks a sense its type grants", missing.length === 0, missing.join("; "));
for (const [name, senses] of [["Mummy", ["Darkvision"]], ["Somnichan", ["Darkvision", "Nightvision"]], ["Azure Muck", ["Blindsight"]], ["Air Primal - Tempast", ["Nightvision"]]]) {
  const actor = creatures.find((c) => c.name === name);
  for (const s of senses) check(`A. ${name} carries ${s} once`, actor.items.filter((i) => i.type === "ability" && i.name === s).length === 1);
}

// B. Frill Display
const frillPack = heritages.filter((h) => /Frill Display/.test(String(h.system?.racialAbilities ?? ""))).map((h) => h.name);
check("B. only the Giant Frilled Lizard heritage grants Frill Display (pack)", frillPack.join() === "Giant Frilled Lizard", frillPack.join(", "));
const frillEmbedded = creatures.filter((c) => c.items.some((i) => ["heritage", "race"].includes(i.type) && /Frill Display/.test(String(i.system?.racialAbilities ?? "")))).map((c) => c.name);
check("B. only the Giant Frilled Lizard creature's heritage grants Frill Display", frillEmbedded.join() === "Giant Frilled Lizard", frillEmbedded.join(", "));
const frillItems = creatures.filter((c) => c.items.some((i) => i.name === "Frill Display")).map((c) => c.name);
check("B. only the Giant Frilled Lizard carries Frill Display", frillItems.join() === "Giant Frilled Lizard", frillItems.join(", "));

// C. Human Ghost
const ghost = creatures.find((c) => c.name === "Human Ghost");
check("C. Human Ghost carries Wail of the Departed once", ghost.items.filter((i) => i.name === "Wail of the Departed").length === 1);
const wail = ghost.items.find((i) => i.name === "Wail of the Departed");
check("C. it is the module's own ability", /^Compendium\.fiends-and-fables-prime\.abilities\.Item\./.test(wail?._stats?.compendiumSource ?? "") && wail?.flags?.["trg-prime"]?.creatureAbility?.area?.distance === 60);
// 313.5 in 0.49.6 (Life Sense at double range, +1); 308.5 since 0.49.7 (Life Sense 3 DP, not 8).
check("C. Human Ghost 308.5 DP", Number(ghost.system.gm.dp) === 308.5 && ghost.flags[MODULE].codex.dp === 308.5);
const nine = chapterNine(308.5, Number(ghost.system.identity.level));
check("C. Human Ghost Effective Level 5 by Chapter 9", nine.effectiveLevel === 5 && Number(ghost.system.gm.challenge) === 5 && ghost.flags[MODULE].codex.effectiveLevel === 5, JSON.stringify(nine));
check("C. the Human Ghost race still grants it", races.some((r) => r.name === "Human Ghost" && /Wail of the Departed/.test(r.system?.racialAbilities ?? "")));

// D. Unicorn
const everywhere = [...races, ...heritages, ...creatures.flatMap((c) => c.items.filter((i) => ["race", "heritage"].includes(i.type)))];
check("D. no race or heritage grants \"Aura of Tranquillity\"", !everywhere.some((d) => /Aura of Tranquillity/.test(String(d.system?.racialAbilities ?? ""))));
const unicorn = creatures.find((c) => c.name === "Unicorn");
check("D. the Unicorn race grants the ability the Unicorn carries", list(unicorn.items.find((i) => i.type === "race").system.racialAbilities).includes("Aura of Tranquility") && unicorn.items.filter((i) => i.name === "Aura of Tranquility").length === 1);
check("D. the pack race agrees", list(races.find((r) => r.name === "Unicorn").system.racialAbilities).includes("Aura of Tranquility"));

// Audit records: stored DP and Effective Level agree with Chapter 9 on every creature that stores a DP figure
let records = 0;
for (const actor of creatures) {
  const gm = actor.system?.gm ?? {}; const record = actor.flags?.[MODULE]?.codex;
  if (!record || !(Number(gm.dp) > 0)) continue;
  records++;
  const el = Number(gm.challenge) > 0 ? Number(gm.challenge) : gm.challengeZero === true ? 0 : Number(actor.system.identity.level);
  check(`${actor.name}: stored DP equals its record`, Number(gm.dp) === Number(record.dp));
  check(`${actor.name}: stored Effective Level follows Chapter 9`, chapterNine(Number(gm.dp), Number(actor.system.identity.level)).effectiveLevel === el, `${el}`);
}
check("294 audit records", records === 294, String(records));
for (const name of ["Human Ghost"]) {
  check(`${name}: no estimated components recorded`, creatures.find((c) => c.name === name).flags[MODULE].codex.estimatedComponents === 0);
}

console.log(`${senseCards} core sense cards on creatures.`);
console.log(`${pass} checks passed, ${failures.length} failed.`);
if (failures.length) { console.log(failures.join("\n")); process.exit(1); }
