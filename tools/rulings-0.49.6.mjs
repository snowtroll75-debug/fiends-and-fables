/**
 * Fiends & Fables Prime 0.49.6 — stored figures after Graham's rulings of
 * 28 November 2026 on the open Codex rules questions (TRG Prime Codex 0.3.7).
 *
 *  1. A natural attack's size adjustment stops at four steps from the attack's
 *     base size, where the published table stops. Kraken, Roc and Somnichan
 *     each have attacks five steps up: 1 DP less an attack.
 *  2. The normal range of a sense is the core rulebook's (its category's range
 *     in Wisdom, halved for a special sense other than Nightvision). A sense
 *     printed at double that costs 1 DP more: 22 creatures.
 *
 * No statistic, sense, attack or description changes: only the stored
 * Development Points, their audit record and, on Roc, the Effective Level
 * (16 to 15: 274.3 DP is inside the 90-110% band).
 *
 * The figures are in tools/data/rulings-0.49.6.json, produced by the Codex
 * 0.3.7 engine. Idempotent.
 *
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> node tools/rulings-0.49.6.mjs [--check]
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
  const table = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "rulings-0.49.6.json"), "utf8"));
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
      rulings0496: `0.49.6 (rulings of 28 November 2026): ${row.reason}` };
    changed.push(`${row.name} ${row.dpBefore} to ${row.dp}${row.effectiveLevel !== row.effectiveLevelBefore ? ` (EL ${row.effectiveLevelBefore} to ${row.effectiveLevel})` : ""}`);
  }
  console.log(`Stored figures corrected: ${changed.length}${changed.length ? ` (${changed.join("; ")})` : ""}`);
  if (!changed.length) { console.log("No changes."); return; }
  if (CHECK) process.exit(1);
  await writeRaw(dir, flatten(top));
}

main().catch((e) => { console.error(e); process.exit(2); });
