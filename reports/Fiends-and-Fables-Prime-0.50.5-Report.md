# Fiends & Fables Prime 0.50.5

23 December 2026. Graham: "Yes do the fiends and fables fix"; and, asked whether the sourcebook player races are Humanoid, "Yes". Released on his word the same day ("Yes please").

## What was wrong

Nine templates are for a Humanoid: the seven lycanthropes, Mournkin and Vampire. The check read the actor's creature type item, then the sheet's Race field against ten Humanoid races. A player character built with a race item has no creature type item, and the core leaves its Race field empty, so every one of the nine was refused on such a character unless a Gamesmaster overrode it.

## What changed

`scripts/template-framework.mjs`, one new function, `actorRaceName`: the Race field if it has text; otherwise, where the actor has no creature type item, the name of its race item. `isHumanoid` reads that name against the same ten races. The template's record of the base race takes the same name. No pack, value, statistic or description changes.

A creature with a creature type item is judged exactly as before.

The list of Humanoid races gains the twenty player races of the sourcebooks: Corveth, Felinaris, Somnari (Dreams & Shadows; its Goblin was already listed); Astoriath, Kyraxi, Mithgarim, Drazhkarin, Minoth (Echoes of Steel); Aetherial, Scaelyn, Nyrinn, Emberkin (Eldritch Arts); Tianzhi, Miraku, Scree, Ryukari (Inner Tempest); Rhevani, Eshari, Kethrani, Myrathi (Pillars of Faith). Inner Tempest's four dragon races are not player races and are not added.

This release also carries 0.50.4 (22 December 2026, stored Development Points for 23 creatures), which had been installed but not released.

## Tested

Live, Foundry v14 build 367, TRG Prime 3.721.94, world "Test", with the module's own `apply` and no override:

| Check | Result |
|---|---|
| New character, no race: Werewolf refused | Pass |
| Same character with the Human race item, Race field empty: Werewolf applied, ten generated items, base race recorded "Human" | Pass |
| Removed: nothing generated left, race item kept | Pass |
| Race item Rhevani, before the sourcebook races were added: refused | Pass |
| Goblin Elite (type Humanoid): Wererat applied, as before | Pass |
| Wolf (type Animal, race item Wolf): refused, as before | Pass |

Test actors and chat cards deleted afterwards. Not run: `tests/effective-level.test.mjs` and the verify tools (they do not touch this function); a Vampire on a player character.
