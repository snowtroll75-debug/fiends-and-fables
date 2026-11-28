/**
 * Fiends & Fables Prime 0.47.1 — the 68 provisional creatures recalculated
 * with the twelve component values Graham approved on 28 November 2026.
 *
 *   node tools/codex-el-0.47.1.mjs [--check]
 *
 * For every creature, from tools/data/codex-el-0.47.1.json:
 *
 *   EL-01  `system.gm.challenge` is the Codex-derived EL where that is FIRM
 *          (the same at the low and high end of every remaining estimate),
 *          otherwise the EL printed in Fiends & Fables 3.0.
 *   EL-02  `system.gm.dp` records the audited Development Point total of a
 *          firm creature. A provisional creature's stays 0.
 *   EL-03  `flags.fiends-and-fables-prime.codex` records the audit result,
 *          now with the number of approved-value components.
 *   EL-05  `system.gm.challengeZero` is true on a creature whose EL is 0, so
 *          that a core able to store EL 0 (3.719.1 on) reads it as 0 and not
 *          as a blank box. Older cores ignore the field.
 *
 * The twelve approved values are listed in
 * reports/Fiends-and-Fables-Prime-0.47.1-Report.md. No statistic, ability,
 * item, ID or description is changed. Idempotent; --check reports what would
 * change and exits 1 if anything would.
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw, writeRaw, assemble, flatten } from "./lib/packs.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHECK = process.argv.includes("--check");
const SCOPE = "fiends-and-fables-prime";
const TABLE = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "codex-el-0.47.1.json"), "utf8"));
export const AUDIT = "2026-11-28";

export function codexFlag(row) {
  return { audit: AUDIT, level: row.level, dp: row.dp, dpLow: row.dpLow, dpHigh: row.dpHigh, percentOfBenchmark: row.pct, benchmark: 250,
    xpm: row.xpm, effectiveLevel: row.codexEL, effectiveLevelLow: row.elLow, effectiveLevelHigh: row.elHigh,
    approvedComponents: row.approvedRows, estimatedComponents: row.estimatedRows, unresolvedComponents: row.unresolvedRows,
    status: row.firm ? "applied" : "provisional", printedEffectiveLevel: row.printedEL, classFeats: "free (ruling of 28 November 2026)", approvedValues: "twelve component values approved 28 November 2026" };
}

async function main() {
  const dir = path.join(ROOT, "packs", "creatures");
  const rows = await readRaw(dir);
  const { top } = assemble(rows);
  const log = []; const missing = []; let el = 0, rerated = 0, restored = 0, dp = 0, flag = 0, zero = 0; const seen = new Set();
  for (const { kind, doc: actor } of top) {
    if (kind !== "actors") continue;
    const row = TABLE[actor._id];
    if (!row || row.name !== actor.name) { missing.push(`${actor.name} (${actor._id})`); continue; }
    seen.add(actor._id);
    actor.system.gm ??= {};
    const was = Number(actor.system.gm.challenge ?? 0);
    if (was !== row.el) {
      actor.system.gm.challenge = row.el; el++;
      if (row.firm && row.el !== row.printedEL) rerated++; else restored++;
      log.push(`EL-01: ${actor.name} (level ${row.level}): stored EL ${was || "blank"} → ${row.el} (${row.firm ? `Codex, ${row.dp} DP, ${row.pct}%` : "printed; Codex result provisional"}; printed ${row.printedEL}).`);
    }
    const wantDP = row.firm ? row.dp : 0;
    if (Number(actor.system.gm.dp ?? 0) !== wantDP) { actor.system.gm.dp = wantDP; dp++; }
    actor.flags ??= {}; actor.flags[SCOPE] ??= {};
    const want = codexFlag(row);
    if (JSON.stringify(actor.flags[SCOPE].codex) !== JSON.stringify(want)) { actor.flags[SCOPE].codex = want; flag++; }
    if (row.el === 0 && actor.system.gm.challengeZero !== true) { actor.system.gm.challengeZero = true; zero++; }
    if (row.el !== 0 && "challengeZero" in actor.system.gm) { delete actor.system.gm.challengeZero; zero++; }
  }
  for (const id of Object.keys(TABLE)) if (!seen.has(id)) missing.push(`${TABLE[id].name} (${id}) is in the table but not in the pack`);
  log.push(`EL-01: ${el} stored ELs changed (${rerated} to a firm Codex EL that differs from the printed one, ${restored} others).`, `EL-02: ${dp} DP fields set.`, `EL-03: ${flag} audit records written.`, `EL-05: ${zero} EL 0 markers changed.`);
  for (const m of missing) log.push(`REFUSED: ${m}`);
  const out = flatten(top);
  const same = out.size === rows.size && [...out].every(([k, v]) => JSON.stringify(v) === JSON.stringify(rows.get(k)));
  console.log(same ? "No changes." : log.join("\n"));
  if (missing.length) process.exit(3);
  if (!same && !CHECK) await writeRaw(dir, out);
  if (CHECK && !same) process.exit(1);
}
if (import.meta.url === `file://${process.argv[1]}`) main().catch((e) => { console.error(e); process.exit(2); });
