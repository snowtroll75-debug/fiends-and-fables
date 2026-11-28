/**
 * Fiends & Fables Prime 0.49.1 — a published creature carries what its own
 * type, race and heritage grant (Graham, 28 November 2026).
 *
 *   TRG_PRIME_PACKS=<trg-prime/packs> node tools/grants-0.49.1.mjs [--check]
 *
 * Found live with TRG Prime Codex 0.3.0: an apply with no changes ran the core
 * grant pass, which added an ability to 36 published creatures because their
 * type, race or heritage grants something the creature does not carry.
 *
 * Graham's rulings:
 *   A. "If the type carries a sense, the individual creature should as well."
 *      Each creature whose type grants Nightvision, Darkvision or Blindsight
 *      and has no such card receives the core TRG Prime ability (the item the
 *      grant pass itself adds). 26 cards on 21 creatures.
 *   B. "Only a giant frilled lizard should have Frill Display." Fifteen other
 *      heritages named it as their only racial ability; that entry is cleared,
 *      in the heritages pack and on the creature's own heritage item.
 *   C. "Add Wail of the Departed to Ghost." Human Ghost receives the module's
 *      own ability. Its Development Points rise by the +9 the approved Ghost
 *      template total prices it at: 303.5 to 312.5. Its Effective Level stays 5.
 *   D. "Fix the Unicorn." The Unicorn race granted "Aura of Tranquillity"; the
 *      creature carries the Codex ability "Aura of Tranquility". The race now
 *      names the ability the creature has.
 *
 * Human Ghost's audit record is updated with it (DP, and its two template
 * components, Essence Attacks and Wail of the Departed, no longer counted as
 * estimates). No other audit record changes.
 *
 * No document id changes. Idempotent. --check reports what would change and
 * exits 1 if anything would.
 */
import path from "node:path";
import { readRaw, writeRaw, assemble, flatten, randomId } from "./lib/packs.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHECK = process.argv.includes("--check");
const MODULE = "fiends-and-fables-prime";
const SENSES = ["Nightvision", "Darkvision", "Blindsight"];
const FRILL_OWNER = "Giant Frilled Lizard";
const TEMPLATE_COMPONENTS = new Set(["Animal Empathy", "Shift Form", "Luna Frenzy", "Essence Attacks", "Mindless", "Wail of the Departed"]);
const COMPLETED = ["Human Ghost"];

const baseName = (name) => String(name ?? "").trim().toLowerCase().replace(/\s*\(.*?\)\s*$/, "").replace(/\s+\d+\s*ft\.?\s*$/, "");
const newId = (seed) => randomId(seed).toLowerCase().replace(/[^a-z0-9]/g, "0").slice(0, 16);
const docs = async (pack) => assemble(await readRaw(path.join(ROOT, "packs", pack)));

function embed(source, seed, compendiumSource) {
  const item = structuredClone(source);
  item._id = newId(seed);
  item.folder = null; item.sort = 0; item.ownership = { default: 0 };
  item._stats = { ...(item._stats ?? {}), compendiumSource, duplicateSource: null, exportSource: null };
  item.effects = (item.effects ?? []).map((effect, index) => ({ ...effect, _id: newId(`${seed}-effect-${index}`) }));
  return item;
}

async function main() {
  if (!process.env.TRG_PRIME_PACKS) throw new Error("Set TRG_PRIME_PACKS to the TRG Prime packs folder (the sense cards are the core's own items).");
  const core = assemble(await readRaw(path.join(process.env.TRG_PRIME_PACKS, "abilities"))).top.map((t) => t.doc);
  const coreSense = Object.fromEntries(SENSES.map((name) => {
    const hits = core.filter((d) => d.name === name);
    if (hits.length !== 1) throw new Error(`Expected one core ability named ${name}; found ${hits.length}`);
    return [name, hits[0]];
  }));
  const abilities = (await docs("abilities")).top.map((t) => t.doc);
  const wail = abilities.filter((d) => d.name === "Wail of the Departed");
  if (wail.length !== 1) throw new Error("Wail of the Departed not found once in the abilities pack");

  const log = { senses: [], frillPack: [], frillCreature: [], wail: [], unicorn: [], records: [] };

  /* ---- creatures ---- */
  const creatures = await docs("creatures");
  for (const { kind, doc: actor } of creatures.top) {
    if (kind !== "actors") continue;
    const items = actor.items ?? [];
    // A. type senses
    const type = items.find((i) => i.type === "creature-type");
    const granted = String(type?.system?.grantedAbilities ?? "").split(",").map((s) => s.trim()).filter((s) => SENSES.includes(s));
    for (const sense of granted) {
      if (items.some((i) => i.type === "ability" && baseName(i.name) === sense.toLowerCase())) continue;
      items.push(embed(coreSense[sense], `${actor._id}-${sense}-0.49.1`, `Compendium.trg-prime.abilities.Item.${coreSense[sense]._id}`));
      log.senses.push(`${actor.name}: ${sense}`);
    }
    // B. Frill Display
    const heritage = items.find((i) => i.type === "heritage");
    if (heritage && heritage.name !== FRILL_OWNER && String(heritage.system?.racialAbilities ?? "").trim() === "Frill Display") {
      heritage.system.racialAbilities = "";
      log.frillCreature.push(actor.name);
    }
    // D. Unicorn
    const race = items.find((i) => i.type === "race");
    if (race && /Aura of Tranquillity/.test(String(race.system?.racialAbilities ?? ""))) {
      race.system.racialAbilities = race.system.racialAbilities.replace("Aura of Tranquillity", "Aura of Tranquility");
      log.unicorn.push(`creature ${actor.name}`);
    }
    // C. Human Ghost
    if (actor.name === "Human Ghost" && !items.some((i) => i.name === "Wail of the Departed")) {
      items.push(embed(wail[0], `${actor._id}-wail-of-the-departed-0.49.1`, `Compendium.${MODULE}.abilities.Item.${wail[0]._id}`));
      log.wail.push(actor.name);
    }
    // Audit record
    const record = actor.flags?.[MODULE]?.codex;
    if (COMPLETED.includes(actor.name) && record) {
      const moved = items.filter((i) => i.type === "ability" && TEMPLATE_COMPONENTS.has(i.name)).length;
      let dp = Number(record.dp);
      if (actor.name === "Human Ghost" && dp === 303.5) dp = 312.5;
      const next = { ...record, dp, dpLow: dp, dpHigh: dp, percentOfBenchmark: Math.round(dp / 250 * 1000) / 10,
        estimatedComponents: 0, templateComponents: moved,
        templateComponentValues: "components of the approved template totals applied to published creatures, 28 November 2026" };
      if (JSON.stringify(next) !== JSON.stringify(record) || Number(actor.system.gm.dp) !== dp) {
        const expected = actor.name === "Human Ghost" ? [0, 1] : [0, moved];
        if (!expected.includes(Number(record.estimatedComponents))) throw new Error(`${actor.name}: ${record.estimatedComponents} estimated components recorded, ${moved} template components found`);
        actor.flags[MODULE].codex = next;
        actor.system.gm.dp = dp;
        log.records.push(`${actor.name}: ${record.dp} to ${dp} DP, estimates ${record.estimatedComponents} to 0`);
      }
    }
  }

  /* ---- heritages and races packs ---- */
  const heritages = await docs("heritages");
  for (const { doc } of heritages.top) {
    if (doc.name !== FRILL_OWNER && String(doc.system?.racialAbilities ?? "").trim() === "Frill Display") { doc.system.racialAbilities = ""; log.frillPack.push(doc.name); }
  }
  const races = await docs("races");
  for (const { doc } of races.top) {
    if (/Aura of Tranquillity/.test(String(doc.system?.racialAbilities ?? ""))) {
      doc.system.racialAbilities = doc.system.racialAbilities.replace("Aura of Tranquillity", "Aura of Tranquility");
      log.unicorn.push(`race ${doc.name}`);
    }
  }

  const total = Object.values(log).reduce((n, list) => n + list.length, 0);
  console.log(`A. sense cards added: ${log.senses.length}${log.senses.length ? `\n   ${log.senses.join("; ")}` : ""}`);
  console.log(`B. Frill Display cleared: ${log.frillPack.length} pack heritages (${log.frillPack.join(", ")}); ${log.frillCreature.length} creature heritages`);
  console.log(`C. Wail of the Departed added: ${log.wail.join(", ") || "none"}`);
  console.log(`D. Aura of Tranquility: ${log.unicorn.join(", ") || "none"}`);
  console.log(`Audit records: ${log.records.length}${log.records.length ? `\n   ${log.records.join("; ")}` : ""}`);
  if (!total) { console.log("No changes."); return; }
  if (CHECK) process.exit(1);
  await writeRaw(path.join(ROOT, "packs", "creatures"), flatten(creatures.top));
  if (log.frillPack.length) await writeRaw(path.join(ROOT, "packs", "heritages"), flatten(heritages.top));
  if (log.unicorn.some((u) => u.startsWith("race "))) await writeRaw(path.join(ROOT, "packs", "races"), flatten(races.top));
}

main().catch((e) => { console.error(e); process.exit(2); });
