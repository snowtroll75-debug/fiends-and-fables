/**
 * Fiends & Fables Prime 0.49.3 — Base Spell Bonus and feat Power Points held
 * where the core keeps them (found live, 28 November 2026).
 *
 *   node tools/casting-records-0.49.3.mjs [--check]
 *
 * A. BASE SPELL BONUS. Sixteen published casters held a BSB in the actor's own
 *    field (system.magic.bsb). TRG Prime treats that field as "class-owned":
 *    when it applies a class's grants (any item added, any level change) it
 *    sets the field to 0, because the class table is meant to supply it.
 *
 *    A1. On seven of them the field DUPLICATED the class table, so Spellcraft
 *        stood above the printed block by exactly that amount until the core
 *        cleared it (Stone Giant Shaman: 20 against a printed 12). The field
 *        is set to 0, which is the printed Spellcraft.
 *    A2. On nine the field is needed to reach the printed Spellcraft (or the
 *        book prints none and the value is kept). It moves into a "Source Stat
 *        Calibration" ability with an effect, the module's existing way of
 *        holding a printed statistic, which the core never clears.
 *        Spellcraft is unchanged. Graham, 28 November 2026: "Fix the creatures."
 *
 * B. POWER POINTS. Lustrian Khrissk and Mournkin have feats that give Power
 *    Points per level (Aura of Power; Divine Knight as well on Mournkin). Their
 *    printed 15 PP left them out and no record was kept, so the core added
 *    them later. Graham, 28 November 2026: "Feats apply: 21 and 27." The
 *    points are written with the core's own records.
 *
 * No Development Points or Effective Level change: neither Spellcraft nor a
 * class caster's Power Points is priced. No document id changes. Idempotent.
 */
import path from "node:path";
import { readRaw, writeRaw, assemble, flatten, randomId } from "./lib/packs.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHECK = process.argv.includes("--check");
const MODULE = "fiends-and-fables-prime";
const newId = (seed) => randomId(seed).toLowerCase().replace(/[^a-z0-9]/g, "0").slice(0, 16);

/** name -> [BSB held in the own field, printed Spellcraft or null]. */
const DUPLICATES_CLASS = { "Banshee Dirge Singer": [12, 17], "Cloud Giant Shaman": [12, 18], "Fire Giant Shaman": [6, 13], "Frost Giant Shaman": [5, 11],
  "Hill Giant Shaman": [4, 8], "Stone Giant Shaman": [8, 12], "Storm Giant Shaman": [14, 20] };
const NEEDED = { "Cyclops": [2, 5], "Doctus": [2, 9], "Lustrian Khrissk": [3, null], "Nixie": [3, 5], "Oceanidh Hunter": [3, 7], "Pixie": [2, 8],
  "Triclops": [14, 20], "Unicorn": [3, null], "Zylar": [8, 13] };
/** name -> { pp before, pp after, pp.base before, records } */
const POWER_POINTS = {
  "Lustrian Khrissk": { from: 15, to: 21, base: 12, records: { auraOfPowerGranted: 6 } },
  "Mournkin": { from: 15, to: 27, base: 12, records: { auraOfPowerGranted: 6, divineKnightPPGranted: 6 } }
};

function calibrationItem(template, actor, value, printed) {
  const item = structuredClone(template);
  const why = printed === null ? `The published ${actor.name} holds a Base Spell Bonus of ${value}; the book prints no Spellcraft for it.`
    : `The printed ${actor.name} Spellcraft is +${printed}; its class table alone gives ${value} less.`;
  item._id = newId(`${actor._id}-calibration-bsb-0.49.3`);
  item.system.source = "TRG Prime Fiends & Fables 3.0";
  item.system.description = `Printed-example calibration: Base Spell Bonus +${value}. ${why}`;
  item.flags = { [MODULE]: { sourceCalibration: true, key: "system.magic.bsb", value } };
  const effect = item.effects[0];
  effect._id = newId(`${actor._id}-calibration-bsb-effect-0.49.3`);
  effect.name = `Source Stat Calibration: Base Spell Bonus +${value}`;
  effect.description = why;
  effect.changes = [{ key: "system.magic.bsb", mode: 2, value: String(value), priority: 20 }];
  if (effect.system && "changes" in effect.system) delete effect.system.changes;
  item.effects = [effect];
  return item;
}

async function main() {
  const dir = path.join(ROOT, "packs", "creatures");
  const { top } = assemble(await readRaw(dir));
  const actors = top.filter((t) => t.kind === "actors").map((t) => t.doc);
  const template = actors.find((a) => a.name === "Ghoul")?.items.find((i) => i.name === "Source Stat Calibration" && i.effects?.length === 1);
  if (!template) throw new Error("No Source Stat Calibration item to model the new ones on");
  const log = { cleared: [], moved: [], pp: [] };
  for (const actor of actors) {
    const stored = Number(actor.system.magic?.bsb ?? 0);
    const has = actor.items.some((i) => i.flags?.[MODULE]?.key === "system.magic.bsb");
    if (stored !== 0 && !DUPLICATES_CLASS[actor.name] && !NEEDED[actor.name]) throw new Error(`${actor.name}: a stored BSB of ${stored} that was not audited`);
    if (DUPLICATES_CLASS[actor.name] && stored !== 0) {
      if (stored !== DUPLICATES_CLASS[actor.name][0]) throw new Error(`${actor.name}: stored BSB ${stored} is not the audited ${DUPLICATES_CLASS[actor.name][0]}`);
      actor.system.magic.bsb = 0;
      log.cleared.push(`${actor.name} (${stored})`);
    }
    if (NEEDED[actor.name] && !has) {
      const [value, printed] = NEEDED[actor.name];
      if (stored !== value) throw new Error(`${actor.name}: stored BSB ${stored} is not the audited ${value}`);
      actor.system.magic.bsb = 0;
      actor.items.push(calibrationItem(template, actor, value, printed));
      log.moved.push(`${actor.name} (${value})`);
    }
    const pp = POWER_POINTS[actor.name];
    if (pp) {
      actor.flags["trg-prime"] ??= {};
      const done = Object.entries(pp.records).every(([k, v]) => actor.flags["trg-prime"][k] === v);
      if (!done) {
        const r = actor.system.resources.pp;
        if (Number(r.base) !== pp.base || Number(r.max) !== pp.from) throw new Error(`${actor.name}: Power Points not as audited (${JSON.stringify(r)})`);
        const add = Object.values(pp.records).reduce((a, b) => a + b, 0);
        if (pp.from + add !== pp.to) throw new Error(`${actor.name}: ${pp.from} + ${add} is not ${pp.to}`);
        r.base = pp.base + add; r.max = pp.to; if (Number(r.value) === pp.from) r.value = pp.to;
        Object.assign(actor.flags["trg-prime"], pp.records);
        actor.flags[MODULE].published.ppBook = pp.from; actor.flags[MODULE].published.pp = pp.to;
        log.pp.push(`${actor.name}: ${pp.from} to ${pp.to}`);
      }
    }
  }
  console.log(`A1. own-field BSB that duplicated the class table, set to 0: ${log.cleared.join(", ") || "none"}`);
  console.log(`A2. own-field BSB moved to a calibration effect: ${log.moved.join(", ") || "none"}`);
  console.log(`B.  Power Points: ${log.pp.join("; ") || "none"}`);
  if (!log.cleared.length && !log.moved.length && !log.pp.length) { console.log("No changes."); return; }
  if (CHECK) process.exit(1);
  await writeRaw(dir, flatten(top));
}

main().catch((e) => { console.error(e); process.exit(2); });
