# Fiends & Fables Prime 0.50.2 — blank Traits fields filled from the printed text

19 December 2026. Graham: "Yes please install and fill in the blank trait fields."

## Why
The Marilith's Aura of Command had no aura on/off toggle in TRG Prime 3.721.89. The toggle is for abilities with the Aura trait, and the ability's Traits field was blank even though its text prints "Aura of Command (aura, divinity, enchantment)". Core 3.721.90 now reads the printed list when the field is blank; this release fills the field itself, so every rule that reads traits sees them.

## Survey
- 5,138 items in the module's packs have a Traits field; 2,432 are blank.
- Of the blank ones, 8 print a trait list in brackets after their name or their AP cost. All 8 are creature abilities in the Creatures pack.
- The rest print no traits (senses, Nightvision, Scent, Returned Essence, Monstrous Grab and the like) and are left blank. Nothing is invented.
- Every trait filled is one that already exists in the TRG Prime packs and is written with that spelling.

## Filled
| Creature | Ability | Printed | Traits field |
|---|---|---|---|
| Marilith | Aura of Command | (aura, divinity, enchantment) | Aura, Divinity, Enchantment |
| Marilith | Storm of Blades | 2 AP (attack) | Attack |
| Succubus | Draining Kiss | (aura, divinity, emotion) | Aura, Divinity, Emotion |
| Succubus | Embrace | 1 AP (attack) | Attack |
| Succubus | Aura of Seduction | 1 AP (divinity, enchantment, mental, word) | Divinity, Enchantment, Mental, Word |
| Quasit | Quasit Shifting | 1 AP (alteration, concentrate, divinity, polymorph) | Alteration, Concentrate, Divinity, Polymorph |
| Khavar | Aura of Paranoia | (aura, divinity, mental) | Aura, Divinity, Mental |
| Cheetah | Sprint | Action 3 AP (attack, movement) | Attack, Movement |

## Checks
- All 8,577 rows of the Creatures pack compared before and after: only these eight `system.traits` values changed.
- `tools/verify-printed-traits-0.50.2.mjs`: 20 checks, green; it fails on the 0.50.1 pack.
- `tools/printed-traits-0.50.2.mjs --check` reports no changes left.

## Note
Creatures already in a world are copies and keep their blank fields. A freshly dragged creature has them. The core's aura toggle (3.721.90) works on the old copies anyway, because it reads the printed traits.
