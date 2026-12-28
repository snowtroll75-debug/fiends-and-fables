/** Fiends & Fables Prime 0.50.7 — verifier for tools/primary-casters-0.50.7.mjs. `node tools/verify-primary-casters-0.50.7.mjs` */
import path from "node:path";
import { readRaw, assemble } from "./lib/packs.mjs";
import { CASTERS } from "./primary-casters-0.50.7.mjs";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), ".."); let pass = 0; const failures = [];
const check = (label, ok, detail = "") => { if (ok) pass++; else failures.push(`${label}${detail ? `: ${detail}` : ""}`); };
const creatures = assemble(await readRaw(path.join(ROOT, "packs", "creatures"))).top.filter((t) => t.kind === "actors").map((t) => t.doc);
check("294 creatures", creatures.length === 294);
for (const [name, [level, printed, ability]] of Object.entries(CASTERS)) {
  const a = creatures.find((c) => c.name === name); const rows = a.items.find((i) => i.type === "class").system.progression; const pp = a.system.resources.pp;
  check(`${name}: Primary on every row`, rows.length === 20 && rows.every((r) => r.casterLevel === r.level && r.bsb === r.level && r.pp === 4 * r.level));
  check(`${name}: its own Caster Level is its level`, a.system.identity.level === level && a.system.magic.casterLevel === level);
  check(`${name}: Power Points held once`, pp.base === 0 && pp.max === 4 * level + ability && pp.value === pp.max, JSON.stringify(pp));
  check(`${name}: the printed figures are kept`, a.flags["fiends-and-fables-prime"].published.variantMagic.casterLevel === printed && a.flags["fiends-and-fables-prime"].casterRuling.printed === printed);
  check(`${name}: the repertoire card`, a.items.find((i) => i.name === "Learned Spell Repertoire").system.description.includes(`maximum PP ${level}`));
}
// No class table in the catalogue leaves its own progression on a single row any more.
for (const a of creatures) for (const c of a.items.filter((i) => i.type === "class")) { const off = c.system.progression.filter((r) => Number(r.casterLevel) !== Number(r.level)); check(`${a.name}: no stray row`, off.length === 0 || off.length > 3, off.map((r) => r.level).join()); }
console.log(`${pass} checks passed, ${failures.length} failed.`); if (failures.length) { console.log(failures.join("\n")); process.exit(1); }
