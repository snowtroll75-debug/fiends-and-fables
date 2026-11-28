# Fiends & Fables Prime 0.49.4 — report

**Date:** 28 November 2026. **Branch:** `fix/audit-corrections-0.49.4` (from 0.49.3). Not merged, not released. Approved by Graham, 28 November 2026.

## What this is

Corrections to the creature balance audit, found by checking it against the Fiends & Fables 3.0 book. Two were errors in the audit; three were gaps in the module's data that the audit then priced wrongly.

1. **Casting misread (audit error).** The audit counted any creature with a Caster Level as a class caster. Ten published creatures have only innate spells and carry a Caster Level because it sets their innate spell DCs. They were charged a class casting cost (4 to 41 DP) the book does not give them.
2. **Repertoire cards misread (audit error).** Storm Crow, Forest Troll and Storm Giant Shaman have repertoire cards whose wording the audit did not read ("18 additional learned spells"; "4 PP 0 spells and 20 additional spells"), so their learned spells were not priced.
3. **Missing repertoire cards (data).** Shade Wraith, Noxmortis and Salamaxis are class casters in the book and had no card.
4. **Yulussil's spells (data).** The book prints its whole list; the module had none of it.
5. **Printed DR (data).** The module's record of the printed block said DR 0 for Shark, Magnuslamnia and Shambler; the book prints 1, 6 and 6.

Aboleth, which I listed on 28 November as a tenth Effective Level change, is **not** changed: the caster line I read belongs to the Aboleth Magi variant printed under it, which the module already has as its own creature.

## Changes to the creatures

- **Shade Wraith, Noxmortis, Salamaxis:** a "Learned Spell Repertoire" card each (2 cantrips and 20 spells; 4 and 22; 2 and 9), as the book prints. The learned spells are not named in the book and none are invented.
- **Yulussil:** its 31 class spells and 4 innate spells, copied from the core TRG Prime spells pack. True Seeing is constant, Conjure Elemental at will, and Shadow Blast and Solid Fog are Focus spells, which is how the module records an innate spell with no stated frequency. Printed innate DC 35 (+25) is recorded on each.
- **Shark, Magnuslamnia, Shambler:** the record of the printed DR is corrected. The creatures already had the DR; nothing in play changes.
- The other fourteen creatures are unchanged apart from their stored figures.

## Corrected Development Points and Effective Level

Nine Effective Levels change (in bold); eleven creatures change DP only.

| Creature | Level | DP before | DP now | EL before | EL now | Why |
|---|---|---|---|---|---|---|
| Nightmare | 7 | 400 | 363 | 9 | **8** | Innate only: class casting cost removed |
| Nightmare Lord | 12 | 443 | 406 | 16 | **15** | Innate only: class casting cost removed |
| Noxmortis | 18 | 531.5 | 580.5 | 28 | **30** | Class repertoire priced |
| Salamaxis | 10 | 259 | 280.5 | 10 | **11** | Class repertoire priced |
| Shade Wraith | 20 | 459 | 497 | 28 | **30** | Class repertoire priced |
| Somnichan | 20 | 679.5 | 642.5 | 38 | **36** | Innate only: class casting cost removed |
| Storm Crow | 12 | 302.5 | 329.5 | 13 | **14** | Class repertoire priced |
| Storm Giant Shaman | 18 | 356 | 402 | 21 | **23** | Class repertoire priced |
| Yulussil | 20 | 480 | 584.5 | 30 | **34** | Class casting, 31 class spells and 4 innate spells priced |
| Forest Troll | 7 | 274.5 | 285 | 7 | 7 | Class repertoire priced |
| Gondathel | 12 | 423.4 | 382.4 | 15 | 15 | Innate only: class casting cost removed |
| Magnuslamnia | 14 | 244 | 262 | 14 | 14 | Printed natural DR priced |
| Nettlehide | 9 | 367 | 363 | 10 | 10 | Innate only: class casting cost removed |
| Nubifor | 15 | 572 | 535 | 24 | 24 | Innate only: class casting cost removed |
| Pyraquenil | 4 | 361 | 320 | 4 | 4 | Innate only: class casting cost removed |
| Rumellor | 16 | 472.5 | 435.5 | 22 | 22 | Innate only: class casting cost removed |
| Shambler | 6 | 226 | 244 | 6 | 6 | Printed natural DR priced |
| Shark | 4 | 158 | 161 | 3 | 3 | Printed natural DR priced |
| Wraith | 10 | 366.5 | 349.5 | 12 | 12 | Innate only: class casting cost removed |
| Wysp | 7 | 299 | 262 | 7 | 7 | Innate only: class casting cost removed |

Yulussil's corrected Effective Level, 34, is the one the book prints.

Each creature's audit record carries `corrected: "0.49.4"` and the reason.

## Not done, for follow-up

- **Casting statistics.** This version adds what the DP needs (cards and spell items). I have not checked that Shade Wraith, Noxmortis, Salamaxis and Yulussil show the book's Spellcraft and Power Points on the sheet (Yulussil: +28 and 88). That is for the live test.
- **Innate frequency.** On several creatures a spell the book prints as "(constant)" is stored as at will (True Seeing on Somnichan; Speak with Plants and Speak with Animals on Nettlehide). Constant is 2 DP more than at will. Not changed here.
- **Azur.** Its record of the printed DR says 2; the book prints 6 (Chest 4, Natural 2). The natural 2 comes from its Iron Hide feat, so I have not priced it. Not changed here.

## Verification

- `tools/audit-corrections-0.49.4.mjs` is idempotent.
- `tools/verify-audit-corrections-0.49.4.mjs`: 1,002 checks pass. They cover the three cards, Yulussil's 35 spells, the three DR records, every corrected figure against Chapter 9, the nine Effective Level changes by name, and stored DP, Effective Level and item ids on all 294 creatures.
- A full before-and-after comparison of all six packs: 20 creatures changed; no existing item altered; 38 items added (35 on Yulussil, one card on each of three creatures).
- The 0.49.3, 0.49.2, 0.49.1 and 0.47.2 verifiers and `tests/effective-level.test.mjs` pass.
- TRG Prime Codex 0.3.5 against this pack: all 294 creatures have complete ledgers, each equal to the stored DP and Effective Level.
