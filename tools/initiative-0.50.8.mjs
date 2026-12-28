/**
 * Fiends & Fables Prime 0.50.8 — stored figures after Graham's ruling of
 * 28 December 2026: a creature's built-in Initiative bonus counts at 2 DP for
 * each +5 (TRG Prime Codex 0.33.0; Codex 3.18, Chapter 10).
 *
 * Twelve creatures have one. No statistic changes: only the stored
 * Development Points, their audit record and one Effective Level (Cold
 * Dragon, Sovereign, 25 to 27). Idempotent.
 *
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> node tools/initiative-0.50.8.mjs [--check]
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
  const table = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "initiative-0.50.8.json"), "utf8"));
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
      initiative0508: `0.50.8 (ruling of 28 December 2026): Initiative +${row.initiative} beyond Dexterity, Wisdom and feats +${2 * Math.floor(row.initiative / 5)}` };
    changed.push(`${row.name} ${row.dpBefore} to ${row.dp}${row.effectiveLevel !== row.effectiveLevelBefore ? ` (EL ${row.effectiveLevelBefore} to ${row.effectiveLevel})` : ""}`);
  }
  console.log(`Stored figures corrected: ${changed.length}${changed.length ? ` (${changed.join("; ")})` : ""}`);
  if (!changed.length) { console.log("No changes."); return; }
  if (CHECK) process.exit(1);
  await writeRaw(dir, flatten(top));
}

main().catch((e) => { console.error(e); process.exit(2); });
