# Fiends and Fables

Foundry VTT module for TRG Prime: the Fiends & Fables 3.0 creature compendium (294 creatures, 13 templates, races, heritages, abilities and the Chapter 3 feats).

## Changelog

### 0.47.0 — 28 November 2026

Effective Levels from the creature balance audit, by Graham's decisions of 28 November. The stored EL (`system.gm.challenge`), which the core encounter tools read, is set on every creature: 226 take their Codex-derived EL (137 rise, 4 fall, 85 already matched the book), and 68 whose Codex result still depends on unpriced components take the EL printed in Fiends & Fables 3.0. Before this, the field disagreed with the book on 135 creatures. Audited Development Points and the audit record are stored on each actor. Creature Class feats are free in the ledger. No statistic, ability, item or ID changed. Details are in `reports/Fiends-and-Fables-Prime-0.47.0-Report.md`.

### 0.46.2 — 18 November 2026

Every Eternal carries its type's Returned Essence card. Graham's request; details are in `reports/Fiends-and-Fables-Prime-0.46.2-Report.md`.

### 0.46.1 — 18 November 2026

Graham's rulings, verified with TRG Prime 3.699.0: Eternals have no Death State, Oozes are immune to disease and precision, and the Cold Dragon Talon and Sovereign breathe the Dragon Level Table's 30- and 40-foot cones. Details are in `reports/Fiends-and-Fables-Prime-0.46.1-Report.md`.

### 0.46.0 — 18 November 2026

Joint TRG Prime Codex / Fiends & Fables audit, verified with TRG Prime 3.698.4. Undead immunities, Archangel DR, Raven Swarm and Synarmi bonuses, Behir, Cave Bear and Mite Swarm traits, crossbow ammunition and 11 races/heritages repaired. Dragon advancement no longer duplicates abilities, and generated Bites deal their energy damage. Dragon breath keeps its own Focus data alongside Inner Tempest. The Ghost, Lich, Skeleton and Zombie templates apply and remove cleanly. Stale pack rows removed. Full details are in `reports/Fiends-and-Fables-Prime-0.46.0-Report.md`, and the single defect register is in `reports/joint-audit/`.

## Development

- `tools/codex-el-0.47.0.mjs` applies the 0.47.0 Effective Levels from `tools/data/codex-el-0.47.0.json` (idempotent; `--check`), and `tools/verify-codex-el-0.47.0.mjs` verifies them and, given a 0.46.2 `packs/creatures` folder, proves nothing else changed.
- `tools/joint-audit-0.46.0.mjs` applies the 0.46.0 data repairs; it is idempotent, and `--check` reports what it would change. `tools/verify-joint-audit-0.46.0.mjs` verifies them. Both need `classic-level`: set `CLASSIC_LEVEL_ROOT` to a folder whose `node_modules` has it, such as a TRG Prime checkout.
- `tools/returned-essence-0.46.2.mjs`: the 0.46.2 Returned Essence data.
- `tools/rulings-0.46.1.mjs` and `tools/verify-rulings-0.46.1.mjs`: the 0.46.1 rulings data and its checks.
- `tests/live/creature-battery.mjs` is the shared behaviour battery, run from the GM console in a disposable world.
