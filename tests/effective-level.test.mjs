// node tests/effective-level.test.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { chapterNine, abilityDP, templateDP, templateOutcome, snapshotOf, storedEffectiveLevel, dragonOutcome } from "../scripts/effective-level.mjs";
import { DRAGON_DRIVEN, PUBLISHED_DRAGONS, SPECIES_FIXED, DRAGON_BASE_LEVEL } from "../scripts/dragon-dp-data.mjs";
import { TEMPLATE_DP } from "../scripts/template-dp-data.mjs";

let n = 0;
const t = (name, fn) => { fn(); n += 1; };
const round = (x) => Math.round(x * 10) / 10;
const human = (over = {}) => ({ type: "humanoid", size: "medium", level: 10, land: 25, fly: 0, abilities: Object.fromEntries(["strength", "constitution", "dexterity", "intelligence", "wisdom", "charisma"].map((k) => [k, { racial: 0, total: 0 }])), senses: [], attacks: [], ...over });

t("Chapter 9: the band is inclusive at 90% and 110%", () => {
  assert.equal(chapterNine(225, 10).xpm, 0); assert.equal(chapterNine(275, 10).xpm, 0);
  assert.equal(chapterNine(224.9, 10).xpm, -0.1); assert.equal(chapterNine(275.1, 10).xpm, 0.1);
});
t("Chapter 9: each further 20 points or part of 20 is 0.1", () => {
  assert.equal(chapterNine(325, 10).xpm, 0.1); assert.equal(chapterNine(325.1, 10).xpm, 0.2);
  assert.equal(chapterNine(175, 10).xpm, -0.1); assert.equal(chapterNine(174.9, 10).xpm, -0.2);
});
t("Chapter 9: EL is the level times one plus the multiplier, rounded down, never below 0", () => {
  assert.equal(chapterNine(493.5, 10).effectiveLevel, 15);
  assert.equal(chapterNine(107, 1).effectiveLevel, 0);
  assert.equal(chapterNine(1, 20).xpm, -0.5);
});
t("Chapter 9 agrees with every stored creature in the 0.47.2 table", () => {
  const table = JSON.parse(fs.readFileSync(new URL("../tools/data/codex-el-0.47.2.json", import.meta.url), "utf8"));
  for (const row of Object.values(table)) assert.equal(chapterNine(row.dp, row.level).effectiveLevel, row.codexEL, row.name);
  assert.equal(Object.keys(table).length, 294);
});
t("ability table, continued by approved value 1", () => {
  assert.deepEqual([-6, -5, -4, 0, 1, 4, 5, 6, 8].map(abilityDP), [-13, -11, -9, 0, 4, 22, 30, 39, 60]);
});
t("the 13 reference totals are the approved ones", () => {
  const approved = { vampire: 243.5, ghost: 145.5, lich: 142, wereraven: 78.5, werebear: 77.5, skeleton: 69.5, werebat: 69, werecat: 67.5, werewolf: 52.5, wererat: 51.5, wereboar: 49, zombie: 36, mournkin: 22 }; // Life Sense is 3 DP, not 8 (ruling, 28 November 2026; 0.49.7)
  assert.deepEqual(Object.fromEntries(Object.keys(approved).map((k) => [k, TEMPLATE_DP[k].reference])), approved);
  assert.equal(Object.keys(TEMPLATE_DP).length, 13);
  for (const [key, total] of Object.entries(approved)) assert.equal(templateDP(key, human()).total, total, key);
});
t("an Undead creature pays nothing for becoming Undead; another type pays the difference", () => {
  assert.equal(templateDP("skeleton", human({ type: "undead" })).total, 69.5 - 36);
  assert.equal(templateDP("skeleton", human({ type: "beast" })).total, 69.5 - 7);
  assert.equal(templateDP("ghost", human({ type: "eternal" })).total, 145.5 - 31);
  assert.equal(templateDP("skeleton", human({ type: "something-new" })).total, 69.5);
});
t("an ability modifier is the step from the creature's own", () => {
  const strong = human(); strong.abilities.strength = { racial: 2, total: 5 };
  const row = templateDP("zombie", strong).rows.find((r) => r.label === "Strength +2");
  assert.equal(row.dp, 22 - 9); assert.equal(row.reference, 9);
});
t("a score the template sets is priced from the creature's own score", () => {
  const clever = human(); clever.abilities.intelligence = { racial: 2, total: 3 };
  const row = templateDP("skeleton", clever).rows.find((r) => r.label === "Intelligence set to -5");
  assert.equal(row.dp, abilityDP(2 + (-5 - 3)) - abilityDP(2));
  assert.equal(templateDP("skeleton", human()).rows.find((r) => r.label === "Intelligence set to -5").dp, -11);
});
t("a sense or attack the creature already has costs nothing", () => {
  const wolfish = human({ senses: ["scent", "nightvision"], attacks: ["bite", "claw"] });
  assert.equal(templateDP("werewolf", wolfish).total, 52.5 - 2 - 4 - 4 - 5.5);
});
t("size and fly Speed are the difference from what the creature has", () => {
  assert.equal(templateDP("werebear", human({ size: "large" })).rows.find((r) => /Size/.test(r.label)).dp, 0);
  assert.equal(templateDP("werebear", human({ size: "small" })).rows.find((r) => /Size/.test(r.label)).dp, 14);
  assert.equal(templateDP("wereraven", human({ fly: 30 })).rows.find((r) => /Fly/.test(r.label)).dp, 2);
  assert.equal(templateDP("wereraven", human({ fly: 60 })).rows.find((r) => /Fly/.test(r.label)).dp, 0);
  assert.equal(templateDP("ghost", human({ land: 40 })).rows.find((r) => /Fly/.test(r.label)).dp, 16);
});
t("outcome: stored DP plus the template, Chapter 9 at the creature's level", () => {
  const o = templateOutcome("vampire", human(), { dp: 250, challenge: 10 });
  assert.equal(o.recalculated, true); assert.equal(o.after.dp, 493.5); assert.equal(o.after.challenge, 15); assert.equal(o.after.challengeZero, false);
  assert.deepEqual(o.before, { dp: 250, challenge: 10, challengeZero: false });
});
t("outcome: a level-1 creature can land on EL 0 and carries the marker", () => {
  const o = templateOutcome("mournkin", human({ level: 1 }), { dp: 107, challenge: 0, challengeZero: true });
  assert.equal(o.after.dp, 129); assert.equal(o.after.challenge, 0); assert.equal(o.after.challengeZero, true);
});
t("outcome: no stored DP is not recalculated, and says what the template is worth", () => {
  const o = templateOutcome("lich", human({ level: 15 }), { dp: 0, challenge: 15 });
  assert.equal(o.recalculated, false); assert.equal(o.reason, "no-dp"); assert.equal(o.templateDP, 142); assert.equal(o.after, undefined);
});
t("outcome: an unknown template is nothing", () => { assert.equal(templateOutcome("nope", human(), { dp: 250 }), null); });
t("snapshot reads a Foundry-shaped actor", () => {
  const s = snapshotOf({ system: { identity: { size: "Large", level: 6 }, attributes: { strength: { racial: 2, total: 4, base: 1 } }, combat: { movement: { land: { base: 30, total: 35 }, fly: 0 } } },
    items: [{ type: "creature-type", name: "Beast" }, { type: "ability", name: "Darkvision (60 ft.)" }, { type: "weapon", name: "Claws", system: { natural: true } }, { type: "weapon", name: "Sword", system: {} }] });
  assert.equal(s.type, "beast"); assert.equal(s.size, "large"); assert.equal(s.level, 6); assert.equal(s.land, 35); assert.equal(s.fly, 0);
  assert.deepEqual(s.abilities.strength, { racial: 2, total: 4 }); assert.deepEqual(s.senses, ["darkvision"]); assert.deepEqual(s.attacks, ["claw"]);
});
t("the stored fields are read by core's rule", () => {
  assert.equal(storedEffectiveLevel({ challenge: 0 }, 3), 3); assert.equal(storedEffectiveLevel({ challenge: 0, challengeZero: true }, 3), 0); assert.equal(storedEffectiveLevel({ challenge: 5, challengeZero: true }, 3), 5);
});
const pub = (species, step) => ({ species, advancement: step, builtInExample: true });
t("dragon data: 8 species of 21 steps, 24 published dragons, each stored in the 0.47.2 table", () => {
  assert.equal(Object.keys(DRAGON_DRIVEN).length, 8);
  for (const steps of Object.values(DRAGON_DRIVEN)) assert.equal(steps.length, 21);
  assert.equal(Object.keys(PUBLISHED_DRAGONS).length, 24);
  const table = Object.values(JSON.parse(fs.readFileSync(new URL("../tools/data/codex-el-0.47.2.json", import.meta.url), "utf8")));
  for (const [key, p] of Object.entries(PUBLISHED_DRAGONS)) {
    const row = table.find((r) => r.name === p.name); assert.ok(row, p.name); assert.equal(row.dp, round(p.dp - (p.initiative ?? 0)), p.name);
    const [species, step] = key.split(":"); assert.equal(row.level, DRAGON_BASE_LEVEL[species] + Number(step), p.name);
  }
});
t("0.50.8: a published dragon's Initiative bonus is not carried forward, and a copy placed before it gives the same result", () => {
  const four = Object.entries(PUBLISHED_DRAGONS).filter(([, p]) => p.initiative);
  assert.deepEqual(four.map(([key, p]) => [key, p.initiative]).sort(), [["cold:12", 6], ["cold:6", 4], ["guardian:6", 4], ["shade:6", 4]]);
  for (const [key, p] of four) {
    const [species, step] = key.split(":"); const move = { species, from: pub(species, Number(step)), to: 20 };
    const now = dragonOutcome(move, { dp: p.dp, challenge: 1 }); const older = dragonOutcome(move, { dp: round(p.dp - p.initiative), challenge: 1 });
    assert.equal(now.fixed, round(p.dp - p.driven), key); assert.deepEqual(older.after, now.after, key);
  }
  assert.equal(dragonOutcome({ species: "cold", from: pub("cold", 12), to: 12 }, { dp: 579.5, challenge: 27 }).fixed, 247);
});
t("a published Scaleborn advanced to Sovereign: its untouched part plus the table's figure", () => {
  const o = dragonOutcome({ species: "cave", from: pub("cave", 0), to: 12 }, { dp: 322.5, challenge: 4 });
  assert.equal(o.recalculated, true); assert.equal(o.source, "published"); assert.equal(o.fixed, 250);
  assert.equal(o.after.dp, 586.5); assert.equal(o.level, 16); assert.equal(o.after.challenge, 27);
});
t("the youngest published dragons come back to their own figure at step 0 (Cave is 3 DP lower)", () => {
  for (const species of Object.keys(DRAGON_DRIVEN)) {
    const p = PUBLISHED_DRAGONS[`${species}:0`];
    const o = dragonOutcome({ species, from: pub(species, 0), to: 0 }, { dp: p.dp, challenge: 1 });
    assert.equal(o.after.dp, species === "cave" ? 319.5 : p.dp, species);
    assert.equal(round(p.dp - p.driven), SPECIES_FIXED[species], species);
  }
});
t("the five published dragons the table changes at their own age", () => {
  const at = (species, step, level) => { const p = PUBLISHED_DRAGONS[`${species}:${step}`]; return dragonOutcome({ species, from: pub(species, step), to: step }, { dp: p.dp, challenge: 1 }).after.challenge; };
  assert.deepEqual([at("guardian", 12), at("guardian", 6), at("cold", 12), at("light", 12), at("shade", 12)], [38, 23, 27, 28, 32]);
});
t("a dragon the framework has advanced uses the part it recorded, not its stored DP", () => {
  const o = dragonOutcome({ species: "cave", from: { species: "cave", advancement: 12, builtInExample: false, dpFixed: 250 }, to: 0 }, { dp: 586.5, challenge: 27 });
  assert.equal(o.source, "recorded"); assert.equal(o.after.dp, 319.5); assert.equal(o.after.challenge, 4);
});
t("a dragon advanced by an older version falls back to the species' figure", () => {
  const o = dragonOutcome({ species: "fire", from: { species: "fire", advancement: 12, builtInExample: false }, to: 12 }, { dp: 468.5, challenge: 16 });
  assert.equal(o.source, "species"); assert.equal(o.fixed, SPECIES_FIXED.fire); assert.equal(o.after.challenge, 30);
});
t("a dragon with nothing to work from is not recalculated", () => {
  const o = dragonOutcome({ species: "sea", from: null, to: 6 }, { dp: 0, challenge: 0 });
  assert.equal(o.recalculated, false); assert.equal(o.reason, "no-basis"); assert.equal(o.driven, DRAGON_DRIVEN.sea[6]);
  assert.equal(dragonOutcome({ species: "sea", from: { species: "sea", advancement: 3, builtInExample: true }, to: 6 }, { dp: 400 }).recalculated, false);
});
t("an unknown species or step is nothing", () => {
  assert.equal(dragonOutcome({ species: "bronze", from: null, to: 3 }, {}), null); assert.equal(dragonOutcome({ species: "cave", from: null, to: 21 }, {}), null);
});
console.log(`effective-level: ${n} tests passed`);
