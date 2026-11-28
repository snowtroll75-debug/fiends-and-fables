# Fiends & Fables Prime 0.49.1 — report

**Date:** 28 November 2026. **Branch:** `fix/type-senses-and-stray-grants-0.49.1` (from 0.49.0). Not merged, not released.

## Why

The live test of TRG Prime Codex 0.3.0 applied a design with no changes to a world copy of every published creature. On 36 of them the core grant pass added an ability, because the creature's type, race or heritage grants something the creature does not carry. Graham ruled on each group on 28 November 2026.

## Changes

| Ruling | Change | Count |
|---|---|---|
| "If the type carries a sense, the individual creature should as well." | The core Nightvision, Darkvision or Blindsight ability is added to each creature whose type grants it and which had no such card. It is the same item the grant pass adds. | 26 cards on 21 creatures |
| "Only a giant frilled lizard should have Frill Display." | "Frill Display" was the only racial ability named on 15 other heritages. The entry is cleared in the heritages pack and on each creature's own heritage item. | 15 heritages, 15 creatures |
| "Add Wail of the Departed to Ghost." | Human Ghost receives the module's own Wail of the Departed. | 1 |
| "Fix the Unicorn." | The Unicorn race named "Aura of Tranquillity"; the Unicorn carries the Codex ability "Aura of Tranquility". The race (pack and creature) now names the ability the creature has. | 1 race, 1 creature |

### Sense cards

- **Nightvision:** Air Primal - Tempast, Dao, Dretch, Earth Primal - Aerph, Earth Primal - Maoton, Earth Primal - Pebbal, Earth Primal - Stown, Fire Primal - Flaim, Marid, Nettlehide.
- **Darkvision and Nightvision:** Cursarion, Doctus, Fancalia, Nubifor, Somnichan.
- **Darkvision:** Mummy.
- **Blindsight:** Azure Muck, Crimson Muck, Dusky Muck, Golden Muck, Verdant Muck.

The cards carry no printed range, because the book gives none for these creatures.

### Frill Display cleared from

Azure Muck, Camel, Crimson Muck, Glimmerwick, Kobold Elite, Lustrian Brave, Lustrian Khrissk, Manticore, Medusa, Minotaur, Morndulir Soldier, Morndulir Worker, Riding Horse, Terradon, War Horse. Each of these heritages now names no racial ability. None of them carried a Frill Display item, so no item was removed.

## Effect on Development Points and Effective Level

- **Senses, Frill Display, Unicorn:** none. A sense the type grants is priced in the type ledger; the other two changes remove or rename a grant the creature never had.
- **Human Ghost:** Wail of the Departed is +9, the figure inside the Ghost template total approved on 28 November 2026. Its DP goes from 303.5 to 312.5 (125% of the benchmark, still the +0.1 band). **Its Effective Level stays 5.** Its audit record is updated; no other record changes.

TRG Prime Codex 0.3.2 carries the +9, so the Codex ledger for Human Ghost equals the stored figure.

## Not changed

- No document id, no artwork, no description, no published statistic.
- The Fiends & Fables ability "Aura of Tranquillity" stays in the abilities pack (a placeholder with no rules text). Nothing refers to it now.

## Verification

- `tools/grants-0.49.1.mjs` is idempotent: a second run changes nothing.
- `tools/verify-grants-0.49.1.mjs`: 6,386 checks pass. They cover every creature against its type's senses, Frill Display in three places, Human Ghost's card, DP and Effective Level, the Unicorn grant, unique 16-character item ids on every creature, and stored DP and Effective Level against Chapter 9 on all 294.
- A full before-and-after comparison of all six packs: 44 creatures, 15 heritages and 1 race changed, exactly as listed; abilities, feats and templates unchanged; every document id present before and after.
- `tools/verify-codex-el-0.47.2.mjs` passes (Human Ghost's DP and record are marked as superseded by this version).
- `tests/effective-level.test.mjs` passes.
- TRG Prime Codex 0.3.2 against this pack: 202 complete ledgers, all equal to the stored DP and Effective Level.

## To test live

An apply with no changes (Codex 0.3.2) should now add nothing to any creature. The four HP differences (Ankheg Queen, Avoral, Gondathel, Mammoth) and the five refusals are not addressed by this version.
