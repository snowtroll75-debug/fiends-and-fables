# Dragon advancement DP table

28 November 2026. **Approved by Graham on 28 November 2026 and built into module 0.49.0.** This is what the dragon framework uses to set the Effective Level when a dragon is advanced. The text below is the proposal as approved.

## The method

A dragon's DP splits into two parts:

- **Fixed:** what advancement never touches: the Wyrm type and class, the NPC combat package, High Magic, the breath weapon, cantrips, the species' immunity and sense, and anything particular to that actor. About 245 to 255 DP on every published dragon.
- **Table-driven:** what the Dragon Level Table sets: size, Speeds, ability modifiers, natural DR, natural attacks, the species' progression abilities and the spell repertoire.

On advancing, the module keeps the actor's fixed part, replaces the table-driven part with the table's figure for the new step, and applies Chapter 9 at the new level. For a published dragon the fixed part is its audited DP less its audited table-driven part; I ship those 24 figures with the module. A dragon the framework has already advanced remembers its fixed part.

I priced the table-driven part exactly as the audit ledger prices the published dragons. At the eight youngest published dragons (step +0) the model reproduces the audited figure exactly, except the Cave Dragon, which is 3 DP lower because its Scaleborn prints 4 repertoire spells where the rule gives 2.

## The table

Total DP and EL for each species at each age category, using the fixed part of that species' youngest published dragon. All 21 steps are in the data; these are the 12 that start an age category.

| Age category | Step | Cave | Cold | Fire | Forest | Guardian | Light | Sea | Shade |
|---|---|---|---|---|---|---|---|---|---|
| Scaleborn | +0 | L4: 319.5 DP, **EL 4** | L4: 330.5 DP, **EL 4** | L6: 324 DP, **EL 6** | L5: 315 DP, **EL 5** | L8: 403 DP, **EL 10** | L5: 335 DP, **EL 6** | L4: 317.5 DP, **EL 4** | L7: 354.5 DP, **EL 8** |
| Scalewoken | +2 | L6: 373 DP, **EL 7** | L6: 378 DP, **EL 7** | L8: 372.5 DP, **EL 9** | L7: 361.5 DP, **EL 8** | L10: 466.5 DP, **EL 14** | L7: 381.5 DP, **EL 9** | L6: 374 DP, **EL 7** | L9: 402 DP, **EL 11** |
| Wingborn | +4 | L8: 416.5 DP, **EL 10** | L8: 421.5 DP, **EL 10** | L10: 424 DP, **EL 13** | L9: 401 DP, **EL 11** | L12: 527 DP, **EL 19** | L9: 419 DP, **EL 11** | L8: 418.5 DP, **EL 10** | L11: 445.5 DP, **EL 15** |
| Talon | +6 | L10: 467 DP, **EL 14** | L10: 469 DP, **EL 14** | L12: 473.5 DP, **EL 16** | L11: 444.5 DP, **EL 15** | L14: 579.5 DP, **EL 23** | L11: 466.5 DP, **EL 15** | L10: 451 DP, **EL 14** | L13: 494 DP, **EL 19** |
| Hightalon | +8 | L12: 524.5 DP, **EL 18** | L12: 532.5 DP, **EL 19** | L14: 524 DP, **EL 21** | L13: 496 DP, **EL 19** | L16: 633 DP, **EL 28** | L13: 524 DP, **EL 19** | L12: 515.5 DP, **EL 18** | L15: 541.5 DP, **EL 24** |
| Crownscale | +10 | L14: 572 DP, **EL 22** | L14: 582 DP, **EL 23** | L16: 564.5 DP, **EL 25** | L15: 549.5 DP, **EL 24** | L18: 693.5 DP, **EL 34** | L15: 567.5 DP, **EL 24** | L14: 568 DP, **EL 22** | L17: 590 DP, **EL 28** |
| Sovereign | +12 | L16: 586.5 DP, **EL 27** | L16: 598.5 DP, **EL 27** | L18: 587 DP, **EL 30** | L17: 566 DP, **EL 27** | L20: 714 DP, **EL 38** | L17: 590 DP, **EL 28** | L16: 596.5 DP, **EL 27** | L19: 612.5 DP, **EL 32** |
| Deepscale | +14 | L18: 642 DP, **EL 32** | L18: 656 DP, **EL 32** | L20: 643.5 DP, **EL 36** | L19: 619.5 DP, **EL 32** | L22: 785.5 DP, **EL 46** | L19: 651.5 DP, **EL 34** | L18: 654 DP, **EL 32** | L21: 673 DP, **EL 37** |
| Elderscale | +16 | L20: 713.5 DP, **EL 38** | L20: 720.5 DP, **EL 38** | L22: 712 DP, **EL 41** | L21: 674 DP, **EL 37** | L24: 845 DP, **EL 52** | L21: 720 DP, **EL 39** | L20: 720.5 DP, **EL 38** | L23: 720.5 DP, **EL 43** |
| Mythwrought | +18 | L22: 749 DP, **EL 44** | L22: 759 DP, **EL 44** | L24: 747.5 DP, **EL 48** | L23: 708.5 DP, **EL 43** | L26: 887.5 DP, **EL 59** | L23: 758.5 DP, **EL 46** | L22: 756 DP, **EL 44** | L25: 761 DP, **EL 50** |
| Worldwyrm | +19 | L23: 753.5 DP, **EL 46** | L23: 764.5 DP, **EL 46** | L25: 753 DP, **EL 50** | L24: 715.5 DP, **EL 45** | L27: 893 DP, **EL 62** | L24: 765.5 DP, **EL 48** | L23: 761.5 DP, **EL 46** | L26: 768 DP, **EL 52** |
| Primordial | +20 | L24: 774.5 DP, **EL 48** | L24: 788.5 DP, **EL 50** | L26: 778 DP, **EL 54** | L25: 738 DP, **EL 50** | L28: 918 DP, **EL 64** | L25: 784 DP, **EL 52** | L24: 786.5 DP, **EL 50** | L27: 787.5 DP, **EL 56** |

## Advanced dragons differ from the printed examples

By your ruling the Dragon Level Table is followed over the printed examples, so a dragon rebuilt by the framework is not identical to the printed dragon of the same age. Mostly the table gives higher ability modifiers and more progression abilities. This is what each published dragon would become if you ran the framework on it at its own age:

| Published dragon | Step | Audited DP | Stored EL | Table-driven part: audited | Table-driven part: by the table | DP after the framework | EL after the framework |
|---|---|---|---|---|---|---|---|
| Cave Dragon, Scaleborn | +0 | 322.5 | 4 | 72.5 | 69.5 | 319.5 | 4 |
| Cave Dragon, Sovereign | +12 | 592 | 27 | 340.5 | 336.5 | 588 | 27 |
| Cave Dragon, Talon | +6 | 465 | 14 | 215 | 217 | 467 | 14 |
| Cold Dragon, Scaleborn | +0 | 330.5 | 4 | 83.5 | 83.5 | 330.5 | 4 |
| Cold Dragon, Sovereign | +12 | 573.5 | 25 | 326.5 | 351.5 | 598.5 | 27 **(changes)** |
| Cold Dragon, Talon | +6 | 459 | 14 | 212 | 222 | 469 | 14 |
| Fire Dragon, Scaleborn | +0 | 324 | 6 | 77 | 77 | 324 | 6 |
| Fire Dragon, Sovereign | +12 | 576 | 30 | 322 | 340 | 594 | 30 |
| Fire Dragon, Talon | +6 | 468.5 | 16 | 221.5 | 226.5 | 473.5 | 16 |
| Forest Dragon, Scaleborn | +0 | 315 | 5 | 67 | 67 | 315 | 5 |
| Forest Dragon, Sovereign | +12 | 537.5 | 27 | 287 | 318 | 568.5 | 27 |
| Forest Dragon, Talon | +6 | 433.5 | 15 | 182.5 | 196.5 | 447.5 | 15 |
| Guardian Dragon, Hatchling | +0 | 403 | 10 | 150.5 | 150.5 | 403 | 10 |
| Guardian Dragon, Sovereign | +12 | 673.5 | 36 | 428.5 | 461.5 | 706.5 | 38 **(changes)** |
| Guardian Dragon, Talon | +6 | 566 | 22 | 311 | 327 | 582 | 23 **(changes)** |
| Light Dragon, Scaleborn | +0 | 335 | 6 | 81 | 81 | 335 | 6 |
| Light Dragon, Sovereign | +12 | 573.5 | 27 | 330 | 336 | 579.5 | 28 **(changes)** |
| Light Dragon, Talon | +6 | 463.5 | 15 | 219.5 | 212.5 | 456.5 | 15 |
| Sea Dragon, Scaleborn | +0 | 317.5 | 4 | 71.5 | 71.5 | 317.5 | 4 |
| Sea Dragon, Sovereign | +12 | 582.5 | 27 | 328.5 | 350.5 | 604.5 | 27 |
| Sea Dragon, Talon | +6 | 445.5 | 14 | 194 | 205 | 456.5 | 14 |
| Shade Dragon, Mature | +12 | 563 | 30 | 315.5 | 367.5 | 615 | 32 **(changes)** |
| Shade Dragon, Scaleborn | +0 | 354.5 | 8 | 109.5 | 109.5 | 354.5 | 8 |
| Shade Dragon, Talon | +6 | 481 | 19 | 236 | 249 | 494 | 19 |

A published dragon that is never advanced keeps its stored EL. The change only happens when the framework rebuilds it.

## Values I need you to approve

**The repertoire rule.** A dragon knows floor(1.5 × level) − 4 repertoire spells, at +1.5 DP each. This fits 22 of the 24 published dragons; the Cave Dragon, Scaleborn prints 4 (the rule gives 2) and the Sea Dragon, Sovereign prints 22 (the rule gives 20). The framework does not write a repertoire, so this is a pricing rule only.

**Progression abilities the Codex does not list:**

| Ability | Proposed DP | Reasoning | Species |
|---|---|---|---|
| Wild Stride | +4 | extra General feat (+4) | Cave, Forest |
| Caustic Strikes | +7 | Elemental Strikes (+7) | Cave |
| Sweep | 0 | the book gives no damage profile; nothing priced until it has one | Cave, Cold, Fire, Forest, Guardian, Light, Sea, Shade |
| Freezing Blood | +4 | same shape as Caustic Blood and Fiery Blood (+4) | Cold |
| Scorching Breath | +6 | a breath upgrade; Clinging Breath is +6 | Fire |
| Wild Empathy | +2 | as priced on the published Forest Dragon | Forest |
| Plant Shape | +4 | as Wild Shape on the published Forest Dragon (+4) | Forest |
| Elemental Shape | +4 | as Plant Shape | Forest |
| Venomous Blood | +4 | same shape as Caustic Blood and Fiery Blood (+4) | Forest |
| Guardian Luck | +6 | a reroll; between Keen Sense (+4) and Elusive Movement (+6) | Guardian |

Everything else in the table-driven part is a Codex value or one of your approved values (ability modifiers beyond ±4 use approved value 1).

## Behaviour I would build

1. **Advance or set age:** level, DP, EL and the EL 0 marker are written together, with a notice such as "Cave Dragon advanced to Base +12 (Sovereign), level 16. 319.5 to 586.5 DP; Effective Level 4 to 27."
2. **Published dragon, first advance:** its fixed part is taken from the shipped figures, matched by species and step.
3. **A dragon with no stored DP and no shipped figure** (a homebrew dragon): advanced as now, EL left alone, with a warning that gives the table-driven DP.
4. **Player-character dragons:** left alone.

## Appendix: the table-driven part, step by step

### Cave Dragon (fixed part 250 DP)

| Step | Age | Level | Size | Table-driven DP | Total DP | EL | What the step adds |
|---|---|---|---|---|---|---|---|
| +0 | Scaleborn | 4 | medium | 69.5 | 319.5 | 4 |  |
| +1 | Scaleborn | 5 | medium | 79 | 329 | 6 |  |
| +2 | Scalewoken | 6 | large | 123 | 373 | 7 | Wild Stride +4 |
| +3 | Scalewoken | 7 | large | 127.5 | 377.5 | 9 |  |
| +4 | Wingborn | 8 | huge | 166.5 | 416.5 | 10 | Draconic Assault +6 |
| +5 | Wingborn | 9 | huge | 171 | 421 | 11 |  |
| +6 | Talon | 10 | huge | 217 | 467 | 14 | Frightful Aura +18; attacks Bite, Claw, Wings |
| +7 | Talon | 11 | huge | 221.5 | 471.5 | 15 |  |
| +8 | Hightalon | 12 | gargantuan | 274.5 | 524.5 | 18 | Wing Buffet +13 |
| +9 | Hightalon | 13 | gargantuan | 279 | 529 | 20 |  |
| +10 | Crownscale | 14 | gargantuan | 322 | 572 | 22 | Slowing Breath +10; attacks Bite, Claw, Wings, Tail |
| +11 | Crownscale | 15 | gargantuan | 326.5 | 576.5 | 25 |  |
| +12 | Sovereign | 16 | gargantuan | 336.5 | 586.5 | 27 | Caustic Blood +4 |
| +13 | Sovereign | 17 | gargantuan | 341 | 591 | 28 |  |
| +14 | Deepscale | 18 | gargantuan | 392 | 642 | 32 | Caustic Strikes +7 |
| +15 | Deepscale | 19 | gargantuan | 396.5 | 646.5 | 34 |  |
| +16 | Elderscale | 20 | colossal | 463.5 | 713.5 | 38 | Draconic Shifting +4; Crush +16 |
| +17 | Elderscale | 21 | colossal | 468 | 718 | 39 |  |
| +18 | Mythwrought | 22 | colossal | 499 | 749 | 44 |  |
| +19 | Worldwyrm | 23 | colossal | 503.5 | 753.5 | 46 |  |
| +20 | Primordial | 24 | colossal | 524.5 | 774.5 | 48 | Sweep 0 |

### Cold Dragon (fixed part 247 DP)

| Step | Age | Level | Size | Table-driven DP | Total DP | EL | What the step adds |
|---|---|---|---|---|---|---|---|
| +0 | Scaleborn | 4 | small | 83.5 | 330.5 | 4 | Ice Climb +5 |
| +1 | Scaleborn | 5 | small | 95 | 342 | 6 |  |
| +2 | Scalewoken | 6 | medium | 131 | 378 | 7 | Snow Vision +2 |
| +3 | Scalewoken | 7 | medium | 136.5 | 383.5 | 9 |  |
| +4 | Wingborn | 8 | large | 174.5 | 421.5 | 10 | Draconic Assault +6 |
| +5 | Wingborn | 9 | large | 180 | 427 | 12 |  |
| +6 | Talon | 10 | large | 222 | 469 | 14 | Wing Buffet +13; attacks Bite, Claw, Wings |
| +7 | Talon | 11 | large | 227.5 | 474.5 | 15 |  |
| +8 | Hightalon | 12 | huge | 285.5 | 532.5 | 19 | Frightful Aura +18 |
| +9 | Hightalon | 13 | huge | 291 | 538 | 20 |  |
| +10 | Crownscale | 14 | huge | 335 | 582 | 23 | Freezing Aura +10; attacks Bite, Claw, Wings, Tail |
| +11 | Crownscale | 15 | huge | 340.5 | 587.5 | 25 |  |
| +12 | Sovereign | 16 | huge | 351.5 | 598.5 | 27 | Draconic Shifting +4 |
| +13 | Sovereign | 17 | huge | 357 | 604 | 28 |  |
| +14 | Deepscale | 18 | huge | 409 | 656 | 32 | Freezing Blood +4 |
| +15 | Deepscale | 19 | huge | 414.5 | 661.5 | 34 |  |
| +16 | Elderscale | 20 | gargantuan | 473.5 | 720.5 | 38 | Reflective Scales +14; Crush +16 |
| +17 | Elderscale | 21 | gargantuan | 479 | 726 | 42 |  |
| +18 | Mythwrought | 22 | gargantuan | 512 | 759 | 44 |  |
| +19 | Worldwyrm | 23 | gargantuan | 517.5 | 764.5 | 46 |  |
| +20 | Primordial | 24 | gargantuan | 541.5 | 788.5 | 50 | Sweep 0 |

### Fire Dragon (fixed part 247 DP)

| Step | Age | Level | Size | Table-driven DP | Total DP | EL | What the step adds |
|---|---|---|---|---|---|---|---|
| +0 | Scaleborn | 6 | small | 77 | 324 | 6 | Smokevision +3 |
| +1 | Scaleborn | 7 | small | 89.5 | 336.5 | 8 |  |
| +2 | Scalewoken | 8 | medium | 125.5 | 372.5 | 9 | Draconic Assault +6 |
| +3 | Scalewoken | 9 | medium | 131 | 378 | 11 |  |
| +4 | Wingborn | 10 | large | 177 | 424 | 13 | Wing Buffet +13 |
| +5 | Wingborn | 11 | large | 182.5 | 429.5 | 15 |  |
| +6 | Talon | 12 | large | 226.5 | 473.5 | 16 | Frightful Aura +18; attacks Bite, Claw, Wings |
| +7 | Talon | 13 | large | 232 | 479 | 19 |  |
| +8 | Hightalon | 14 | huge | 277 | 524 | 21 | Draconic Shifting +4 |
| +9 | Hightalon | 15 | huge | 282.5 | 529.5 | 24 |  |
| +10 | Crownscale | 16 | huge | 317.5 | 564.5 | 25 | Fiery Blood +4; attacks Bite, Claw, Wings, Tail |
| +11 | Crownscale | 17 | huge | 323 | 570 | 27 |  |
| +12 | Sovereign | 18 | huge | 340 | 587 | 30 | Fiery Aura +10 |
| +13 | Sovereign | 19 | huge | 345.5 | 592.5 | 32 |  |
| +14 | Deepscale | 20 | huge | 396.5 | 643.5 | 36 | Scorching Breath +6 |
| +15 | Deepscale | 21 | huge | 402 | 649 | 37 |  |
| +16 | Elderscale | 22 | gargantuan | 465 | 712 | 41 | Spell Resilience +18; Crush +16 |
| +17 | Elderscale | 23 | gargantuan | 470.5 | 717.5 | 43 |  |
| +18 | Mythwrought | 24 | gargantuan | 500.5 | 747.5 | 48 |  |
| +19 | Worldwyrm | 25 | gargantuan | 506 | 753 | 50 |  |
| +20 | Primordial | 26 | gargantuan | 531 | 778 | 54 | Sweep 0 |

### Forest Dragon (fixed part 248 DP)

| Step | Age | Level | Size | Table-driven DP | Total DP | EL | What the step adds |
|---|---|---|---|---|---|---|---|
| +0 | Scaleborn | 5 | small | 67 | 315 | 5 |  |
| +1 | Scaleborn | 6 | small | 79 | 327 | 7 |  |
| +2 | Scalewoken | 7 | medium | 113.5 | 361.5 | 8 | Wild Stride +4 |
| +3 | Scalewoken | 8 | medium | 120.5 | 368.5 | 9 |  |
| +4 | Wingborn | 9 | large | 153 | 401 | 11 | Wild Empathy +2 |
| +5 | Wingborn | 10 | large | 160 | 408 | 13 |  |
| +6 | Talon | 11 | large | 196.5 | 444.5 | 15 | Wing Buffet +13; attacks Bite, Claw, Wings |
| +7 | Talon | 12 | large | 203.5 | 451.5 | 16 |  |
| +8 | Hightalon | 13 | huge | 248 | 496 | 19 | Draconic Assault +6 |
| +9 | Hightalon | 14 | huge | 255 | 503 | 21 |  |
| +10 | Crownscale | 15 | huge | 301.5 | 549.5 | 24 | Frightful Aura +18; attacks Bite, Claw, Wings, Tail |
| +11 | Crownscale | 16 | huge | 308.5 | 556.5 | 25 |  |
| +12 | Sovereign | 17 | huge | 318 | 566 | 27 | Plant Shape +4 |
| +13 | Sovereign | 18 | huge | 325 | 573 | 28 |  |
| +14 | Deepscale | 19 | huge | 371.5 | 619.5 | 32 | Elemental Shape +4 |
| +15 | Deepscale | 20 | huge | 378.5 | 626.5 | 36 |  |
| +16 | Elderscale | 21 | gargantuan | 426 | 674 | 37 | Venomous Blood +4; Crush +16 |
| +17 | Elderscale | 22 | gargantuan | 433 | 681 | 41 |  |
| +18 | Mythwrought | 23 | gargantuan | 460.5 | 708.5 | 43 |  |
| +19 | Worldwyrm | 24 | gargantuan | 467.5 | 715.5 | 45 |  |
| +20 | Primordial | 25 | gargantuan | 490 | 738 | 50 | Sweep 0 |

### Guardian Dragon (fixed part 252.5 DP)

| Step | Age | Level | Size | Table-driven DP | Total DP | EL | What the step adds |
|---|---|---|---|---|---|---|---|
| +0 | Scaleborn | 8 | medium | 150.5 | 403 | 10 | Draconic Shifting +4; Spell Resilience +18 |
| +1 | Scaleborn | 9 | medium | 163 | 415.5 | 11 |  |
| +2 | Scalewoken | 10 | large | 214 | 466.5 | 14 | Draconic Assault +6 |
| +3 | Scalewoken | 11 | large | 219.5 | 472 | 15 |  |
| +4 | Wingborn | 12 | huge | 274.5 | 527 | 19 | Frightful Aura +18 |
| +5 | Wingborn | 13 | huge | 280 | 532.5 | 20 |  |
| +6 | Talon | 14 | huge | 327 | 579.5 | 23 | Wing Buffet +13; attacks Bite, Claw, Wings |
| +7 | Talon | 15 | huge | 332.5 | 585 | 25 |  |
| +8 | Hightalon | 16 | gargantuan | 380.5 | 633 | 28 | Flyby Attack +4 |
| +9 | Hightalon | 17 | gargantuan | 386 | 638.5 | 30 |  |
| +10 | Crownscale | 18 | gargantuan | 441 | 693.5 | 34 | Crush +16; attacks Bite, Claw, Wings, Tail |
| +11 | Crownscale | 19 | gargantuan | 446.5 | 699 | 36 |  |
| +12 | Sovereign | 20 | gargantuan | 461.5 | 714 | 38 | Draconic Roar +8 |
| +13 | Sovereign | 21 | gargantuan | 467 | 719.5 | 39 |  |
| +14 | Deepscale | 22 | gargantuan | 533 | 785.5 | 46 | Reflective Scales +14 |
| +15 | Deepscale | 23 | gargantuan | 538.5 | 791 | 48 |  |
| +16 | Elderscale | 24 | colossal | 592.5 | 845 | 52 | Guardian Luck +6 |
| +17 | Elderscale | 25 | colossal | 598 | 850.5 | 55 |  |
| +18 | Mythwrought | 26 | colossal | 635 | 887.5 | 59 |  |
| +19 | Worldwyrm | 27 | colossal | 640.5 | 893 | 62 |  |
| +20 | Primordial | 28 | colossal | 665.5 | 918 | 64 | Sweep 0 |

### Light Dragon (fixed part 254 DP)

| Step | Age | Level | Size | Table-driven DP | Total DP | EL | What the step adds |
|---|---|---|---|---|---|---|---|
| +0 | Scaleborn | 5 | small | 81 | 335 | 6 |  |
| +1 | Scaleborn | 6 | small | 93 | 347 | 7 |  |
| +2 | Scalewoken | 7 | medium | 127.5 | 381.5 | 9 | Flyby Attack +4 |
| +3 | Scalewoken | 8 | medium | 134.5 | 388.5 | 10 |  |
| +4 | Wingborn | 9 | large | 165 | 419 | 11 | Draconic Assault +6 |
| +5 | Wingborn | 10 | large | 172 | 426 | 14 |  |
| +6 | Talon | 11 | large | 212.5 | 466.5 | 15 | Wing Buffet +13; attacks Bite, Claw, Wings |
| +7 | Talon | 12 | large | 219.5 | 473.5 | 16 |  |
| +8 | Hightalon | 13 | huge | 270 | 524 | 19 | Frightful Aura +18 |
| +9 | Hightalon | 14 | huge | 277 | 531 | 22 |  |
| +10 | Crownscale | 15 | huge | 313.5 | 567.5 | 24 | Draconic Shifting +4; attacks Bite, Claw, Wings, Tail |
| +11 | Crownscale | 16 | huge | 320.5 | 574.5 | 25 |  |
| +12 | Sovereign | 17 | huge | 336 | 590 | 28 | Shocking Aura +10 |
| +13 | Sovereign | 18 | huge | 343 | 597 | 30 |  |
| +14 | Deepscale | 19 | huge | 397.5 | 651.5 | 34 | Reflective Scales +14 |
| +15 | Deepscale | 20 | huge | 404.5 | 658.5 | 36 |  |
| +16 | Elderscale | 21 | gargantuan | 466 | 720 | 39 | Spell Resilience +18; Crush +16 |
| +17 | Elderscale | 22 | gargantuan | 473 | 727 | 44 |  |
| +18 | Mythwrought | 23 | gargantuan | 504.5 | 758.5 | 46 |  |
| +19 | Worldwyrm | 24 | gargantuan | 511.5 | 765.5 | 48 |  |
| +20 | Primordial | 25 | gargantuan | 530 | 784 | 52 | Sweep 0 |

### Sea Dragon (fixed part 246 DP)

| Step | Age | Level | Size | Table-driven DP | Total DP | EL | What the step adds |
|---|---|---|---|---|---|---|---|
| +0 | Scaleborn | 4 | medium | 71.5 | 317.5 | 4 | Water Glide +3 |
| +1 | Scaleborn | 5 | medium | 83 | 329 | 6 |  |
| +2 | Scalewoken | 6 | large | 128 | 374 | 7 | Sonar Sense +6 |
| +3 | Scalewoken | 7 | large | 133.5 | 379.5 | 9 |  |
| +4 | Wingborn | 8 | huge | 172.5 | 418.5 | 10 | Swimby Attack +4 |
| +5 | Wingborn | 9 | huge | 178 | 424 | 11 |  |
| +6 | Talon | 10 | huge | 205 | 451 | 14 | Draconic Assault +6 |
| +7 | Talon | 11 | huge | 210.5 | 456.5 | 15 |  |
| +8 | Hightalon | 12 | gargantuan | 269.5 | 515.5 | 18 | Frightful Aura +18 |
| +9 | Hightalon | 13 | gargantuan | 275 | 521 | 19 |  |
| +10 | Crownscale | 14 | gargantuan | 322 | 568 | 22 | Swallow +15; attacks Bite, Claw, Tail |
| +11 | Crownscale | 15 | gargantuan | 327.5 | 573.5 | 24 |  |
| +12 | Sovereign | 16 | gargantuan | 350.5 | 596.5 | 27 | Crush +16 |
| +13 | Sovereign | 17 | gargantuan | 356 | 602 | 28 |  |
| +14 | Deepscale | 18 | gargantuan | 408 | 654 | 32 | Draconic Roar +8 |
| +15 | Deepscale | 19 | gargantuan | 413.5 | 659.5 | 34 |  |
| +16 | Elderscale | 20 | colossal | 474.5 | 720.5 | 38 | Reflective Scales +14 |
| +17 | Elderscale | 21 | colossal | 480 | 726 | 42 |  |
| +18 | Mythwrought | 22 | colossal | 510 | 756 | 44 |  |
| +19 | Worldwyrm | 23 | colossal | 515.5 | 761.5 | 46 |  |
| +20 | Primordial | 24 | colossal | 540.5 | 786.5 | 50 | Sweep 0 |

### Shade Dragon (fixed part 245 DP)

| Step | Age | Level | Size | Table-driven DP | Total DP | EL | What the step adds |
|---|---|---|---|---|---|---|---|
| +0 | Scaleborn | 7 | tiny | 109.5 | 354.5 | 8 | Spell Resilience +18 |
| +1 | Scaleborn | 8 | tiny | 121.5 | 366.5 | 9 |  |
| +2 | Scalewoken | 9 | small | 157 | 402 | 11 | Draconic Shifting +4 |
| +3 | Scalewoken | 10 | small | 164 | 409 | 13 |  |
| +4 | Wingborn | 11 | medium | 200.5 | 445.5 | 15 | Frightful Aura +18 |
| +5 | Wingborn | 12 | medium | 207.5 | 452.5 | 16 |  |
| +6 | Talon | 13 | medium | 249 | 494 | 19 | Wing Buffet +13; attacks Bite, Claw, Wings |
| +7 | Talon | 14 | medium | 256 | 501 | 21 |  |
| +8 | Hightalon | 15 | large | 296.5 | 541.5 | 24 | Coldfire Aura +10 |
| +9 | Hightalon | 16 | large | 303.5 | 548.5 | 25 |  |
| +10 | Crownscale | 17 | large | 345 | 590 | 28 | Draconic Roar +8; attacks Bite, Claw, Wings, Tail |
| +11 | Crownscale | 18 | large | 352 | 597 | 30 |  |
| +12 | Sovereign | 19 | large | 367.5 | 612.5 | 32 | Souldrinker +10 |
| +13 | Sovereign | 20 | large | 374.5 | 619.5 | 34 |  |
| +14 | Deepscale | 21 | large | 428 | 673 | 37 | Shadow Breath +9 |
| +15 | Deepscale | 22 | large | 435 | 680 | 41 |  |
| +16 | Elderscale | 23 | huge | 475.5 | 720.5 | 43 | Crush +16 |
| +17 | Elderscale | 24 | huge | 482.5 | 727.5 | 48 |  |
| +18 | Mythwrought | 25 | huge | 516 | 761 | 50 |  |
| +19 | Worldwyrm | 26 | huge | 523 | 768 | 52 |  |
| +20 | Primordial | 27 | huge | 542.5 | 787.5 | 56 | Sweep 0 |
