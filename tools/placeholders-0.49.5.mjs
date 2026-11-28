/**
 * Fiends & Fables Prime 0.49.5 — placeholder text, Azur's printed DR, and
 * constant innate spells priced as constant (Graham, 28 November 2026).
 *
 *   node tools/placeholders-0.49.5.mjs [--check] [--data-only]
 *
 * A. PLACEHOLDER TEXT. Sixteen items on Cave Bear, Behir, Bulette, Blink Dog and
 *    Blink Dog, Alpha carried "[INTERIM PLACEHOLDER — content restored from a
 *    donor creature during the Aug 2026 pack repair ...]". Each was checked
 *    against the Fiends & Fables 3.0 book:
 *      - thirteen already say what the book prints (attack bonus, damage,
 *        traits, action cost, effect); only the marker is removed;
 *      - three attack descriptions still quoted the donor creature's line and
 *        are corrected to the book's (the attack's own numbers were right):
 *          Bulette Bite and Claw: "+19" was the Behir's; the book prints +17;
 *          Blink Dog, Alpha Bite: "+7, 1d8+4" was the Blink Dog's; the book
 *          prints +11, 1d10+4.
 * B. AZUR. The record of the printed block said DR 2; the book prints DR 6
 *    (Chest 4, Natural 2). The record is corrected. The creature already has
 *    both; nothing in play changes, and its DP does not change (the natural 2
 *    is its Iron Hide feat's).
 * C. CONSTANT INNATE SPELLS. The module records a spell the book prints as
 *    "(constant)" in its own usage flag, because the core has no constant
 *    frequency. The audit read those as at will (2 DP too few each) and, on
 *    the two Blink Dogs, as costing Power Points (6 DP too few). No creature
 *    data changes for this: tools/data/constant-spells-0.49.5.json holds the
 *    corrected DP of the 38 creatures affected, from TRG Prime Codex 0.3.6.
 *    No Effective Level changes.
 *
 * No document id changes. Idempotent.
 */
import fs from "node:fs";
import path from "node:path";
import { readRaw, writeRaw, assemble, flatten } from "./lib/packs.mjs";
import { chapterNine } from "../scripts/effective-level.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHECK = process.argv.includes("--check");
const DATA_ONLY = process.argv.includes("--data-only");
const MODULE = "fiends-and-fables-prime";
const MARKER = /^\s*(<p>)?\s*\[INTERIM PLACEHOLDER[^\]]*\]\s*/;
const EXPECTED = { "Cave Bear": 3, "Behir": 9, "Bulette": 2, "Blink Dog": 1, "Blink Dog, Alpha": 1 };
/** creature -> item -> the book's line */
const REWRITE = {
  "Bulette": { "Bite": "Published Bite: +17, 2d12+7 piercing.", "Claw": "Published Claw: +17, 2d10+7 slashing." },
  "Blink Dog, Alpha": { "Bite": "Published Bite: +11, 1d10+4 piercing." }
};

async function main() {
  const dir = path.join(ROOT, "packs", "creatures");
  const { top } = assemble(await readRaw(dir));
  const actors = top.filter((t) => t.kind === "actors").map((t) => t.doc);
  const log = { markers: [], rewritten: [], azur: [], figures: [] };
  for (const actor of actors) {
    let n = 0;
    for (const item of actor.items) {
      const text = String(item.system?.description ?? "");
      if (!/INTERIM PLACEHOLDER/.test(text)) continue;
      if (!MARKER.test(text)) throw new Error(`${actor.name} / ${item.name}: placeholder marker not at the start of the description`);
      const lead = MARKER.exec(text)[1] ?? "";
      let body = text.replace(MARKER, "");
      const book = REWRITE[actor.name]?.[item.name];
      if (book && item.type === "weapon") { body = book; log.rewritten.push(`${actor.name} ${item.name}`); }
      item.system.description = lead + body;
      n++;
    }
    if (n) { if (EXPECTED[actor.name] !== n) throw new Error(`${actor.name}: ${n} placeholder items, expected ${EXPECTED[actor.name]}`); log.markers.push(`${actor.name} (${n})`); }
    if (actor.name === "Azur" && actor.flags[MODULE].published.dr !== 6) {
      if (actor.flags[MODULE].published.dr !== 2) throw new Error("Azur: printed DR record not as audited");
      actor.flags[MODULE].published.dr = 6; log.azur.push("2 to 6");
    }
  }
  if (!DATA_ONLY) {
    const table = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "data", "constant-spells-0.49.5.json"), "utf8"));
    for (const row of table.creatures) {
      const actor = actors.find((a) => a._id === row.id);
      if (!actor || actor.name !== row.name) throw new Error(`${row.name}: not found by id ${row.id}`);
      const gm = actor.system.gm; const level = Number(actor.system.identity.level);
      const el = Number(gm.challenge) > 0 ? Number(gm.challenge) : gm.challengeZero === true ? 0 : level;
      const nine = chapterNine(row.dp, level);
      if (nine.effectiveLevel !== el || row.effectiveLevel !== el) throw new Error(`${row.name}: ${row.dp} DP would be Effective Level ${nine.effectiveLevel}; it is stored as ${el}`);
      if (Number(gm.dp) === row.dp && actor.flags[MODULE].codex.dp === row.dp) continue;
      if (Number(gm.dp) !== row.dpBefore) throw new Error(`${row.name}: stored DP ${gm.dp} is not the ${row.dpBefore} this correction starts from`);
      log.figures.push(`${row.name} ${row.dpBefore} to ${row.dp}`);
      gm.dp = row.dp;
      const record = actor.flags[MODULE].codex;
      actor.flags[MODULE].codex = { ...record, dp: row.dp, dpLow: row.dp, dpHigh: row.dp, percentOfBenchmark: Math.round(row.dp / 250 * 10000) / 100,
        constantSpells: "0.49.5: innate spells the book prints as constant are priced as constant" };
    }
  }
  console.log(`A. placeholder markers removed: ${log.markers.join("; ") || "none"}`);
  console.log(`   descriptions corrected to the book: ${log.rewritten.join("; ") || "none"}`);
  console.log(`B. Azur printed DR record: ${log.azur.join("") || "no change"}`);
  console.log(`C. DP corrected for constant innate spells: ${log.figures.length}${log.figures.length ? ` (${log.figures.join("; ")})` : ""}`);
  if (!log.markers.length && !log.azur.length && !log.figures.length) { console.log("No changes."); return; }
  if (CHECK) process.exit(1);
  await writeRaw(dir, flatten(top));
}

main().catch((e) => { console.error(e); process.exit(2); });
