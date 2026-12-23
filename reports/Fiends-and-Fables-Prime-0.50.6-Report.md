# Fiends & Fables Prime 0.50.6

23 December 2026. Released at Graham's instruction the same day ("Yes please release all").

The template API gains `check(actor, key)`. It returns the reason a template would be refused on an actor, or null, by running the check `apply` already makes. Nothing is written.

Why: the TRG Prime Codex previews a template before applying it, and could not say that a requirement was unmet. Every creature in the compendium has its Race field filled in, and this module's list of Humanoid races is its own, so the Codex could not tell without guessing. Graham, 23 December 2026, on adding the warning to the preview: "Yes please".

One line in `scripts/template-framework.mjs`. No pack, value or statistic changes; `apply` and `remove` are unchanged.

Tested live (Foundry v14 build 367, TRG Prime 3.721.95, Codex 0.21.1, world "Test"), through the Codex preview: Werewolf on a Wolf, "may only be applied to a Humanoid creature"; Lich on a Wolf and on a 5th-level character, "requires a spellcasting creature of 15th level or higher"; Ghost on a Wolf and Wererat on Goblin Elite, nothing. All 15 verifiers pass.
