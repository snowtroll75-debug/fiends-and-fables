/**
 * Fiends & Fables Prime 0.50.7 — seven casters whose class table left its own
 * progression on one row (found by TRG Prime Codex 0.28.0's advancement).
 *
 *   node tools/primary-casters-0.50.7.mjs [--check]
 *
 * The six Giant Shamans and the Banshee Dirge Singer have a Primary caster's
 * class table, except on the row of their own level, which held the printed
 * Caster Level, Base Spell Bonus and Power Points (Hill Giant Shaman: Caster
 * Level 7 at 7th, 4 at 8th, 9 at 9th). Graham, 28 December 2026, asked which
 * progression they should have: "Primary".
 *
 *   - The row takes the table's own figures: Caster Level and Base Spell Bonus
 *     equal to the level, Power Points four a level.
 *   - The actor's own Caster Level follows it.
 *   - The printed Power Points were held twice, in the row and in the actor's
 *     own base, so the core showed both (Frost Giant Shaman: 66 for a printed
 *     30). The base is cleared, as on every other class caster.
 *   - The repertoire card's maximum PP was the Caster Level on all seven, and
 *     still is. The number of spells is as printed.
 *
 * What the book prints is kept in `published.variantMagic` and the notes. No
 * Development Points or Effective Level change. No document id changes.
 * Idempotent.
 */
import path from "node:path";
import { readRaw, writeRaw, assemble, flatten } from "./lib/packs.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHECK = process.argv.includes("--check");
const MODULE = "fiends-and-fables-prime";
/** name -> [level, printed Caster Level, casting ability score the core adds to the Power Points] */
export const CASTERS = { "Banshee Dirge Singer": [17, 12, 5], "Cloud Giant Shaman": [16, 12, 6], "Fire Giant Shaman": [14, 8, 7], "Frost Giant Shaman": [12, 6, 6],
  "Hill Giant Shaman": [8, 4, 4], "Stone Giant Shaman": [10, 8, 4], "Storm Giant Shaman": [18, 14, 6] };
const NOTE = " Primary Caster Level by Graham's ruling of 28 December 2026: the class table's own figures are used in play.";

async function main() {
  const dir = path.join(ROOT, "packs", "creatures"); const { top } = assemble(await readRaw(dir)); const changed = [];
  for (const actor of top.filter((t) => t.kind === "actors").map((t) => t.doc)) {
    const spec = CASTERS[actor.name]; if (!spec) continue; const [level, printed, ability] = spec; const s = actor.system;
    const row = actor.items.find((i) => i.type === "class")?.system.progression.find((r) => Number(r.level) === level);
    if (Number(s.identity.level) !== level || !row) throw new Error(`${actor.name}: not the level audited`);
    if (row.casterLevel === level && s.magic.casterLevel === level) continue;
    if (row.casterLevel !== printed || s.magic.casterLevel !== printed) throw new Error(`${actor.name}: Caster Level is not the audited ${printed}`);
    Object.assign(row, { casterLevel: level, bsb: level, pp: 4 * level }); s.magic.casterLevel = level; s.magic.notes = `${s.magic.notes ?? ""}${NOTE}`.trim();
    const full = 4 * level + ability; Object.assign(s.resources.pp, { base: 0, max: full, value: full });
    const card = actor.items.find((i) => i.name === "Learned Spell Repertoire"); const before = card.system.description;
    card.system.description = before.replace(`maximum PP ${printed}`, `maximum PP ${level}`); if (card.system.description === before) throw new Error(`${actor.name}: repertoire card not as audited`);
    actor.flags[MODULE].casterRuling = { casterLevel: level, printed, ruling: "Graham, 28 December 2026: Primary" }; changed.push(`${actor.name} (${printed} to ${level})`);
  }
  console.log(changed.length ? `Primary Caster Level: ${changed.join(", ")}` : "No changes."); if (!changed.length) return; if (CHECK) process.exit(1); await writeRaw(dir, flatten(top));
}
if (path.basename(process.argv[1] ?? "") === "primary-casters-0.50.7.mjs") main().catch((e) => { console.error(e); process.exit(2); });
