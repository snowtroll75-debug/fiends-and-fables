/** The picture each document that named a missing file shows from 0.50.9, by type and name. */
const PORTRAIT = (name) => `modules/fiends-and-fables-prime/assets/creatures/${name}.png`;
const WEAPON = (file) => `systems/trg-prime/assets/weapons/${file}.png`;
const SPELL = (file) => `systems/trg-prime/assets/spells/${file}.svg`;
const PLATE = "systems/trg-prime/assets/armour/plate.png";
const each = (img, ...names) => Object.fromEntries(names.map((n) => [n, img]));

/** Files that neither Foundry nor TRG Prime has. */
export const MISSING = Object.freeze(["icons/svg/golem.svg", "icons/svg/claw.svg", "systems/trg-prime/assets/spells/lightning.svg", "systems/trg-prime/assets/spells/acid.svg", "systems/trg-prime/assets/armour/breastplate.png"]);

export const PICTURES = Object.freeze({
  race: each(PORTRAIT("Stone Golem"), "Golem"),
  heritage: Object.fromEntries(["Clay Golem", "Flesh Golem", "Iron Golem", "Stone Golem"].map((n) => [n, PORTRAIT(n)])),
  weapon: {
    ...each(WEAPON("bite"), "Bite", "Soul Bite"),
    ...each(WEAPON("claw"), "Claw", "Claws", "Claw (Hybrid Only)", "Soul Claws"),
    ...each(WEAPON("slam"), "Slam", "Fiery Slam"),
    ...each(WEAPON("tail-slap"), "Tail"),
    ...each(WEAPON("gore"), "Gore", "Tusk"),
    ...each(WEAPON("wings-hoof-tentacle"), "Wing", "Wings", "Wing (large)", "Wing (huge)", "Hoof", "Tentacle", "Shadowy Tendril", "Vine"),
    // Thrown or blown at a distance, as this module's Wind Blast already is.
    ...each(WEAPON("sling"), "Rock", "Air Blast"),
    // No weapon at all: the school the damage belongs to.
    ...each(SPELL("invocation"), "Fiery Blast", "Fire Ray", "Shocking Touch"),
    ...each(SPELL("soul"), "Soul Blast", "Soul Touch", "Banshee Touch"),
    ...each(WEAPON("greatsword"), "Archangel Blade", "Seraphim Greatsword"),
    ...each(WEAPON("heavy-mace"), "Guardian Mace"),
    Javelin: WEAPON("javelin"), Greataxe: WEAPON("greataxe"), Greatclub: WEAPON("greatclub"), Trident: WEAPON("trident"), Staff: WEAPON("staff"), Spear: WEAPON("spear"),
    Broadsword: WEAPON("broadsword"), Shortsword: WEAPON("short-sword"), Shortbow: WEAPON("short-bow"), "Composite Longbow": WEAPON("composite-longbow"), "Heavy Crossbow": WEAPON("heavy-crossbow")
  },
  spell: each(SPELL("invocation"), "Orb of Acid", "Ball Lightning"),
  armour: each(PLATE, "Breastplate", "Morndulir Soldier Chest Armour", "Morndulir Worker Chest Armour")
});
