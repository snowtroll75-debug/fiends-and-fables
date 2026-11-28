# Template DP values

> **Changed in 0.49.7 (28 November 2026).** By Graham's ruling, Life Sense is a Tertiary sense and costs 3 DP, not 8. The four templates that grant it are each 5 DP less than shown below: **Ghost +145.5, Skeleton +69.5, Zombie +36, Mournkin +22.** The module uses the new figures. The tables and worked examples in the rest of this report were written before the ruling and still show the old ones.

28 November 2026. **Approved by Graham on 28 November 2026 and built into module 0.48.0.** These are the values the template framework adds to a creature's stored DP before reapplying Chapter 9. The text below is the proposal as approved.

## How I priced them

I priced each template from what the framework actually applies to the actor (its definition in `scripts/template-framework.mjs`), using Codex Part II and your 33 approved values. This replaces the figures in the audit report, which were read from the template descriptions and left out the listed immunities and resistances.

The reference creature is a Medium Humanoid with no racial ability modifiers, 25 ft land Speed, and none of the senses or attacks the template grants.

## The 13 values

"EL effect" applies the value to a creature exactly on the 250-DP benchmark.

| Template | Requirement | DP | Of which my estimate | Audit report said | EL at level 5 | EL at level 10 | EL at level 15 | Book says |
|---|---|---|---|---|---|---|---|---|
| Vampire | Humanoid | +243.5 | +23 | +225.5 | 5 → 7 | 10 → 15 | 15 → 22 | EL +2 |
| Ghost | Any creature | +150.5 | +16 | +148.5 | 5 → 6 | 10 → 13 | 15 → 19 | nothing |
| Lich | Spellcasting creature of 15th level or higher | +142 | +15 | +135 | 5 → 6 | 10 → 13 | 15 → 19 | nothing |
| Wereraven | Humanoid | +78.5 | +6 | +78.5 | 5 → 6 | 10 → 12 | 15 → 18 | nothing |
| Werebear | Humanoid | +77.5 | +6 | +75.5 | 5 → 6 | 10 → 12 | 15 → 18 | nothing |
| Skeleton | Any creature | +74.5 | 0 | +63.5 | 5 → 5 | 10 → 11 | 15 → 16 | nothing |
| Werebat | Humanoid | +69 | +6 | +69 | 5 → 5 | 10 → 11 | 15 → 16 | nothing |
| Werecat | Humanoid | +67.5 | +8 | +67.5 | 5 → 5 | 10 → 11 | 15 → 16 | nothing |
| Werewolf | Humanoid | +52.5 | +6 | +52.5 | 5 → 5 | 10 → 11 | 15 → 16 | nothing |
| Wererat | Humanoid | +51.5 | +6 | +51.5 | 5 → 5 | 10 → 11 | 15 → 16 | nothing |
| Wereboar | Humanoid | +49 | +6 | +49 | 5 → 5 | 10 → 11 | 15 → 16 | nothing |
| Zombie | Any living creature | +41 | 0 | +67 | 5 → 5 | 10 → 11 | 15 → 16 | nothing |
| Mournkin | Humanoid | +27 | 0 | +26 | 5 → 5 | 10 → 11 | 15 → 16 | EL +1 |


The Zombie is the one that fell (67 to 41). The audit report had missed that it sets Charisma to −5 as well as Intelligence (−11) and its two weaknesses (−6), and it had priced Mindless at +8 where the creature ledgers treat it as a marker worth 0. The Vampire and Skeleton rose because their listed resistances and immunities are now counted.

## The estimates inside them

Everything else in the tables is a Codex value or one you have approved. These are mine:

| Component | DP | Reasoning | Templates |
|---|---|---|---|
| Wail of the Departed | +9 | 60-foot Frightened effect, 2 AP; below Frightful Aura (+18) because it is an action | Ghost |
| Essence Attacks | +7 | compared with Elemental Strikes (+7) | Ghost |
| Paralytic Touch | +5 | critical-triggered rider; compared with Shadow Hand (+5) | Lich |
| Phylactery of Eternal Resurgence | +10 | same shape as Reborn from the Ashes (approved value 21, +10) | Lich |
| Animal Empathy | +2 | compared with Telepathy (+2) | Werebat, Werebear, Wereboar, Werecat, Wererat, Wereraven, Werewolf |
| Luna Frenzy | 0 | forced transformation; partly a drawback | Werebat, Werebear, Wereboar, Werecat, Wererat, Wereraven, Werewolf |
| Shift Form | +4 | compared with Draconic Shifting (+4) | Werebat, Werebear, Wereboar, Werecat, Wererat, Wereraven, Werewolf |
| Cat's Landing | +2 | narrow situational benefit | Werecat |
| Meditation becomes a class skill | 0 | no Codex value for one class skill; left at 0 | Mournkin |
| Skeleton skill ranks | 0 | the template rewrites skill ranks; not priced | Skeleton |
| Innate spell: Shape of the Animal | +8 | not on the published Vampire; +8 assumed | Vampire |
| Fast Healing | +15 | Regeneration's healing (+12) and Injured recovery (+3) without death protection | Vampire |


## What changes with the creature

A flat value would double-count on some creatures, so these parts are worked out from the actor when the template is applied (marked "varies" in the appendix):

- **Type.** Becoming Undead adds the Undead type ledger (+36) less the ledger of the type it replaces: nothing off for a Humanoid or Animal, 7 off for a Beast, 31 off for an Eternal. A creature that is already Undead gets nothing.
- **Ability modifiers.** Priced as the step from the creature's own racial modifier on the ability table, so +2 on a creature already at +2 costs 13, not 9. A score the template sets outright (Intelligence −5) is priced from the creature's own score.
- **Senses and attacks.** Nothing for a sense or a natural attack the creature already has.
- **Size and fly Speed.** The difference from what the creature already has.

## Behaviour I would build

1. **Apply:** new DP = stored DP + the template's value for that creature; new EL = Chapter 9 at the creature's level. The EL 0 marker is set or cleared to match.
2. **Remove:** the EL, DP and marker go back to exactly what they were before the template.
3. **No stored DP** (a homebrew creature, or one made before 0.47): the template applies as now, the EL is left alone, and a notice gives the template's DP so you can set the EL by hand.
4. **Player characters:** left alone; they have no EL.
5. **The notice** after applying says what changed, for example "Vampire Template: +243.5 DP, 250 to 493.5; EL 10 to 15".
6. **Printed flat changes** (Vampire EL +2, Mournkin EL +1) are no longer used.

## Appendix: components

### Ghost Template: +150.5 DP

| Component | DP | Basis | Varies with the creature |
|---|---|---|---|
| Type becomes Undead | +36 | Undead type ledger +36, less the replaced type's ledger (Humanoid 0); nothing if already Undead | yes |
| Dexterity +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Wisdom +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Charisma +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Strength set to -4 | -9 | ability table from a modifier of 0; priced from the creature's own score | yes |
| Critical Resistance 1 | +2.5 | +2.5 per point beyond the type |  |
| Fly Speed equal to land Speed (25 ft) | +13 | fly access +8, +1 per 5 ft | yes |
| Darkvision | 0 | granted by the Undead type |  |
| Life Sense | +8 | sense table; nothing if the creature already has it | yes |
| Immunity: fatigue | +3 | one condition or effect |  |
| Immunity: mundane attacks | 0 | Approved. part of Incorporeal (approved value 6); not priced twice |  |
| Immunity: precision | +5 | type-ledger precedent |  |
| Immunities the Undead type already gives | 0 | bleed, disease, paralysis, poison, sleep, soul drain, stunning, subdual |  |
| Resistance: all damage | +18 | Approved. approved value 11 |  |
| Weakness: essence | -3 | one damage type |  |
| Weakness: force | -3 | one damage type |  |
| Iron Will (extra General feat) | +4 | additional feat +4 |  |
| Undead Fortitude | +12 | Codex ability table |  |
| Innate spell: Hurling (PP 0, at-will) | +6 | as priced on the published Human Ghost |  |
| Incorporeal | +20 | Approved. approved value 6 |  |
| Wail of the Departed | +9 | **Estimate.** 60-foot Frightened effect, 2 AP; below Frightful Aura (+18) because it is an action |  |
| Essence Attacks | +7 | **Estimate.** compared with Elemental Strikes (+7) |  |

### Lich Template: +142 DP

| Component | DP | Basis | Varies with the creature |
|---|---|---|---|
| Type becomes Undead | +36 | Undead type ledger +36, less the replaced type's ledger (Humanoid 0); nothing if already Undead | yes |
| Intelligence +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Wisdom +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Charisma +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Critical Resistance 4 | +10 | +2.5 per point beyond the type |  |
| Darkvision | 0 | granted by the Undead type |  |
| Immunity: cold | +5 | one damage type |  |
| Immunity: electricity | +5 | one damage type |  |
| Immunities the Undead type already gives | 0 | bleed, disease, paralysis, poison, sleep, soul drain, stunning, subdual |  |
| Resistance: piercing | +4 | one damage type |  |
| Resistance: slashing | +3 | second related type (+7 for the pair) |  |
| Faultless Casting | +3 | Codex ability table |  |
| Frightful Aura | +18 | Codex ability table |  |
| Innate spell: Inflict (PP 2, pp) | +5 | as priced on the published Arcane Lich |  |
| Paralytic Touch | +5 | **Estimate.** critical-triggered rider; compared with Shadow Hand (+5) |  |
| Phylactery of Eternal Resurgence | +10 | **Estimate.** same shape as Reborn from the Ashes (approved value 21, +10) |  |
| Bony Hand (1d8+5) | +5 | base-damage table, Agile +1; nothing if the creature already has this attack | yes |
| Bony Hand: 2d8 essence secondary damage | +6 | Approved. approved value 10 |  |

### Werebat Template: +69 DP

| Component | DP | Basis | Varies with the creature |
|---|---|---|---|
| Strength +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Constitution +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Dexterity +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Wisdom +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Charisma -1 | -3 | ability table; priced as the step from the creature's own modifier | yes |
| Fly Speed 25 ft | +13 | fly access +8, +1 per 5 ft | yes |
| Natural DR 1 | +3 | +3 per point |  |
| Nightvision | +2 | sense table; nothing if the creature already has it | yes |
| Echolocation | +7 | sense table; nothing if the creature already has it | yes |
| Resistance: all physical damage | +10 | Ch.8 §3 |  |
| Weakness: silver | -3 | one damage type |  |
| Animal Empathy | +2 | **Estimate.** compared with Telepathy (+2) |  |
| Luna Frenzy | 0 | **Estimate.** forced transformation; partly a drawback |  |
| Lycanthropic Curse | +5 | Approved. approved value 14 |  |
| Shift Form | +4 | **Estimate.** compared with Draconic Shifting (+4) |  |
| Bite (1d8) | +4 | natural attack table; nothing if the creature already has this attack | yes |
| Wing (1d6) | +4 | natural attack table, +1 size step; nothing if the creature already has this attack | yes |

### Werebear Template: +77.5 DP

| Component | DP | Basis | Varies with the creature |
|---|---|---|---|
| Strength +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Constitution +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Wisdom +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Charisma -2 | -5 | ability table; priced as the step from the creature's own modifier | yes |
| Land Speed +5 ft | +2 | ±2 per 5 ft |  |
| Size becomes large | +11 | size package, less the creature's own size package | yes |
| Natural DR 1 | +3 | +3 per point |  |
| Nightvision | +2 | sense table; nothing if the creature already has it | yes |
| Scent | +4 | sense table; nothing if the creature already has it | yes |
| Resistance: all physical damage | +10 | Ch.8 §3 |  |
| Weakness: silver | -3 | one damage type |  |
| Monstrous Grab | +9 | Codex ability table |  |
| Animal Empathy | +2 | **Estimate.** compared with Telepathy (+2) |  |
| Luna Frenzy | 0 | **Estimate.** forced transformation; partly a drawback |  |
| Lycanthropic Curse | +5 | Approved. approved value 14 |  |
| Shift Form | +4 | **Estimate.** compared with Draconic Shifting (+4) |  |
| Bite (1d10) | +5 | natural attack table, +1 size step; nothing if the creature already has this attack | yes |
| Claw (1d8) | +6.5 | natural attack table, +2 size steps; nothing if the creature already has this attack | yes |

### Wereboar Template: +49 DP

| Component | DP | Basis | Varies with the creature |
|---|---|---|---|
| Strength +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Constitution +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Intelligence -1 | -3 | ability table; priced as the step from the creature's own modifier | yes |
| Wisdom +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Charisma -2 | -5 | ability table; priced as the step from the creature's own modifier | yes |
| Land Speed +5 ft | +2 | ±2 per 5 ft |  |
| Natural DR 1 | +3 | +3 per point |  |
| Nightvision | +2 | sense table; nothing if the creature already has it | yes |
| Scent | +4 | sense table; nothing if the creature already has it | yes |
| Resistance: all physical damage | +10 | Ch.8 §3 |  |
| Weakness: silver | -3 | one damage type |  |
| Powerful Charge | +7 | Codex ability table |  |
| Animal Empathy | +2 | **Estimate.** compared with Telepathy (+2) |  |
| Luna Frenzy | 0 | **Estimate.** forced transformation; partly a drawback |  |
| Lycanthropic Curse | +5 | Approved. approved value 14 |  |
| Shift Form | +4 | **Estimate.** compared with Draconic Shifting (+4) |  |
| Gore (1d8) | +4 | natural attack table; nothing if the creature already has this attack | yes |

### Werecat Template: +67.5 DP

| Component | DP | Basis | Varies with the creature |
|---|---|---|---|
| Strength +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Constitution +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Dexterity +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Intelligence -1 | -3 | ability table; priced as the step from the creature's own modifier | yes |
| Wisdom +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Charisma -2 | -5 | ability table; priced as the step from the creature's own modifier | yes |
| Land Speed +10 ft | +4 | ±2 per 5 ft |  |
| Natural DR 1 | +3 | +3 per point |  |
| Nightvision | +2 | sense table; nothing if the creature already has it | yes |
| Scent | +4 | sense table; nothing if the creature already has it | yes |
| Resistance: all physical damage | +10 | Ch.8 §3 |  |
| Weakness: silver | -3 | one damage type |  |
| Pouncing Assault | +7 | Codex ability table |  |
| Animal Empathy | +2 | **Estimate.** compared with Telepathy (+2) |  |
| Cat's Landing | +2 | **Estimate.** narrow situational benefit |  |
| Luna Frenzy | 0 | **Estimate.** forced transformation; partly a drawback |  |
| Lycanthropic Curse | +5 | Approved. approved value 14 |  |
| Shift Form | +4 | **Estimate.** compared with Draconic Shifting (+4) |  |
| Bite (1d8) | +4 | natural attack table; nothing if the creature already has this attack | yes |
| Claw (1d6) | +5.5 | natural attack table, +1 size step; nothing if the creature already has this attack | yes |

### Wererat Template: +51.5 DP

| Component | DP | Basis | Varies with the creature |
|---|---|---|---|
| Strength +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Constitution +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Dexterity +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Intelligence -1 | -3 | ability table; priced as the step from the creature's own modifier | yes |
| Wisdom +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Charisma -1 | -3 | ability table; priced as the step from the creature's own modifier | yes |
| Nightvision | +2 | sense table; nothing if the creature already has it | yes |
| Scent | +4 | sense table; nothing if the creature already has it | yes |
| Immunity: disease | +3 | one condition or effect |  |
| Resistance: all physical damage | +10 | Ch.8 §3 |  |
| Weakness: silver | -3 | one damage type |  |
| Animal Empathy | +2 | **Estimate.** compared with Telepathy (+2) |  |
| Luna Frenzy | 0 | **Estimate.** forced transformation; partly a drawback |  |
| Lycanthropic Curse | +5 | Approved. approved value 14 |  |
| Shift Form | +4 | **Estimate.** compared with Draconic Shifting (+4) |  |
| Bite (1d8) | +4 | natural attack table; nothing if the creature already has this attack | yes |
| Claw (1d6) | +5.5 | natural attack table, +1 size step; nothing if the creature already has this attack | yes |

### Wereraven Template: +78.5 DP

| Component | DP | Basis | Varies with the creature |
|---|---|---|---|
| Constitution +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Dexterity +3 | +15 | ability table; priced as the step from the creature's own modifier | yes |
| Wisdom +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Charisma -1 | -3 | ability table; priced as the step from the creature's own modifier | yes |
| Fly Speed 40 ft | +16 | fly access +8, +1 per 5 ft | yes |
| Nightvision | +2 | sense table; nothing if the creature already has it | yes |
| Scent | +4 | sense table; nothing if the creature already has it | yes |
| Resistance: all physical damage | +10 | Ch.8 §3 |  |
| Weakness: silver | -3 | one damage type |  |
| Diving Strike | +5 | Codex ability table |  |
| Keen Sense | +4 | Codex ability table |  |
| Animal Empathy | +2 | **Estimate.** compared with Telepathy (+2) |  |
| Luna Frenzy | 0 | **Estimate.** forced transformation; partly a drawback |  |
| Lycanthropic Curse | +5 | Approved. approved value 14 |  |
| Shift Form | +4 | **Estimate.** compared with Draconic Shifting (+4) |  |
| Bite (1d8) | +4 | natural attack table; nothing if the creature already has this attack | yes |
| Claw (1d6) | +5.5 | natural attack table, +1 size step; nothing if the creature already has this attack | yes |

### Werewolf Template: +52.5 DP

| Component | DP | Basis | Varies with the creature |
|---|---|---|---|
| Strength +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Constitution +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Dexterity +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Intelligence -2 | -5 | ability table; priced as the step from the creature's own modifier | yes |
| Wisdom +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Charisma -1 | -3 | ability table; priced as the step from the creature's own modifier | yes |
| Land Speed +10 ft | +4 | ±2 per 5 ft |  |
| Natural DR 1 | +3 | +3 per point |  |
| Nightvision | +2 | sense table; nothing if the creature already has it | yes |
| Scent | +4 | sense table; nothing if the creature already has it | yes |
| Resistance: all physical damage | +10 | Ch.8 §3 |  |
| Weakness: silver | -3 | one damage type |  |
| Pack Attack | +4 | Codex ability table |  |
| Animal Empathy | +2 | **Estimate.** compared with Telepathy (+2) |  |
| Luna Frenzy | 0 | **Estimate.** forced transformation; partly a drawback |  |
| Lycanthropic Curse | +5 | Approved. approved value 14 |  |
| Shift Form | +4 | **Estimate.** compared with Draconic Shifting (+4) |  |
| Bite (1d8) | +4 | natural attack table; nothing if the creature already has this attack | yes |
| Claw (1d6) | +5.5 | natural attack table, +1 size step; nothing if the creature already has this attack | yes |

### Mournkin Template: +27 DP

| Component | DP | Basis | Varies with the creature |
|---|---|---|---|
| Dexterity +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Intelligence +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Meditation becomes a class skill | 0 | **Estimate.** no Codex value for one class skill; left at 0 |  |
| Nightvision | +2 | sense table; nothing if the creature already has it | yes |
| Life Sense | +8 | sense table; nothing if the creature already has it | yes |
| Resistance: cold | +4 | one damage type |  |
| Weakness: essence | -3 | one damage type |  |
| Grave-Touched Presence | +2 | Codex ability table |  |
| Whispers of the Grave | +2 | Codex ability table |  |
| Grave Touch (1d6) | +4 | base-damage table, Agile +1; nothing if the creature already has this attack | yes |

### Skeleton Template: +74.5 DP

| Component | DP | Basis | Varies with the creature |
|---|---|---|---|
| Type becomes Undead | +36 | Undead type ledger +36, less the replaced type's ledger (Humanoid 0); nothing if already Undead | yes |
| Strength +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Constitution +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Dexterity +1 | +4 | ability table; priced as the step from the creature's own modifier | yes |
| Intelligence set to -5 | -11 | Approved. ability table from a modifier of 0 (approved value 1 below -4); priced from the creature's own score | yes |
| Charisma set to -5 | -11 | Approved. ability table from a modifier of 0 (approved value 1 below -4); priced from the creature's own score | yes |
| Land Speed +5 ft | +2 | ±2 per 5 ft |  |
| Natural DR 1 | +3 | +3 per point |  |
| Darkvision | 0 | granted by the Undead type |  |
| Life Sense | +8 | sense table; nothing if the creature already has it | yes |
| Immunity: cold | +5 | one damage type |  |
| Immunity: fatigue | +3 | one condition or effect |  |
| Immunities the Undead type already gives | 0 | bleed, disease, paralysis, poison, sleep, soul drain, stunning, subdual |  |
| Resistance: physical (bludgeoning) | +10 | all physical damage; the exception is not priced |  |
| Resistance: electricity | +4 | one damage type |  |
| Resistance: fire | +4 | one damage type |  |
| Toughness (extra General feat) | +4 | additional feat +4 |  |
| Claw (1d6) | +5.5 | natural attack table, +1 size step; nothing if the creature already has this attack | yes |
| Skeleton skill ranks | 0 | **Estimate.** the template rewrites skill ranks; not priced |  |

### Vampire Template: +243.5 DP

| Component | DP | Basis | Varies with the creature |
|---|---|---|---|
| Type becomes Undead | +36 | Undead type ledger +36, less the replaced type's ledger (Humanoid 0); nothing if already Undead | yes |
| Strength +4 | +22 | ability table; priced as the step from the creature's own modifier | yes |
| Constitution +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Dexterity +4 | +22 | ability table; priced as the step from the creature's own modifier | yes |
| Intelligence +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Wisdom +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Charisma +4 | +22 | ability table; priced as the step from the creature's own modifier | yes |
| Darkvision | 0 | granted by the Undead type |  |
| Immunity: charm | +3 | one condition or effect |  |
| Immunity: fatigue | +3 | one condition or effect |  |
| Immunities the Undead type already gives | 0 | bleed, disease, paralysis, poison, sleep, stunning |  |
| Resistance: cold | +4 | one damage type |  |
| Resistance: electricity | +4 | one damage type |  |
| Resistance: mundane (silver) | +8 | all mundane attacks |  |
| Alertness (extra General feat) | +4 | additional feat +4 |  |
| Drink Blood | +9 | Codex ability table |  |
| Fear of Water | -1 | Codex ability table |  |
| Garlic Repulsion | -3 | Codex ability table |  |
| Sunlight Weakness | -7 | Codex ability table |  |
| Undead Spawn | +6 | Codex ability table |  |
| Innate spell: Dominate (PP 14, focus) | +13 | as priced on the published Vampire |  |
| Innate spell: Cloudkill (PP 10, focus) | +11 | as priced on the published Vampire |  |
| Innate spell: Gaseous Form (PP 8, pp) | +8 | as priced on the published Vampire |  |
| Innate spell: Shape of the Animal | +8 | **Estimate.** not on the published Vampire; +8 assumed |  |
| Innate spell: Spider Climb (PP 4, at-will) | +10 | as priced on the published Vampire |  |
| Innate spell: Charm Kind (PP 2, focus) | +7 | as priced on the published Vampire |  |
| Innate spell: Obscuring Mist (PP 2, focus) | +7 | as priced on the published Vampire |  |
| Fast Healing | +15 | **Estimate.** Regeneration's healing (+12) and Injured recovery (+3) without death protection |  |
| Claw (1d6) | +5.5 | natural attack table, +1 size step; nothing if the creature already has this attack | yes |

### Zombie Template: +41 DP

| Component | DP | Basis | Varies with the creature |
|---|---|---|---|
| Type becomes Undead | +36 | Undead type ledger +36, less the replaced type's ledger (Humanoid 0); nothing if already Undead | yes |
| Strength +2 | +9 | ability table; priced as the step from the creature's own modifier | yes |
| Dexterity -1 | -3 | ability table; priced as the step from the creature's own modifier | yes |
| Intelligence set to -5 | -11 | Approved. ability table from a modifier of 0 (approved value 1 below -4); priced from the creature's own score | yes |
| Charisma set to -5 | -11 | Approved. ability table from a modifier of 0 (approved value 1 below -4); priced from the creature's own score | yes |
| Land Speed -5 ft | -2 | ±2 per 5 ft |  |
| Darkvision | 0 | granted by the Undead type |  |
| Life Sense | +8 | sense table; nothing if the creature already has it | yes |
| Immunity: fatigue | +3 | one condition or effect |  |
| Immunities the Undead type already gives | 0 | bleed, disease, paralysis, poison, sleep, soul drain, stunning, subdual |  |
| Weakness: essence | -3 | one damage type |  |
| Weakness: slashing | -3 | one damage type |  |
| Endless Hunger | 0 | Codex ability table |  |
| Slow | -8 | Codex ability table |  |
| Undead Fortitude | +12 | Codex ability table |  |
| Mindless | 0 | marker; its effects are priced where they appear |  |
| Zombie Plague | +5 | Approved. approved value 14 |  |
| Bite (1d6) | +4 | natural attack table; nothing if the creature already has this attack | yes |
| Slam (1d8) | +5 | natural attack table; nothing if the creature already has this attack | yes |
