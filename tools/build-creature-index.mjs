#!/usr/bin/env node
/**
 * Fiends & Fables Prime — builds data/creature-type-index.json from the
 * Creatures pack (0.50.0).
 *
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> node tools/build-creature-index.mjs [--check]
 *
 * The Creatures compendium filter reads this index so it never has to open
 * 294 actors to fill its list. Each row: id, name, Creature Type (the name of
 * the actor's creature-type item), level (system.identity.level) and EL — read
 * the way the core's encounter tools read it (rewards.mjs effectiveLevelOf):
 * a stored system.gm.challenge above 0, else 0 when challengeZero is set, else
 * the level. The same readings as scripts/creature-compendium-filter.mjs.
 *
 * 0.50.0's README names this tool; it was not in the source until it was
 * restored on 17 December 2026, rebuilt to reproduce the 0.50.1 index exactly.
 * --check compares instead of writing and exits 1 on any difference.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readRaw, assemble } from "./lib/packs.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "data", "creature-type-index.json");
const check = process.argv.includes("--check");

const whole = (value) => {
  const n = Math.trunc(Number(value));
  return Number.isFinite(n) ? n : null;
};
const levelOf = (a) => {
  const raw = a.system?.identity?.level;
  if (raw === undefined || raw === null || raw === "") return null;
  const n = whole(raw);
  return n === null ? null : Math.max(0, n);
};
const elOf = (a) => {
  const gm = a.system?.gm ?? {};
  const typed = whole(gm.challenge);
  if (typed !== null && typed > 0) return typed;
  if (gm.challengeZero === true) return 0;
  return levelOf(a);
};
const typeOf = (a) => String((a.items ?? []).find((i) => i?.type === "creature-type")?.name ?? "").trim();

const { top } = assemble(await readRaw(path.join(ROOT, "packs", "creatures")));
const rows = top
  .filter((t) => t.kind === "actors")
  .map((t) => t.doc)
  .map((a) => ({ id: a._id, name: a.name, type: typeOf(a), level: levelOf(a), el: elOf(a) }))
  .sort((p, q) => p.name.localeCompare(q.name, "en") || p.id.localeCompare(q.id));
const text = `${JSON.stringify(rows, null, 2)}\n`;

if (check) {
  const same = fs.existsSync(OUT) && fs.readFileSync(OUT, "utf8") === text;
  console.log(same ? `build-creature-index: the index matches the pack (${rows.length} creatures).` : "build-creature-index: the index does NOT match the pack.");
  process.exit(same ? 0 : 1);
}
fs.writeFileSync(OUT, text);
console.log(`build-creature-index: wrote ${rows.length} creatures.`);
