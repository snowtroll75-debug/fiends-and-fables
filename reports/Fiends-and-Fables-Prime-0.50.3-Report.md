# Fiends & Fables Prime 0.50.3 — no Uncategorised creature feats or abilities

19 December 2026. Graham: "Why does the Marilith have Uncategorised abilities?"; "Class or General"; Racial feats "Racial, as the core book"; Hold Breath and Wingless Flight "Make them Creature Abilities".

## Why
The TRG Prime NPC sheet sorts feats into Racial, Archetype, Class and General, and abilities into Creature (or Racial), Class, Proficiency and Archetype. Anything else goes in a table headed "Uncategorised". The Marilith had two: Monstrous Grab (an ability with no category) and Combat Reflexes, Improved (a feat filed "Source-Incomplete", an import marker left behind after the feat was resolved). Across the module, 206 items on 140 creatures and the 13 templates were affected.

## Changed
| Items | Before | After |
|---|---|---|
| 162 abilities: Monstrous Grab (incl. Claw, Whip), Scent (all ranges), Acute Sense, Pack Attack, Trample, Constrict, Monstrous Knockdown | no category | Creature |
| 13 templates, and the Arcane Lich's Lich Template | Creature Template | Creature |
| Combat Reflexes, Improved (Marilith, Hantya, Balor) | Source-Incomplete | Class (as the core) |
| Skirmish, Favoured Terrain, Strike of Retribution | Creature | Class (as the core) |
| Hunt Prey, Hunter's Method, Trap Finder | Creature | Class (Ranger class abilities in the core) |
| Weapon Focus, Experienced Tracker, Instinctive Defence, Fleet-Footed, Mettle, Armour Proficiency Light & Medium, Specialist Crafter, Throw Anything | Creature | General (as the core) |
| Iron Hide, Iron Walker, Bestial Resilience, Unyielding Tenacity, Earthbound Might | Creature | Racial (as the core; Graham's choice) |
| Hold Breath (Lustrian Brave, Lustrian Khrissk), Wingless Flight (Glimmerwick) | feat, Creature | Creature ability (Graham's choice) |

- Hold Breath and Wingless Flight, now abilities, take the core's own automation for them: 10 × the normal breath, and Hover.
- The 40 feats now count in the sheet's Racial / Class / General feat counter on their creatures, as those creatures' other feats already do. It is a counter only.
- `scripts/template-framework.mjs` creates a template's abilities as Creature, as the dragon framework already does. Template removal finds them by their flags, not their category.

## Checks
- Every pack compared before and after: Creatures 203 rows changed (200 category only; 3 type and the empty `sourceArchetype`), Templates 13 (category only); Abilities, Feats, Races and Heritages unchanged.
- `tools/verify-categories-0.50.3.mjs`; `tools/categories-0.50.3.mjs --check` reports nothing left.

## Note
Creatures already in a world are copies and keep their old categories.
