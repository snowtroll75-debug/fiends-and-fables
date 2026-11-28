/**
 * Fiends & Fables Prime 0.49.4 — corrections to the creature balance audit
 * (approved by Graham, 28 November 2026).
 *
 *   TRG_PRIME_PACKS=<trg-prime/packs> node tools/audit-corrections-0.49.4.mjs [--check]
 *
 * Checking the audit against the Fiends & Fables 3.0 book found two errors in
 * the audit itself and three gaps in the module's data.
 *
 * A. REPERTOIRE CARDS. Shade Wraith, Noxmortis and Salamaxis are class casters
 *    in the book ("N x Cantrips, M additional spells") and had no repertoire
 *    card, so their spells were never counted. Each receives one.
 * B. YULUSSIL. The book prints its whole spell list. The module had none of it.
 *    It receives its 31 class spells and 4 innate spells, copied from the core
 *    TRG Prime spells pack.
 * C. PRINTED DR. The published-statistics record said DR 0 for Shark,
 *    Magnuslamnia and Shambler. The book prints 1, 6 and 6, and the creatures
 *    have it. The record is corrected (the creatures themselves are unchanged).
 * D. DEVELOPMENT POINTS AND EFFECTIVE LEVEL. tools/data/audit-corrections-0.49.4.json
 *    holds the corrected figure for each affected creature, from TRG Prime
 *    Codex 0.3.5:
 *      - ten creatures with only innate spells are no longer charged a class
 *        casting cost;
 *      - the three casters in A, Yulussil, and three whose repertoire card the
 *        audit misread (Storm Crow, Forest Troll, Storm Giant Shaman) have
 *        their repertoire priced;
 *      - the three creatures in C have their natural DR priced.
 *
 * No document id changes. Idempotent.
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw, writeRaw, assemble, flatten, randomId } from "./lib/packs.mjs";
import { chapterNine } from "../scripts/effective-level.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHECK = process.argv.includes("--check");
const DATA_ONLY = process.argv.includes("--data-only");
const MODULE = "fiends-and-fables-prime";
const SOURCE = "TRG Prime Fiends & Fables 3.0";
const newId = (seed) => randomId(seed).toLowerCase().replace(/[^a-z0-9]/g, "0").slice(0, 16);

const CARDS = {
  "Shade Wraith": { cantrips: 2, spells: 20, maxPP: 16, cl: 16, spellcraft: 22, pp: 88, text: "A Shade Wraith is a Divinity caster but may select spells from any tradition." },
  "Noxmortis": { cantrips: 4, spells: 22, maxPP: 16, cl: 16, spellcraft: 25, pp: 116, text: "A Noxmortis is a Divinity caster but may select spells from any tradition." },
  "Salamaxis": { cantrips: 2, spells: 9, maxPP: 8, cl: 8, spellcraft: 13, pp: 40, text: "A Salamaxis is a Verdant caster." }
};
const YULUSSIL = {
  class: ["Ghost Sound", "Hurling", "Mage Hand", "Read Aura", "Dark Tendrils", "Gust", "Obscuring Mist", "Shroud", "Sleep", "Soul Bleed", "Chill Storm", "Darkness",
    "Invisibility", "Mirage Entity", "Blindness", "Haste", "Misty Step", "Wall of Wind", "Confusion", "Mirage Terrain", "Phantasmal Killer", "Shadow Step",
    "Dulling Cloud", "Mirage Scene", "Prying Eye", "False Vision", "Mislead", "Scrying", "Possession", "Sleepwalker", "Wind Walk"],
  // [name, uses per day, usage as the module records it]
  innate: [["True Seeing", "constant", "constant"], ["Shadow Blast", "", "focus"], ["Solid Fog", "", "focus"], ["Conjure Elemental", "at will", "at will"]],
  dc: 35, attack: 25
};
const PRINTED_DR = { "Shark": 1, "Magnuslamnia": 6, "Shambler": 6 };

function card(template, actor, c) {
  const item = structuredClone(template);
  item._id = newId(`${actor._id}-repertoire-0.49.4`);
  item.name = "Learned Spell Repertoire";
  item.system.source = SOURCE;
  item.system.description = `${c.text} CL ${c.cl}; Spellcraft +${c.spellcraft}; PP ${c.pp}. Spells: ${c.cantrips} cantrips and ${c.spells} additional spells, maximum PP ${c.maxPP}. `
    + "Fiends & Fables does not name the learned spells, so no learned spell selections are invented.";
  item.effects = [];
  item.flags = { [MODULE]: { source: SOURCE, manualResolution: false, casterLevel: c.cl, pp: c.pp, learnedCantrips: c.cantrips, learnedSpells: c.spells, maxPP: c.maxPP } };
  return item;
}

function spell(core, actor, { innate, uses = "", usage = "" }) {
  const { _id, ...rest } = structuredClone(core);
  const item = { _id: newId(`${actor._id}-${innate ? "innate" : "class"}-${core.name}-0.49.4`), ...rest };
  item.folder = null; item.sort = 0; item.ownership = { default: 0 };
  item.effects = (item.effects ?? []).map((effect, index) => ({ ...effect, _id: newId(`${item._id}-effect-${index}`) }));
  item._stats = { ...(item._stats ?? {}), compendiumSource: `Compendium.trg-prime.spells.Item.${_id}`, duplicateSource: null, exportSource: null };
  item.system.innate = innate; item.system.usesPerDay = uses;
  const tradition = "arcane";
  if (innate) {
    const focus = usage === "focus";
    if (focus && !/\bfocus\b/i.test(item.system.traits ?? "")) item.system.traits = [item.system.traits, "Focus"].filter(Boolean).join(", ");
    item.flags = { [MODULE]: { sourceInnate: true, sourceUsage: usage, printedPP: Number(item.system.ppCost), focus, tradition, printedModifier: YULUSSIL.attack, printedDC: YULUSSIL.dc, sourceRestriction: "" },
      "trg-prime": { innatePrinted: { dc: YULUSSIL.dc, attack: YULUSSIL.attack } } };
  } else item.flags = { [MODULE]: { sourceLearnedSpell: true, printedPP: Number(item.system.ppCost), tradition, owner: actor.name }, "trg-prime": {} };
  return item;
}

async function main() {
  const dir = path.join(ROOT, "packs", "creatures");
  const { top } = assemble(await readRaw(dir));
  const actors = top.filter((t) => t.kind === "actors").map((t) => t.doc);
  const template = actors.find((a) => a.name === "Aboleth Magi")?.items.find((i) => i.name === "Learned Spell Repertoire");
  if (!template) throw new Error("No Learned Spell Repertoire card to model the new ones on");
  const log = { cards: [], yulussil: [], dr: [], figures: [] };

  for (const actor of actors) {
    const c = CARDS[actor.name];
    if (c && !actor.items.some((i) => i.type === "ability" && /repertoire/i.test(i.name))) { actor.items.push(card(template, actor, c)); log.cards.push(`${actor.name} (${c.cantrips} cantrips, ${c.spells} spells)`); }
    if (PRINTED_DR[actor.name] !== undefined && actor.flags[MODULE].published.dr !== PRINTED_DR[actor.name]) {
      log.dr.push(`${actor.name}: ${actor.flags[MODULE].published.dr} to ${PRINTED_DR[actor.name]}`);
      actor.flags[MODULE].published.dr = PRINTED_DR[actor.name];
    }
    if (actor.name === "Yulussil" && !actor.items.some((i) => i.type === "spell")) {
      if (!process.env.TRG_PRIME_PACKS) throw new Error("Set TRG_PRIME_PACKS to the TRG Prime packs folder (Yulussil's spells are the core's own items).");
      const core = assemble(await readRaw(path.join(process.env.TRG_PRIME_PACKS, "spells"))).top.map((t) => t.doc);
      const find = (name) => { const hits = core.filter((d) => d.name.toLowerCase() === name.toLowerCase()); if (hits.length !== 1) throw new Error(`Expected one core spell named ${name}; found ${hits.length}`); return hits[0]; };
      for (const name of YULUSSIL.class) actor.items.push(spell(find(name), actor, { innate: false }));
      for (const [name, uses, usage] of YULUSSIL.innate) actor.items.push(spell(find(name), actor, { innate: true, uses, usage }));
      actor.system.magic.notes = "Yulussil is an arcane caster: CL 18; Spellcraft +28; PP 88. Its class spells and innate spells are those printed in Fiends & Fables 3.0.";
      log.yulussil.push(`${YULUSSIL.class.length} class spells and ${YULUSSIL.innate.length} innate spells`);
    }
  }

  if (!DATA_ONLY) {
    const table = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "audit-corrections-0.49.4.json"), "utf8"));
    for (const row of table.creatures) {
      const actor = actors.find((a) => a._id === row.id);
      if (!actor || actor.name !== row.name) throw new Error(`${row.name}: not found by id ${row.id}`);
      const level = Number(actor.system.identity.level);
      const nine = chapterNine(row.dp, level);
      if (nine.effectiveLevel !== row.effectiveLevel) throw new Error(`${row.name}: ${row.dp} DP at level ${level} is Effective Level ${nine.effectiveLevel}, table says ${row.effectiveLevel}`);
      const record = actor.flags[MODULE].codex;
      if (Number(actor.system.gm.dp) === row.dp && Number(actor.system.gm.challenge) === row.effectiveLevel && record.dp === row.dp) continue;
      log.figures.push(`${row.name}: ${actor.system.gm.dp} DP, EL ${actor.system.gm.challenge} to ${row.dp} DP, EL ${row.effectiveLevel}`);
      actor.system.gm.dp = row.dp; actor.system.gm.challenge = row.effectiveLevel;
      actor.flags[MODULE].codex = { ...record, dp: row.dp, dpLow: row.dp, dpHigh: row.dp, percentOfBenchmark: Math.round(row.dp / 250 * 10000) / 100,
        xpm: nine.xpm, effectiveLevel: row.effectiveLevel, effectiveLevelLow: row.effectiveLevel, effectiveLevelHigh: row.effectiveLevel,
        corrected: "0.49.4", correction: row.reason };
    }
  }
  console.log(`A. repertoire cards added: ${log.cards.join("; ") || "none"}`);
  console.log(`B. Yulussil: ${log.yulussil.join("") || "no change"}`);
  console.log(`C. printed DR recorded: ${log.dr.join("; ") || "none"}`);
  console.log(`D. corrected figures: ${log.figures.length}${log.figures.length ? `\n   ${log.figures.join("\n   ")}` : ""}`);
  if (!log.cards.length && !log.yulussil.length && !log.dr.length && !log.figures.length) { console.log("No changes."); return; }
  if (CHECK) process.exit(1);
  await writeRaw(dir, flatten(top));
}

main().catch((e) => { console.error(e); process.exit(2); });
