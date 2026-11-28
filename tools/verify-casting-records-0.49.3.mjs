/**
 * Fiends & Fables Prime 0.49.3 — verifier for tools/casting-records-0.49.3.mjs.
 *
 *   node tools/verify-casting-records-0.49.3.mjs
 */
import path from "node:path";
import { readRaw, assemble } from "./lib/packs.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const MODULE = "fiends-and-fables-prime";
let pass = 0; const failures = [];
const check = (label, ok, detail = "") => { if (ok) pass++; else failures.push(`${label}${detail ? `: ${detail}` : ""}`); };
const creatures = assemble(await readRaw(path.join(ROOT, "packs", "creatures"))).top.filter((t) => t.kind === "actors").map((t) => t.doc);
check("294 creatures", creatures.length === 294);
const MOVED = { "Cyclops": 2, "Doctus": 2, "Lustrian Khrissk": 3, "Nixie": 3, "Oceanidh Hunter": 3, "Pixie": 2, "Triclops": 14, "Unicorn": 3, "Zylar": 8 };
const CLEARED = ["Banshee Dirge Singer", "Cloud Giant Shaman", "Fire Giant Shaman", "Frost Giant Shaman", "Hill Giant Shaman", "Stone Giant Shaman", "Storm Giant Shaman"];
const changesOf = (effect) => (effect?.system?.changes?.length ? effect.system.changes : effect?.changes) ?? [];
for (const actor of creatures) {
  // The core clears these own fields when it applies a class's grants; a published creature must not rely on any of them.
  const s = actor.system;
  check(`${actor.name}: no Base Spell Bonus in the own field`, Number(s.magic?.bsb ?? 0) === 0, `${s.magic?.bsb}`);
  check(`${actor.name}: no other class-owned own field`, !Number(s.combat?.bab?.base ?? 0) && !Number(s.combat?.bdb?.class ?? 0)
    && !["fortitude", "reflex", "will"].some((k) => Number(s.combat?.saves?.[k]?.class ?? 0)));
  const items = actor.items.filter((i) => i.flags?.[MODULE]?.key === "system.magic.bsb");
  const expected = MOVED[actor.name];
  check(`${actor.name}: BSB calibration items`, items.length === (expected ? 1 : 0), String(items.length));
  if (expected && items[0]) {
    const item = items[0]; const changes = (item.effects ?? []).flatMap(changesOf);
    check(`${actor.name}: one effect adding ${expected} to the BSB`, item.effects.length === 1 && changes.length === 1 && changes[0].key === "system.magic.bsb"
      && Number(changes[0].value) === expected && (changes[0].mode === 2 || changes[0].type === "add") && item.effects[0].transfer === true && item.effects[0].disabled === false, JSON.stringify(changes));
    check(`${actor.name}: named and flagged as a calibration`, item.name === "Source Stat Calibration" && item.flags[MODULE].sourceCalibration === true && item.flags[MODULE].value === expected);
  }
  const ids = actor.items.map((i) => i._id);
  check(`${actor.name}: item ids unique and 16 characters`, new Set(ids).size === ids.length && ids.every((id) => /^[A-Za-z0-9]{16}$/.test(id)));
}
for (const name of CLEARED) check(`${name}: present, with no BSB calibration`, creatures.some((c) => c.name === name));
const PP = { "Lustrian Khrissk": [21, 18, { auraOfPowerGranted: 6 }], "Mournkin": [27, 24, { auraOfPowerGranted: 6, divineKnightPPGranted: 6 }] };
for (const [name, [pp, base, records]] of Object.entries(PP)) {
  const actor = creatures.find((c) => c.name === name); const r = actor.system.resources.pp;
  check(`${name}: ${pp} Power Points stored`, r.max === pp && r.value === pp && r.base === base, JSON.stringify(r));
  check(`${name}: the core's records`, Object.entries(records).every(([k, v]) => actor.flags["trg-prime"]?.[k] === v));
  check(`${name}: level 6, so each feat gives 6`, Number(actor.system.identity.level) === 6);
  check(`${name}: the book's 15 kept as ppBook`, actor.flags[MODULE].published.ppBook === 15 && actor.flags[MODULE].published.pp === pp);
  for (const feat of Object.keys(records)) check(`${name}: has the feat for ${feat}`, actor.items.some((i) => i.type === "feat" && i.name === (feat === "auraOfPowerGranted" ? "Aura of Power" : "Divine Knight")));
}
// No other creature has one of those feats without its record.
for (const actor of creatures) for (const [feat, flag] of [["Aura of Power", "auraOfPowerGranted"], ["Divine Knight", "divineKnightPPGranted"], ["Inner Reserve", "innerReserveHPGranted"]]) {
  if (actor.items.some((i) => i.type === "feat" && i.name === feat)) check(`${actor.name}: ${feat} has its record`, actor.flags?.["trg-prime"]?.[flag] !== undefined);
}
console.log(`${pass} checks passed, ${failures.length} failed.`);
if (failures.length) { console.log(failures.join("\n")); process.exit(1); }
