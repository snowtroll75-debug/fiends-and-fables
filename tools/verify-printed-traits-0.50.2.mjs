/**
 * Verifies Fiends & Fables Prime 0.50.2 (tools/printed-traits-0.50.2.mjs).
 *   CLASSIC_LEVEL_ROOT=<folder with classic-level> node tools/verify-printed-traits-0.50.2.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw, assemble } from "./lib/packs.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
let pass = 0; const failures = [];
const check = (label, ok, detail = "") => { if (ok) pass++; else failures.push(`${label}${detail ? `: ${detail}` : ""}`); };
const strip = (d) => String(d ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const { top } = assemble(await readRaw(path.join(ROOT, "packs", "creatures")));
const actors = top.filter((t) => t.kind === "actors").map((t) => t.doc);
const table = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "printed-traits-0.50.2.json"), "utf8")).abilities;

check("294 creatures", actors.length === 294, String(actors.length));
check("8 abilities in the table", table.length === 8, String(table.length));
for (const row of table) {
  const item = actors.find((a) => a._id === row.actor)?.items.find((i) => i._id === row.item);
  check(`${row.creature}: ${row.name} carries ${row.traits}`, item?.system?.traits === row.traits, item?.system?.traits);
  const printed = row.printed.slice(1, -1).split(",").map((t) => t.trim().toLowerCase());
  check(`${row.creature}: ${row.name} — every filled trait is one it prints, and no other`, JSON.stringify(row.traits.split(",").map((t) => t.trim().toLowerCase())) === JSON.stringify(printed));
}
check("the Marilith's Aura of Command carries the Aura trait", table.some((r) => r.creature === "Marilith" && r.name === "Aura of Command" && /\bAura\b/.test(r.traits)));
// No blank Traits field is left on an item whose text prints a trait list after its name or AP cost.
const left = [];
for (const a of actors) for (const i of a.items) {
  if (!("traits" in (i.system ?? {})) || String(i.system.traits ?? "").trim()) continue;
  const re = new RegExp(`^(?:${esc(i.name)}\\s*)?(?:Action\\s*)?(?:\\d+\\s*AP\\.?\\s*)?\\(([a-z][a-z ,\\-]*)\\)`, "i");
  if (re.test(strip(i.system?.description?.value ?? i.system?.description))) left.push(`${a.name}: ${i.name}`);
}
check("no blank Traits field left where the text prints traits", left.length === 0, left.join("; "));

if (failures.length) { console.log(`verify-printed-traits-0.50.2: ${pass} passed, ${failures.length} FAILED`); for (const f of failures) console.log(`  ✗ ${f}`); process.exit(1); }
console.log(`verify-printed-traits-0.50.2: ${pass} checks — all green.`);
