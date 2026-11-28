# Fiends & Fables Prime 0.49.2 — report

**Date:** 28 November 2026. **Branch:** `fix/inner-reserve-0.49.2` (from 0.49.1). Not merged, not released.

## The defect

With TRG Prime Codex, an apply with no changes raised the HP of four published creatures: Ankheg Queen 240 to 249, Avoral 189 to 198, Gondathel 279 to 291, Mammoth 291 to 302.

All four have the Inner Reserve feat (+1 HP per level). TRG Prime keeps that bonus as a stored amount in the actor's "Max HP (misc)" field, with a record of how much it wrote (`flags.trg-prime.innerReserveHPGranted`). None of the four had the record. The first time the core settled grants on a copy, it found no record, concluded nothing had been granted and added the HP. Any event that makes the core settle grants would do this, not only a Codex apply.

## Changes

| Creature | Before | Now |
|---|---|---|
| Avoral (level 9) | Max HP (misc) 9, no record | Record of 9. HP still 189. |
| Gondathel (level 12) | Max HP (misc) 12, no record | Record of 12. HP still 279. |
| Mammoth (level 11) | Max HP (misc) 11, no record | Record of 11. HP still 291. |
| Ankheg, Queen (level 9) | Max HP (misc) 0, no record; HP 240 | Max HP (misc) 9 with its record. **HP 249** (Graham, 28 November 2026: "HP becomes 249"). |

For the first three the printed HP already included the bonus, so only the record is added and nothing derives differently.

### Ankheg Queen

- HP 240 to 249: the stored current and maximum HP, and the published-statistics record. The book's figure is kept in that record as `hpBook: 240`.
- Development Points 222.8 to 224.6: nine fixed HP at 5 HP a point (Chapter 2 §2), the way the other three creatures' Inner Reserve HP is already priced.
- **Effective Level stays 8.** 224.6 DP is 89.84% of the benchmark; the −0.1 band ends at 90% (225 DP). It is 0.4 DP below that edge, so any later rise in its DP would make it Effective Level 9.

## Not changed

No document id, no item, no other creature, no other published statistic.

## Verification

- `tools/inner-reserve-0.49.2.mjs` is idempotent: a second run changes nothing.
- `tools/verify-inner-reserve-0.49.2.mjs`: 903 checks pass (it fails on the 0.49.1 pack). They cover the record and stored HP on all four, no record on any other creature, the Ankheg Queen's HP, DP and Effective Level, and stored DP and Effective Level against Chapter 9 on all 294.
- A full before-and-after comparison of all six packs: four creatures changed, exactly the fields listed.
- `tools/verify-grants-0.49.1.mjs` (6,386 checks), `tools/verify-codex-el-0.47.2.mjs` and `tests/effective-level.test.mjs` pass.
- TRG Prime Codex 0.3.3 against this pack: 202 complete ledgers, all equal to the stored DP and Effective Level, the Ankheg Queen at 224.6 DP.

## To test live

An apply with no changes should leave the HP of all four unchanged.
