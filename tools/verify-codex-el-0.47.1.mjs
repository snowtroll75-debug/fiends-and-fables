/**
 * Verifies Fiends & Fables Prime 0.47.1 (tools/codex-el-0.47.1.mjs).
 *
 *   node tools/verify-codex-el-0.47.1.mjs [<path to a 0.46.2 packs/creatures folder>]
 *
 * 1. Every creature's stored EL, DP, EL 0 marker and audit record match the table.
 * 2. Each Codex EL in the table is reproduced here from its DP by Chapter 9:
 *    percentage of 250, XPM band, floor(level x (1 + XPM)), minimum 0.
 * 3. With a 0.46.2 pack given: nothing else in the pack changed — same keys,
 *    and every row identical once the written fields are set aside.
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw } from "./lib/packs.mjs";
import { codexFlag } from "./codex-el-0.47.1.mjs";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SCOPE = "fiends-and-fables-prime";
const TABLE = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "codex-el-0.47.1.json"), "utf8"));
const fails = []; const ok = (cond, text) => { if (!cond) fails.push(text); };
const AS_WRITTEN = process.env.VERIFY_AS_WRITTEN === "1";
function chapter9(dp, level) { const n = BigInt(Math.round(dp * 1000)), d = 250000n; const ceil = (a, b) => (a + b - 1n) / b; let s = 0n;
  if (n * 100n > 110n * d) s = ceil(n * 100n - 110n * d, 20n * d); else if (n * 100n < 90n * d) s = -ceil(90n * d - n * 100n, 20n * d);
  if (s < -5n) s = -5n; return Math.max(0, Number(BigInt(level) * (10n + s) / 10n)); }
const rows = await readRaw(path.join(ROOT, "packs", "creatures"));
let actors = 0, firm = 0;
for (const [k, a] of rows) { if (!k.startsWith("!actors!")) continue; actors++; const row = TABLE[a._id];
  ok(!!row, `${a.name}: not in the table`); if (!row) continue;
  ok(Number(a.system.identity.level) === row.level, `${a.name}: level ${a.system.identity.level} is not the audited ${row.level}`);
  // SUPERSEDED BY 0.47.2, FOR EVERY CREATURE. That version wrote a new table, so the stored Effective
  // Level, Development Points and audit record of all 294 creatures are its figures (and later
  // versions') and are checked by tools/verify-codex-el-0.47.2.mjs. Comparing the pack with this table
  // has failed since 0.47.2. Set VERIFY_AS_WRITTEN=1 to run these checks against a 0.47.1 pack.
  if (AS_WRITTEN) {
    ok(a.system.gm.challenge === row.el, `${a.name}: stored EL ${a.system.gm.challenge}, expected ${row.el}`);
    ok(a.system.gm.dp === (row.firm ? row.dp : 0), `${a.name}: stored DP ${a.system.gm.dp}`);
    ok((a.system.gm.challengeZero === true) === (row.el === 0) && (row.el === 0 || !("challengeZero" in a.system.gm)), `${a.name}: EL 0 marker ${a.system.gm.challengeZero} at EL ${row.el}`);
    ok(JSON.stringify(a.flags?.[SCOPE]?.codex) === JSON.stringify(codexFlag(row)), `${a.name}: audit record differs`);
  }
  ok(chapter9(row.dp, row.level) === row.codexEL, `${a.name}: Chapter 9 gives ${chapter9(row.dp, row.level)} from ${row.dp} DP, table says ${row.codexEL}`);
  ok(chapter9(row.dpLow, row.level) === row.elLow && chapter9(row.dpHigh, row.level) === row.elHigh, `${a.name}: range ELs do not follow from the DP range`);
  ok(row.firm === (row.elLow === row.elHigh && row.elLow === row.codexEL), `${a.name}: firm flag inconsistent`);
  if (row.firm) { firm++; ok(row.el === row.codexEL, `${a.name}: firm but not at its Codex EL`); } else ok(row.el === row.printedEL, `${a.name}: provisional but not at its printed EL`);
  const printed = a.flags?.[SCOPE]?.published?.effectiveLevel ?? a.flags?.[SCOPE]?.published?.el; ok(Number(printed) === row.printedEL, `${a.name}: recorded published EL ${printed}, table ${row.printedEL}`); }
ok(actors === 294 && Object.keys(TABLE).length === 294, `expected 294 creatures, found ${actors} in the pack and ${Object.keys(TABLE).length} in the table`);
if (process.argv[2]) { const old = await readRaw(process.argv[2]); let touched = 0;
  ok(old.size === rows.size, `row count ${old.size} → ${rows.size}`);
  const strip = (v) => { const c = structuredClone(v); if (c?.system?.gm) { delete c.system.gm.challenge; delete c.system.gm.dp; delete c.system.gm.challengeZero; } if (c?.flags?.[SCOPE]) { delete c.flags[SCOPE].codex; if (c.name === "Flame Drake" && c.flags[SCOPE].published) delete c.flags[SCOPE].published.effectiveLevel; } return JSON.stringify(c); };
  for (const [k, v] of rows) { const o = old.get(k); if (o === undefined) { fails.push(`new row ${k}`); continue; }
    if (JSON.stringify(o) !== JSON.stringify(v)) { touched++; ok(k.startsWith("!actors!") && strip(o) === strip(v), `${k} (${v.name}): changed outside the EL, DP, EL 0 marker and audit fields`); } }
  console.log(`Compared with 0.46.2: ${touched} actor rows differ, each only in the EL, DP, EL 0 marker and audit fields; ${rows.size - touched} rows identical.`); }
console.log(fails.length ? `FAILED (${fails.length}):\n` + fails.slice(0, 40).join("\n") : `PASS: ${actors} creatures in the 0.47.1 table (${firm} firm, ${actors - firm} at their printed EL)${AS_WRITTEN ? "; the pack holds its figures" : "; stored figures superseded by 0.47.2 and checked by verify-codex-el-0.47.2"}.`);
process.exit(fails.length ? 1 : 0);
