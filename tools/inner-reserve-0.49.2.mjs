/**
 * Fiends & Fables Prime 0.49.2 — Inner Reserve's HP is recorded the way the
 * core records it (found live, 28 November 2026).
 *
 *   node tools/inner-reserve-0.49.2.mjs [--check]
 *
 * Inner Reserve gives +1 HP per level. TRG Prime keeps that as a stored amount
 * in the actor's own "Max HP (misc)" field (system.resources.hp.other) with a
 * record of how much it wrote (flags.trg-prime.innerReserveHPGranted). The four
 * published creatures with the feat had no record, so the first time the core
 * settled grants on a copy (a TRG Prime Codex apply, for one) it added the HP
 * again.
 *
 *   Avoral, Gondathel, Mammoth   the field already holds the +level and the
 *       printed HP includes it. Only the record is added. Nothing derives
 *       differently.
 *   Ankheg, Queen                the field held 0 and the printed 240 HP left
 *       the feat out. Graham, 28 November 2026: "HP becomes 249". The +9 is
 *       written with its record. The published-statistics record keeps the
 *       book's figure as hpBook. Its DP rises by the 9 HP (1.8 DP, Chapter 2
 *       §2): 222.8 to 224.6. Its Effective Level stays 8.
 *
 * No document id changes. Idempotent.
 */
import path from "node:path";
import { readRaw, writeRaw, assemble, flatten } from "./lib/packs.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHECK = process.argv.includes("--check");
const MODULE = "fiends-and-fables-prime";
const QUEEN = { name: "Ankheg, Queen", hpBook: 240, hp: 249, dpBefore: 222.8, dp: 224.6 };

async function main() {
  const dir = path.join(ROOT, "packs", "creatures");
  const { top } = assemble(await readRaw(dir));
  const log = [];
  for (const { kind, doc: actor } of top) {
    if (kind !== "actors" || !(actor.items ?? []).some((i) => i.type === "feat" && i.name === "Inner Reserve")) continue;
    const level = Number(actor.system.identity.level);
    actor.flags["trg-prime"] ??= {};
    if (actor.flags["trg-prime"].innerReserveHPGranted === level) continue;
    if (actor.flags["trg-prime"].innerReserveHPGranted !== undefined) throw new Error(`${actor.name}: an Inner Reserve record of ${actor.flags["trg-prime"].innerReserveHPGranted} at level ${level}`);
    const stored = Number(actor.system.resources?.hp?.other ?? 0);
    if (actor.name === QUEEN.name) {
      const published = actor.flags[MODULE].published; const record = actor.flags[MODULE].codex;
      if (stored !== 0 || published.hp !== QUEEN.hpBook || level !== QUEEN.hp - QUEEN.hpBook || Number(actor.system.gm.dp) !== QUEEN.dpBefore) throw new Error(`${actor.name}: not as audited`);
      actor.system.resources.hp.other = level;
      // The stored current and maximum HP follow, so a fresh copy starts at full health.
      if (actor.system.resources.hp.max === QUEEN.hpBook) actor.system.resources.hp.max = QUEEN.hp;
      if (actor.system.resources.hp.value === QUEEN.hpBook) actor.system.resources.hp.value = QUEEN.hp;
      published.hpBook = QUEEN.hpBook; published.hp = QUEEN.hp;
      actor.system.gm.dp = QUEEN.dp;
      actor.flags[MODULE].codex = { ...record, dp: QUEEN.dp, dpLow: QUEEN.dp, dpHigh: QUEEN.dp, percentOfBenchmark: Math.round(QUEEN.dp / 250 * 10000) / 100 };
      log.push(`${actor.name}: Max HP (misc) 0 to ${level}; HP ${QUEEN.hpBook} to ${QUEEN.hp}; ${QUEEN.dpBefore} to ${QUEEN.dp} DP`);
    } else {
      if (stored !== level) throw new Error(`${actor.name}: Max HP (misc) is ${stored}, expected the level (${level})`);
      log.push(`${actor.name}: record added (${level}); HP unchanged`);
    }
    actor.flags["trg-prime"].innerReserveHPGranted = level;
  }
  console.log(log.length ? log.join("\n") : "No changes.");
  if (!log.length) return;
  if (CHECK) process.exit(1);
  await writeRaw(dir, flatten(top));
}

main().catch((e) => { console.error(e); process.exit(2); });
