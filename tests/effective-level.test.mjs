// node tests/effective-level.test.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { chapterNine, abilityDP, templateDP, templateOutcome, snapshotOf, storedEffectiveLevel } from "../scripts/effective-level.mjs";
import { TEMPLATE_DP } from "../scripts/template-dp-data.mjs";

let n = 0;
const t = (name, fn) => { fn(); n += 1; };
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
  const approved = { vampire: 243.5, ghost: 150.5, lich: 142, wereraven: 78.5, werebear: 77.5, skeleton: 74.5, werebat: 69, werecat: 67.5, werewolf: 52.5, wererat: 51.5, wereboar: 49, zombie: 41, mournkin: 27 };
  assert.deepEqual(Object.fromEntries(Object.keys(approved).map((k) => [k, TEMPLATE_DP[k].reference])), approved);
  assert.equal(Object.keys(TEMPLATE_DP).length, 13);
  for (const [key, total] of Object.entries(approved)) assert.equal(templateDP(key, human()).total, total, key);
});
t("an Undead creature pays nothing for becoming Undead; another type pays the difference", () => {
  assert.equal(templateDP("skeleton", human({ type: "undead" })).total, 74.5 - 36);
  assert.equal(templateDP("skeleton", human({ type: "beast" })).total, 74.5 - 7);
  assert.equal(templateDP("ghost", human({ type: "eternal" })).total, 150.5 - 31);
  assert.equal(templateDP("skeleton", human({ type: "something-new" })).total, 74.5);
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
  assert.equal(o.after.dp, 134); assert.equal(o.after.challenge, 0); assert.equal(o.after.challengeZero, true);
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
console.log(`effective-level: ${n} tests passed`);
