/**
 * Fiends & Fables Prime 0.50.2 — blank Traits fields filled from the ability's
 * own printed traits (Graham, 19 December 2026: "fill in the blank trait fields").
 *
 * Eight creature abilities print their traits in brackets after their name, or
 * after their AP cost ("Aura of Command (aura, divinity, enchantment)", "Quasit
 * Shifting 1 AP (alteration, concentrate, divinity, polymorph)"), but their
 * Traits field was blank. Found when the Marilith's Aura of Command gave no aura
 * toggle (TRG Prime 3.721.89 reads the Traits field). Each trait is written with
 * the spelling it already has elsewhere in the TRG Prime packs.
 *
 * Every other blank Traits field in the module belongs to an item whose text
 * prints no traits (senses, Returned Essence, Nightvision and the like), and is
 * left blank: nothing is invented.
 *
 * Only `system.traits` changes. The table is tools/data/printed-traits-0.50.2.json.
 * Idempotent.
 *
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> node tools/printed-traits-0.50.2.mjs [--check]
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw, writeRaw, assemble, flatten } from "./lib/packs.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHECK = process.argv.includes("--check");

const strip = (d) => String(d ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const dir = path.join(ROOT, "packs", "creatures");
  const { top, orphans } = assemble(await readRaw(dir));
  if (orphans.length) throw new Error(`${orphans.length} orphan rows in the creatures pack; not writing`);
  const table = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "printed-traits-0.50.2.json"), "utf8"));
  const changed = [];
  for (const row of table.abilities) {
    const actor = top.find((t) => t.kind === "actors" && t.doc._id === row.actor)?.doc;
    if (!actor || actor.name !== row.creature) throw new Error(`${row.creature}: not found by id ${row.actor}`);
    const item = actor.items.find((i) => i._id === row.item);
    if (!item || item.name !== row.name) throw new Error(`${row.creature}: ${row.name} not found by id ${row.item}`);
    const text = strip(item.system?.description?.value ?? item.system?.description);
    if (!text.toLowerCase().includes(row.printed.toLowerCase())) throw new Error(`${row.creature}: ${row.name} no longer prints ${row.printed}`);
    const current = String(item.system.traits ?? "").trim();
    if (current === row.traits) continue;
    if (current) throw new Error(`${row.creature}: ${row.name} has Traits "${current}", not blank; left for review`);
    item.system.traits = row.traits;
    changed.push(`${row.creature}: ${row.name} → ${row.traits}`);
  }
  console.log(`Traits filled: ${changed.length}`);
  for (const c of changed) console.log(`  ${c}`);
  if (!changed.length) { console.log("No changes."); return; }
  if (CHECK) process.exit(1);
  await writeRaw(dir, flatten(top));
}

main().catch((e) => { console.error(e); process.exit(2); });
