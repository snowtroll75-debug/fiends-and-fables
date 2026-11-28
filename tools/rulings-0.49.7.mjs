/**
 * Fiends & Fables Prime 0.49.7 — stored figures after Graham's further rulings
 * of 28 November 2026 (TRG Prime Codex 0.3.8).
 *
 *  1. Life Sense is a Tertiary sense and costs 3 DP, not 8: 27 creatures, 5 DP
 *     less each. The four templates that grant it (Ghost, Skeleton, Zombie,
 *     Mournkin) are 5 DP less too; that is in scripts/template-dp-data.mjs.
 *  2. A Secondary or Tertiary sense printed at the creature's Primary range is
 *     intended: +1 DP at the range of a Primary special sense (its Darkvision
 *     range), +2 at the full Primary range. 12 creatures.
 *  3. Any other printed range that fits no step is left as printed and treated
 *     as normal: no change.
 *
 * No statistic, sense, attack or description changes: only the stored
 * Development Points, their audit record and, on Shade Walker, the Effective
 * Level (19 to 18).
 *
 * The figures are in tools/data/rulings-0.49.7.json, produced by the Codex
 * 0.3.8 engine. Idempotent. Run after tools/rulings-0.49.6.mjs.
 *
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> node tools/rulings-0.49.7.mjs [--check]
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw, writeRaw, assemble, flatten } from "./lib/packs.mjs";
import { chapterNine } from "../scripts/effective-level.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHECK = process.argv.includes("--check");
const MODULE = "fiends-and-fables-prime";

async function main() {
  const dir = path.join(ROOT, "packs", "creatures");
  const { top } = assemble(await readRaw(dir));
  const actors = top.filter((t) => t.kind === "actors").map((t) => t.doc);
  const table = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "rulings-0.49.7.json"), "utf8"));
  const changed = [];
  for (const row of table.creatures) {
    const actor = actors.find((a) => a._id === row.id);
    if (!actor || actor.name !== row.name) throw new Error(`${row.name}: not found by id ${row.id}`);
    const gm = actor.system.gm; const level = Number(actor.system.identity.level);
    if (level !== row.level) throw new Error(`${row.name}: level ${level}, expected ${row.level}`);
    const nine = chapterNine(row.dp, level);
    if (nine.effectiveLevel !== row.effectiveLevel) throw new Error(`${row.name}: ${row.dp} DP is Effective Level ${nine.effectiveLevel}, not ${row.effectiveLevel}`);
    const el = Number(gm.challenge) > 0 ? Number(gm.challenge) : gm.challengeZero === true ? 0 : level;
    const record = actor.flags[MODULE].codex;
    if (Number(gm.dp) === row.dp && record.dp === row.dp && el === row.effectiveLevel) continue;
    if (Number(gm.dp) !== row.dpBefore || el !== row.effectiveLevelBefore) throw new Error(`${row.name}: stored ${gm.dp} DP / EL ${el} is not the ${row.dpBefore} / ${row.effectiveLevelBefore} this correction starts from`);
    gm.dp = row.dp;
    if (row.effectiveLevel !== el) {
      if (row.effectiveLevel === 0) { gm.challenge = 0; gm.challengeZero = true; } else { gm.challenge = row.effectiveLevel; delete gm.challengeZero; }
    }
    actor.flags[MODULE].codex = { ...record, dp: row.dp, dpLow: row.dp, dpHigh: row.dp, percentOfBenchmark: Math.round(row.dp / 250 * 10000) / 100,
      xpm: nine.xpm, effectiveLevel: row.effectiveLevel, effectiveLevelLow: row.effectiveLevel, effectiveLevelHigh: row.effectiveLevel,
      rulings0497: `0.49.7 (further rulings of 28 November 2026): ${row.reason}` };
    changed.push(`${row.name} ${row.dpBefore} to ${row.dp}${row.effectiveLevel !== row.effectiveLevelBefore ? ` (EL ${row.effectiveLevelBefore} to ${row.effectiveLevel})` : ""}`);
  }
  console.log(`Stored figures corrected: ${changed.length}${changed.length ? ` (${changed.join("; ")})` : ""}`);
  if (!changed.length) { console.log("No changes."); return; }
  if (CHECK) process.exit(1);
  await writeRaw(dir, flatten(top));
}

main().catch((e) => { console.error(e); process.exit(2); });
