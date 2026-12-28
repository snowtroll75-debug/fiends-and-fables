/**
 * Fiends & Fables Prime 0.50.4 — verify the stored figures written by
 * tools/categories-0.50.4.mjs. Exits non-zero on the first difference.
 *
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> node tools/verify-categories-0.50.4.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw, assemble } from "./lib/packs.mjs";
import { chapterNine } from "../scripts/effective-level.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const { top } = assemble(await readRaw(path.join(ROOT, "packs", "creatures")));
const actors = top.filter((t) => t.kind === "actors").map((t) => t.doc);
const table = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "categories-0.50.4.json"), "utf8"));
const fail = (m) => { console.error(`FAIL ${m}`); process.exit(1); };
if (actors.length !== 294) fail(`${actors.length} creatures, expected 294`);
if (table.creatures.length !== 23) fail(`${table.creatures.length} rows, expected 23`);
// 0.50.8 raised twelve creatures for a built-in Initiative bonus (tools/verify-initiative-0.50.8.mjs).
const LATER = new Map(JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "initiative-0.50.8.json"), "utf8")).creatures.map((r) => [r.id, r]));
for (const old of table.creatures) {
  const row = LATER.has(old.id) ? { ...old, dp: LATER.get(old.id).dp, effectiveLevel: LATER.get(old.id).effectiveLevel } : old;
  const actor = actors.find((a) => a._id === row.id);
  if (!actor || actor.name !== row.name) fail(`${row.name}: not found`);
  const gm = actor.system.gm; const level = Number(actor.system.identity.level);
  const el = Number(gm.challenge) > 0 ? Number(gm.challenge) : gm.challengeZero === true ? 0 : level;
  const record = actor.flags["fiends-and-fables-prime"].codex;
  if (Number(gm.dp) !== row.dp) fail(`${row.name}: stored ${gm.dp} DP, expected ${row.dp}`);
  if (el !== row.effectiveLevel) fail(`${row.name}: stored EL ${el}, expected ${row.effectiveLevel}`);
  if (chapterNine(row.dp, level).effectiveLevel !== row.effectiveLevel) fail(`${row.name}: ${row.dp} DP at level ${level} is not EL ${row.effectiveLevel}`);
  if (record.dp !== row.dp || record.effectiveLevel !== row.effectiveLevel || !record.categories0504) fail(`${row.name}: audit record not updated`);
}
// Every creature: the audit record agrees with the stored figures.
for (const actor of actors) {
  const record = actor.flags?.["fiends-and-fables-prime"]?.codex;
  if (record && Number.isFinite(record.dp) && Number(actor.system.gm.dp) !== record.dp) fail(`${actor.name}: gm.dp ${actor.system.gm.dp}, audit record ${record.dp}`);
}
console.log(`verify-categories-0.50.4: 23 creatures hold the Codex 0.4.0 figures; 294 audit records agree with the stored Development Points`);
