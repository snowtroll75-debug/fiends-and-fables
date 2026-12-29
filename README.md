# Fiends and Fables

Foundry VTT module for TRG Prime: the Fiends & Fables 3.0 creature compendium (294 creatures, 13 templates, races, heritages, abilities and the Chapter 3 feats).

## Changelog

### 0.50.9 — 29 December 2026

Pictures that did not load. Documents named five files that neither Foundry nor TRG Prime has. The Golem race and the Clay, Flesh, Iron and Stone Golem heritages, with the copies the golem creatures carry (14), show the golems' own portraits. 285 attacks on 166 creatures show TRG Prime's picture for the attack or weapon: bite, claw, slam, tail, gore, wing, hoof and so on. Four breastplates show plate armour, and Orb of Acid (two) and Ball Lightning their school. Graham, 29 December 2026: "Yes to both". No value or statistic changes. A creature already in a world keeps the old pictures until it is imported again.

### 0.50.8 — 28 December 2026

Stored figures recalculated with the updated Codex. All 294 creatures were valued again; 282 already held the Codex's figure. Graham, 28 December 2026, ruled that a creature's built-in Initiative bonus (beyond Dexterity, Wisdom and feats) counts at 2 DP for each +5, and that a penalty earns no credit. Twelve creatures have such a bonus and store 2 to 12 more Development Points. One Effective Level changes: **Cold Dragon, Sovereign, 25 to 27**. The compendium filter listed an old Effective Level for two creatures, left from 0.50.4, and now shows Glimmerwick at 2 (not 1) and Oceanidh Hunter at 4 (not 5). Advancing a dragon gives the same result as before. No statistic, ability, item or ID changes. Creatures already in a world keep their stored figures. Report `reports/Fiends-and-Fables-Prime-0.50.8-Report.md`; `tools/initiative-0.50.8.mjs`, `tools/verify-initiative-0.50.8.mjs`. Needs TRG Prime Codex 0.33.0 for its ledger to agree.

### 0.50.7 — 28 December 2026

Seven casters are Primary casters at every level. The Frost, Fire, Hill, Cloud, Stone and Storm Giant Shamans and the Banshee Dirge Singer had a Primary caster's class table except on the row of their own level, which held the lower printed Caster Level. Graham, 28 December 2026: "Primary". Their Caster Level, Base Spell Bonus and Power Points are now the table's. The printed Power Points had also been counted twice in play (Frost Giant Shaman: 66 for a printed 30), and no longer are. No Development Points or Effective Level change. Details are in `reports/Fiends-and-Fables-Prime-0.50.7-Report.md`.

### 0.50.6 — 23 December 2026

The template API gains `check(actor, key)`: the reason a template would be refused on an actor, or null. It runs the check `apply` already makes and changes nothing. The TRG Prime Codex (0.21.1) uses it to say in its preview that a requirement is unmet; before, only applying said so. Graham, 23 December 2026: "Yes please". One line in `scripts/template-framework.mjs`; no pack, value or statistic changes.

### 0.50.5 — 23 December 2026

A Humanoid template can be applied to a player character. Graham, 23 December 2026: "Yes do the fiends and fables fix". The templates marked Humanoid only were checked against a creature type item or the sheet's Race field. A player character built with a race item has neither (the core leaves the Race field empty), so every such template was refused on one unless a Gamesmaster overrode it. Now, where the Race field is empty and the actor has no creature type item, the race item's name is read against the list of Humanoid races. A creature with a creature type item is judged exactly as before. The twenty player races of Dreams & Shadows, Echoes of Steel, Eldritch Arts, Inner Tempest and Pillars of Faith join the list (Graham, the same day: the sourcebook player races are Humanoid). The template's record of the base race takes the same name. One function in `scripts/template-framework.mjs`; no pack, value or statistic changes. Report `reports/Fiends-and-Fables-Prime-0.50.5-Report.md`.

### 0.50.4 — 22 December 2026

Stored Development Points for 23 creatures follow the Codex. Graham, 22 December 2026: "New codex figures". 0.50.3 gave a category to 206 feats and abilities; the TRG Prime Codex prices a creature's feats by category, so its ledger for 23 creatures no longer matched the Development Points stored on them. They now do. Most move by 1 to 5 DP; Cyclops and Oceanidh Hunter by 15, Morndulir Soldier by 10, Lustrian Khrissk by 29. Two Effective Levels change: Oceanidh Hunter, 5 to 4, and Glimmerwick, 1 to 2. No statistic, feat, ability or description changes. `tools/categories-0.50.4.mjs` (figures in `tools/data/categories-0.50.4.json`, from the Codex 0.4.0 engine); `tools/verify-categories-0.50.4.mjs`. Needs TRG Prime Codex 0.4.1 for the Codex's own tests to agree.

### 0.50.3 — 19 December 2026

No creature feat or ability shows as Uncategorised. Graham, 19 December 2026: "Why does the Marilith have Uncategorised abilities?" The TRG Prime sheet sorts feats into Racial, Archetype, Class and General and abilities into Creature, Class, Proficiency and Archetype; 206 items on 140 creatures, and the 13 templates, had a category it does not know. Now: 162 abilities with no category (Monstrous Grab, Scent, Acute Sense, Pack Attack, Trample, Constrict, Monstrous Knockdown) and the 14 filed "Creature Template" are Creature; 40 feats filed "Creature" or "Source-Incomplete" take the category the core gives the same feat (Graham: "Class or General", and Racial where the core files it Racial); Hunt Prey, Hunter's Method and Trap Finder are Class; Hold Breath and Wingless Flight, which the core has as creature abilities, become Creature abilities and so take the core's automation for them (10 × breath; Hover). A template applied from now on files its abilities as Creature. Creatures already in a world keep their old copies. Script `tools/categories-0.50.3.mjs`, check `tools/verify-categories-0.50.3.mjs`, report `reports/Fiends-and-Fables-Prime-0.50.3-Report.md`.

### 0.50.2 — 19 December 2026

Blank Traits fields filled from the abilities' own text. Eight creature abilities print their traits in brackets after their name or AP cost, but their Traits field was blank, so the core could not see them. Found when the Marilith's Aura of Command had no aura on/off toggle (TRG Prime 3.721.89 and later read the Traits field). Graham, 19 December 2026: "fill in the blank trait fields". Filled: Marilith — Aura of Command (Aura, Divinity, Enchantment), Storm of Blades (Attack); Succubus — Draining Kiss (Aura, Divinity, Emotion), Embrace (Attack), Aura of Seduction (Divinity, Enchantment, Mental, Word); Quasit — Quasit Shifting (Alteration, Concentrate, Divinity, Polymorph); Khavar — Aura of Paranoia (Aura, Divinity, Mental); Cheetah — Sprint (Attack, Movement). Every other blank Traits field belongs to an item whose text prints no traits and is left blank. Only those eight fields changed (all 8,577 pack rows compared). Creatures already placed in a world keep their old copy: drag in a fresh one, or the core's toggle reads the printed traits anyway. Script `tools/printed-traits-0.50.2.mjs`, check `tools/verify-printed-traits-0.50.2.mjs`, report `reports/Fiends-and-Fables-Prime-0.50.2-Report.md`.

### 0.50.1 — 1 December 2026

The filter's last line was hidden. Foundry draws the compendium's banner 36 pixels up, under the window header; with the filter between the two, the banner covered the line that says how many creatures are shown. Found in the 0.50.0 live test (and true of the older Type filter too). The banner now starts below the filter.

### 0.50.0 — 1 December 2026

The Creatures compendium can be filtered and sorted by level and by Effective Level. Graham ruled on 1 December 2026 that what a conjure spell (or Animate Dead and the like) may call is set by the creature's EL, not its level, so the GM needs to find creatures by EL. The filter above the list, which had Creature Type only, now also has a lowest and highest **Level**, a lowest and highest **Effective Level (EL)**, and a **Sort by** (name; level or EL, lowest or highest first). Every row shows both numbers ("Lv 6 · EL 4"). To see what a casting limited to EL 4 may call: choose the type and put 4 in the second EL box. The EL is the stored one the core's encounter tools read. In this book 131 creatures have an EL below their level and 108 above it. No creature, statistic or pack changed; `data/creature-type-index.json` now carries each creature's EL and is built from the pack by `tools/build-creature-index.mjs`.

### 0.49.0 — 28 November 2026

Dragon advancement recalculates the Effective Level. Advancing a true dragon changed its level and everything the Dragon Level Table sets, and left its EL where it was. The module now keeps the part of the dragon's Development Points that advancement does not touch, replaces the table-driven part (size, Speeds, ability modifiers, natural DR, natural attacks, progression abilities, repertoire) with the figure for the new step, and applies Chapter 9 at the new level. The table for the eight species and 21 steps, the repertoire rule and ten ability values were approved by Graham and are in `reports/Dragon-Advancement-DP.md`. A published dragon that is never advanced keeps its stored EL; because the Dragon Level Table is followed over the printed examples, rebuilding one at its own age changes five of them (Guardian Sovereign 36 to 38, Guardian Talon 22 to 23, Cold Sovereign 25 to 27, Light Sovereign 27 to 28, Shade Mature 30 to 32). A dragon with no DP figure to work from keeps its EL and gets a warning. `tests/effective-level.test.mjs` now has 25 tests.

### 0.48.1 — 28 November 2026

A removed template stayed recorded as applied. Found in the 0.48.0 live test: after removing a template the creature's statistics, EL and DP were restored, but the template's record stayed in the actor's flags, so the Template Manager still showed it as applied and it could not be applied again. The record was written back with a call that merges, which cannot take a key out. The flag is now cleared and whatever remains is written back. The defect was already in 0.47.2 and earlier; an actor left in that state is put right by removing the template once more in 0.48.1.

### 0.48.0 — 28 November 2026

Templates recalculate the Effective Level. Applying a template used to change a creature's statistics and leave its EL where it was. It now adds the template's Development Points to the creature's stored total and reapplies Chapter 9 at the creature's level; removing the template puts back exactly the EL and DP the creature had. The 13 template values were approved by Graham and are in `reports/Template-DP-Values.md`. Parts that depend on the creature (the type it replaces, its own ability modifiers, senses and attacks it already has, its size and fly Speed) are worked out from the actor. A creature with no stored DP keeps its EL and the notice gives the template's DP; player characters are left alone. The Template Manager shows what each template is worth on the open creature. The printed "+2 EL" (Vampire) and "+1" (Mournkin) are no longer used. `tests/effective-level.test.mjs` (17 tests) covers the calculation. Dragon advancement does not recalculate yet.

### 0.47.2 — 28 November 2026

Every creature at its Codex Effective Level. Graham approved a second set of component values (13 to 33: attack dice the base-damage table does not list, afflictions on attacks, single-effect immunities, and the individual abilities that held 18 creatures at their printed EL). All 18 now have a firm result; 13 stored ELs change and 5 were already there. All 294 creatures store their Codex-derived EL and audited DP: 188 above the printed EL, 8 below, 98 equal. No statistic, ability, item or ID changed. Details in `reports/Fiends-and-Fables-Prime-0.47.2-Report.md`; the values are in `reports/Codex-Approved-Values-13-to-33.md`. Install with Foundry shut down and the old module folder deleted.

### 0.47.1 — 28 November 2026

The provisional creatures recalculated. Graham approved the twelve proposed Development Point values for components the Codex does not price (ability modifiers beyond ±4, casting on a class with no magic variant, flat attack and Defence bonuses, saving-throw penalties, Incorporeal, High Magic, true dragon breath, the Chapter 8 §24 method for other damaging abilities, secondary damage on natural attacks, resistance to all damage and to magic, and ranged natural attacks). With those fixed, 50 of the 68 creatures left at their printed EL in 0.47.0 have a firm Codex result and take it; 42 stored ELs change. 276 creatures are now at their Codex-derived EL (175 above the printed EL, 8 below, 93 equal) and 18 stay at the printed EL. The 21 creatures whose EL is 0 carry `system.gm.challengeZero`, which TRG Prime 3.719.1 reads as EL 0; older cores ignore it and budget them at their level. No statistic, ability, item or ID changed. Details, including every figure the §24 method produced, are in `reports/Fiends-and-Fables-Prime-0.47.1-Report.md`.

### 0.47.0 — 28 November 2026

Effective Levels from the creature balance audit, by Graham's decisions of 28 November. The stored EL (`system.gm.challenge`), which the core encounter tools read, is set on every creature: 226 take their Codex-derived EL (137 rise, 4 fall, 85 already matched the book), and 68 whose Codex result still depends on unpriced components take the EL printed in Fiends & Fables 3.0. Before this, the field disagreed with the book on 135 creatures. Audited Development Points and the audit record are stored on each actor. Creature Class feats are free in the ledger. No statistic, ability, item or ID changed. Details are in `reports/Fiends-and-Fables-Prime-0.47.0-Report.md`.

### 0.46.2 — 18 November 2026

Every Eternal carries its type's Returned Essence card. Graham's request; details are in `reports/Fiends-and-Fables-Prime-0.46.2-Report.md`.

### 0.46.1 — 18 November 2026

Graham's rulings, verified with TRG Prime 3.699.0: Eternals have no Death State, Oozes are immune to disease and precision, and the Cold Dragon Talon and Sovereign breathe the Dragon Level Table's 30- and 40-foot cones. Details are in `reports/Fiends-and-Fables-Prime-0.46.1-Report.md`.

### 0.46.0 — 18 November 2026

Joint TRG Prime Codex / Fiends & Fables audit, verified with TRG Prime 3.698.4. Undead immunities, Archangel DR, Raven Swarm and Synarmi bonuses, Behir, Cave Bear and Mite Swarm traits, crossbow ammunition and 11 races/heritages repaired. Dragon advancement no longer duplicates abilities, and generated Bites deal their energy damage. Dragon breath keeps its own Focus data alongside Inner Tempest. The Ghost, Lich, Skeleton and Zombie templates apply and remove cleanly. Stale pack rows removed. Full details are in `reports/Fiends-and-Fables-Prime-0.46.0-Report.md`, and the single defect register is in `reports/joint-audit/`.

## Development

- `tools/codex-el-0.47.2.mjs` applies the 0.47.2 Effective Levels from `tools/data/codex-el-0.47.2.json` (idempotent; `--check`), and `tools/verify-codex-el-0.47.2.mjs` verifies them against a 0.46.2 `packs/creatures` folder. They supersede the earlier pairs.
- `tools/codex-el-0.47.1.mjs` applies the 0.47.1 Effective Levels from `tools/data/codex-el-0.47.1.json` (idempotent; `--check`), and `tools/verify-codex-el-0.47.1.mjs` verifies them against a 0.46.2 `packs/creatures` folder. They supersede the 0.47.0 pair, which now reports differences because the pack has moved on.
- `tools/codex-el-0.47.0.mjs` applies the 0.47.0 Effective Levels from `tools/data/codex-el-0.47.0.json` (idempotent; `--check`), and `tools/verify-codex-el-0.47.0.mjs` verifies them and, given a 0.46.2 `packs/creatures` folder, proves nothing else changed.
- `tools/joint-audit-0.46.0.mjs` applies the 0.46.0 data repairs; it is idempotent, and `--check` reports what it would change. `tools/verify-joint-audit-0.46.0.mjs` verifies them. Both need `classic-level`: set `CLASSIC_LEVEL_ROOT` to a folder whose `node_modules` has it, such as a TRG Prime checkout.
- `tools/returned-essence-0.46.2.mjs`: the 0.46.2 Returned Essence data.
- `tools/rulings-0.46.1.mjs` and `tools/verify-rulings-0.46.1.mjs`: the 0.46.1 rulings data and its checks.
- `tests/live/creature-battery.mjs` is the shared behaviour battery, run from the GM console in a disposable world.
