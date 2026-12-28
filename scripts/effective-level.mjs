/*
 * Fiends & Fables Prime — Development Points to Effective Level (0.48.0).
 *
 * Pure functions, no Foundry globals, so they run under Node in
 * tests/effective-level.test.mjs exactly as they run in the client.
 *
 * WHY THIS EXISTS. Applying a template changed a creature's statistics and
 * left its Effective Level where it was (balance audit, 28 November 2026).
 * Chapter 9 of the Creature Codex says the EL is recalculated whenever the
 * complete DP total changes, and a flat "+2 EL" cannot be right: the same DP
 * is worth more EL on a higher-level creature. So a template now adds its DP
 * to the creature's stored total and Chapter 9 is applied again.
 *
 * The DP values are in template-dp-data.mjs (generated; approved by Graham
 * on 28 November 2026).
 */

import { TEMPLATE_DP, TYPE_DP, SIZE_DP, FLY_ACCESS } from "./template-dp-data.mjs";
import { DRAGON_BASE_LEVEL, DRAGON_DRIVEN, PUBLISHED_DRAGONS, SPECIES_FIXED } from "./dragon-dp-data.mjs";

export const BENCHMARK = 250;

/**
 * Chapter 9: the XP Multiplier and Effective Level for a DP total.
 * 90% to 110% of the benchmark inclusive is no adjustment; each further
 * 20 points, or part of 20, is 0.1. The printed table stops at -0.5.
 * Integer arithmetic on thousandths of a DP, so a band edge is exact.
 */
export function chapterNine(dp, level, benchmark = BENCHMARK) {
  const n = BigInt(Math.round(Number(dp) * 1000));
  const d = BigInt(benchmark) * 1000n;
  const ceil = (a, b) => (a + b - 1n) / b;
  let steps = 0n;
  if (n * 100n > 110n * d) steps = ceil(n * 100n - 110n * d, 20n * d);
  else if (n * 100n < 90n * d) steps = -ceil(90n * d - n * 100n, 20n * d);
  if (steps < -5n) steps = -5n;
  const lv = BigInt(Math.max(0, Math.floor(Number(level) || 0)));
  const el = Number(lv * (10n + steps) / 10n);
  return { percent: Number(n) * 100 / Number(d), xpm: Number(steps) / 10, effectiveLevel: Math.max(0, el) };
}

/** The ability-modifier table, continued beyond ±4 by approved value 1. */
export function abilityDP(modifier) {
  const v = Math.trunc(Number(modifier) || 0);
  const table = { "-4": -9, "-3": -7, "-2": -5, "-1": -3, "0": 0, "1": 4, "2": 9, "3": 15, "4": 22 };
  if (v >= -4 && v <= 4) return table[String(v)];
  if (v > 4) { let dp = 22; for (let k = 5; k <= v; k += 1) dp += 8 + (k - 5); return dp; }
  return -9 - 2 * (-4 - v);
}

const baseName = (name) => String(name ?? "").trim().toLowerCase().replace(/\s*\(.*?\)\s*$/, "").replace(/s$/, "");
const round1 = (n) => Math.round(n * 10) / 10;

/**
 * A plain snapshot of the things a template's value depends on. Taken from
 * the actor BEFORE the template touches it.
 *
 * @param {object} actor a Foundry actor, or a plain object of the same shape
 */
export function snapshotOf(actor) {
  const sys = actor?.system ?? {};
  const items = Array.from(actor?.items ?? []);
  const speed = (v) => (v && typeof v === "object") ? Number(v.total ?? v.base ?? 0) || 0 : Number(v) || 0;
  const abilities = {};
  for (const key of ["strength", "constitution", "dexterity", "intelligence", "wisdom", "charisma"]) {
    const a = sys.attributes?.[key] ?? {};
    abilities[key] = { racial: Number(a.racial) || 0, total: Number.isFinite(Number(a.total)) ? Number(a.total) : (Number(a.base) || 0) };
  }
  return {
    type: String(items.find((i) => i.type === "creature-type")?.name ?? sys.details?.creatureType ?? "").trim().toLowerCase(),
    size: String(sys.identity?.size ?? "medium").trim().toLowerCase(),
    level: Math.max(0, Math.floor(Number(sys.identity?.level) || 0)),
    land: speed(sys.combat?.movement?.land),
    fly: speed(sys.combat?.movement?.fly),
    abilities,
    senses: items.filter((i) => i.type === "ability").map((i) => baseName(i.name)),
    attacks: items.filter((i) => i.type === "weapon" && i.system?.natural).map((i) => baseName(i.name))
  };
}

/**
 * The DP a template adds to THIS creature: the approved components, with the
 * ones that depend on the creature worked out from its snapshot.
 *
 * @returns {{ total: number, reference: number, rows: Array<{label, dp, reference, note?}> } | null}
 */
export function templateDP(key, snapshot) {
  const def = TEMPLATE_DP[key];
  if (!def) return null;
  const s = snapshot ?? {};
  const rows = def.rows.map((row) => {
    const v = row.varies;
    if (!v) return { label: row.label, dp: row.dp, reference: row.dp };
    let dp = row.dp;
    let note = "";
    if (v.kind === "type") {
      if (s.type === "undead") { dp = 0; note = "already Undead"; }
      else {
        const from = TYPE_DP[s.type];
        dp = TYPE_DP.undead - (from ?? 0);
        note = from === undefined ? "replaced type not recognised; nothing taken off" : (from ? `less the ${s.type} type (${from})` : "");
      }
    } else if (v.kind === "mod") {
      const racial = s.abilities?.[v.ability]?.racial ?? 0;
      dp = abilityDP(racial + v.value) - abilityDP(racial);
      if (racial) note = `from a racial modifier of ${racial > 0 ? "+" : ""}${racial}`;
    } else if (v.kind === "set") {
      const a = s.abilities?.[v.ability] ?? { racial: 0, total: 0 };
      dp = abilityDP(a.racial + (v.value - a.total)) - abilityDP(a.racial);
      note = `from a score of ${a.total > 0 ? "+" : ""}${a.total}`;
    } else if (v.kind === "sense") {
      if ((s.senses ?? []).includes(baseName(v.name))) { dp = 0; note = "already has it"; }
    } else if (v.kind === "attack") {
      if ((s.attacks ?? []).includes(baseName(v.name))) { dp = 0; note = "already has it"; }
    } else if (v.kind === "size") {
      dp = (SIZE_DP[v.size] ?? 0) - (SIZE_DP[s.size] ?? 0);
      if (s.size && s.size !== "medium") note = `from ${s.size}`;
    } else if (v.kind === "fly" || v.kind === "flyLand") {
      const target = v.kind === "fly" ? v.speed : (s.land || 25);
      const had = s.fly || 0;
      dp = had > 0 ? Math.max(0, (target - had) / 5) : FLY_ACCESS + target / 5;
      if (had > 0) note = `already flies at ${had} ft`;
      else if (v.kind === "flyLand" && target !== 25) note = `land Speed ${target} ft`;
    }
    return { label: row.label, dp: round1(dp), reference: row.dp, ...(note ? { note } : {}) };
  });
  return { total: round1(rows.reduce((sum, r) => sum + r.dp, 0)), reference: def.reference, rows };
}

/**
 * What applying a template does to a creature's stored EL and DP.
 *
 * @param {string} key      template key
 * @param {object} snapshot snapshotOf(actor), taken before the template
 * @param {{dp:number, challenge:number, challengeZero?:boolean}} gm the actor's stored GM fields
 * @returns {{ recalculated: boolean, reason?: string, templateDP: number, rows, before, after? }}
 */
export function templateOutcome(key, snapshot, gm = {}) {
  const value = templateDP(key, snapshot);
  if (!value) return null;
  const before = { dp: Number(gm.dp) || 0, challenge: Math.max(0, Math.floor(Number(gm.challenge) || 0)), challengeZero: gm.challengeZero === true };
  const base = { templateDP: value.total, reference: value.reference, rows: value.rows, before };
  if (!(before.dp > 0)) return { ...base, recalculated: false, reason: "no-dp" };
  const dp = round1(before.dp + value.total);
  const nine = chapterNine(dp, snapshot.level);
  return { ...base, recalculated: true, after: { dp, challenge: nine.effectiveLevel, challengeZero: nine.effectiveLevel === 0, percent: nine.percent, xpm: nine.xpm } };
}

/** The Effective Level a stored pair of fields means (core 3.719.1's rule). */
export function storedEffectiveLevel(gm, level) {
  const typed = Math.max(0, Math.floor(Number(gm?.challenge) || 0));
  if (typed > 0) return typed;
  if (gm?.challengeZero === true) return 0;
  return Math.max(0, Math.floor(Number(level) || 0));
}

/**
 * TRUE DRAGONS (0.49.0). What advancing a dragon does to its stored EL and DP.
 *
 * A dragon's DP is two parts. The Dragon Level Table sets one (size, Speeds,
 * ability modifiers, natural DR, natural attacks, progression abilities,
 * repertoire); advancement never touches the other (type, class, breath, High
 * Magic, whatever is particular to the actor). Advancing keeps the second and
 * replaces the first with the table's figure for the new step.
 *
 * Where the untouched part comes from, in order:
 *   1. the figure the framework recorded the last time it advanced this dragon;
 *   2. a published dragon that has not been advanced: its stored DP less the
 *      audited table-driven part of that published dragon;
 *   3. a dragon an older version advanced (its stored DP is stale): the
 *      species' own figure;
 *   4. otherwise nothing can be said, and the EL is left alone.
 *
 * @param {{species:string, from:object|null, to:number}} move  `from` is the dragon flag before the advance
 * @param {{dp:number, challenge:number, challengeZero?:boolean}} gm
 */
export function dragonOutcome({ species, from, to }, gm = {}) {
  const table = DRAGON_DRIVEN[species];
  const step = Math.trunc(Number(to));
  if (!table || !(step >= 0 && step < table.length)) return null;
  const level = DRAGON_BASE_LEVEL[species] + step;
  const before = { dp: Number(gm.dp) || 0, challenge: Math.max(0, Math.floor(Number(gm.challenge) || 0)), challengeZero: gm.challengeZero === true };
  const base = { driven: table[step], level, before };
  let fixed = null;
  let source = "";
  if (Number.isFinite(Number(from?.dpFixed)) && from?.dpFixed !== null && from?.dpFixed !== undefined) { fixed = Number(from.dpFixed); source = "recorded"; }
  else if (before.dp > 0 && from?.builtInExample !== false && PUBLISHED_DRAGONS[`${species}:${from?.advancement}`]) {
    const published = PUBLISHED_DRAGONS[`${species}:${from.advancement}`];
    // A copy placed before 0.50.8 stores the total without its Initiative bonus.
    const older = published.initiative && before.dp === round1(published.dp - published.initiative) ? published.initiative : 0;
    fixed = round1(before.dp - published.driven + older); source = "published";
  }
  else if (before.dp > 0 && from?.builtInExample === false && SPECIES_FIXED[species] !== undefined) { fixed = SPECIES_FIXED[species]; source = "species"; }
  if (fixed === null) return { ...base, recalculated: false, reason: "no-basis" };
  const dp = round1(fixed + table[step]);
  const nine = chapterNine(dp, level);
  return { ...base, recalculated: true, fixed, source, after: { dp, challenge: nine.effectiveLevel, challengeZero: nine.effectiveLevel === 0, percent: nine.percent, xpm: nine.xpm } };
}
