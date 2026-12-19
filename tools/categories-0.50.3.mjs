/**
 * Fiends & Fables Prime 0.50.3 — every creature feat and ability filed where
 * the TRG Prime sheet shows it (Graham, 19 December 2026: "Why does the
 * Marilith have Uncategorised abilities?").
 *
 * The NPC sheet sorts feats into Racial, Archetype, Class and General, and
 * abilities into Creature (or Racial), Class, Proficiency and Archetype.
 * Anything else lands in a table headed "Uncategorised". 206 embedded items on
 * 140 creatures, and the 13 templates, did:
 *
 *  - 162 abilities with no category (Monstrous Grab, Scent, Acute Sense, Pack
 *    Attack, Trample, Constrict, Monstrous Knockdown) → Creature.
 *  - 14 abilities filed "Creature Template" (the 13 templates and the Arcane
 *    Lich's Lich Template) → Creature, as the dragon framework already files its
 *    abilities. scripts/template-framework.mjs now creates them as Creature too.
 *  - 40 feats filed "Creature" (37) or "Source-Incomplete" (3, Combat Reflexes,
 *    Improved — a leftover import marker) → the category the TRG Prime core
 *    gives the same feat (Graham: "Class or General"; and Racial where the core
 *    files it Racial, Graham's choice). Hunt Prey, Hunter's Method and Trap
 *    Finder are Ranger class abilities in the core: Class.
 *  - Hold Breath (Lustrian Brave, Lustrian Khrissk) and Wingless Flight
 *    (Glimmerwick) were feats; the core has them as creature abilities. They
 *    become abilities, category Creature (Graham's choice), and so take the
 *    core's own automation for them (10 × breath; Hover).
 *
 * Only `type` (those 3), `system.category` and, on the 3 converted, the
 * feat-only fields change. Idempotent.
 *
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> node tools/categories-0.50.3.mjs [--check]
 */
import path from "node:path";
import { readRaw, writeRaw, assemble, flatten } from "./lib/packs.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHECK = process.argv.includes("--check");

/** The core's category for each feat, by name (parenthesised suffix ignored). */
export const FEAT_CATEGORY = Object.freeze({
  "weapon focus": "General", "experienced tracker": "General", "instinctive defence": "General",
  "fleet-footed": "General", "mettle": "General", "armour proficiency light & medium": "General",
  "specialist crafter": "General", "throw anything": "General",
  "combat reflexes, improved": "Class", "skirmish": "Class", "favoured terrain": "Class",
  "strike of retribution": "Class", "hunt prey": "Class", "hunter's method": "Class", "trap finder": "Class",
  "iron hide": "Racial", "iron walker": "Racial", "bestial resilience": "Racial",
  "unyielding tenacity": "Racial", "earthbound might": "Racial"
});
/** Feats that are creature abilities in the core. */
export const TO_ABILITY = Object.freeze(["hold breath", "wingless flight"]);
const FEAT_ONLY_FIELDS = ["grantedWeapons", "repeatLimit", "repeatable", "sourceArchetype"];

const key = (name) => String(name ?? "").toLowerCase().replace(/’/g, "'").replace(/\s*\([^)]*\)\s*$/, "").trim();

/** What one item becomes, or null. */
export function refile(item) {
  const cat = item?.system?.category;
  if (item?.type === "ability" && (cat === "" || cat === undefined || cat === null || cat === "Creature Template")) return { category: "Creature" };
  if (item?.type === "feat" && (cat === "Creature" || cat === "Source-Incomplete")) {
    const k = key(item.name);
    if (TO_ABILITY.includes(k)) return { type: "ability", category: "Creature" };
    if (FEAT_CATEGORY[k]) return { category: FEAT_CATEGORY[k] };
    throw new Error(`${item.name}: a ${cat} feat with no category decided`);
  }
  return null;
}

function apply(item, to) {
  if (to.type) { item.type = to.type; for (const f of FEAT_ONLY_FIELDS) delete item.system[f]; }
  item.system.category = to.category;
}

async function main() {
  const changed = [];
  for (const pack of ["creatures", "templates"]) {
    const dir = path.join(ROOT, "packs", pack);
    const { top, orphans } = assemble(await readRaw(dir));
    if (orphans.length) throw new Error(`${orphans.length} orphan rows in ${pack}; not writing`);
    let n = 0;
    for (const t of top) {
      const items = t.kind === "actors" ? t.doc.items : t.kind === "items" ? [t.doc] : [];
      for (const item of items) {
        const to = refile(item);
        if (!to) continue;
        changed.push(`${pack}: ${t.kind === "actors" ? `${t.doc.name} — ` : ""}${item.name}: ${item.type}/${JSON.stringify(item.system.category)} → ${to.type ?? item.type}/${to.category}`);
        apply(item, to); n++;
      }
    }
    if (n && !CHECK) await writeRaw(dir, flatten(top));
  }
  console.log(`Refiled: ${changed.length}`);
  for (const c of changed) console.log(`  ${c}`);
  if (changed.length && CHECK) process.exit(1);
}

if (process.argv[1]?.endsWith("categories-0.50.3.mjs")) main().catch((e) => { console.error(e); process.exit(2); });
