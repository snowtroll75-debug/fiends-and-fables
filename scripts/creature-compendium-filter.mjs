/*
 * Fiends & Fables Prime — the Creatures compendium filter
 * Foundry VTT v14 / TRG Prime 3.320.0
 *
 * Filters the Creatures compendium by Creature Type, by level and by
 * Effective Level (EL), and sorts it by name, level or EL (0.50.0; Graham,
 * 1 December 2026: what a conjure spell may call is set by EL, so the GM
 * needs to find creatures by it). Each row shows its level and EL.
 *
 * The EL is the stored one the core's encounter tools read
 * (`system.gm.challenge`; `challengeZero` for a stored 0), and the creature's
 * level where none is stored. The packaged index (`data/creature-type-index
 * .json`, built by tools/build-creature-index.mjs) carries all three, so the
 * list never has to open 294 actors to fill itself.
 */

const MODULE_ID = "fiends-and-fables-prime";
const PACK_NAME = "creatures";
const PACK_ID = `${MODULE_ID}.${PACK_NAME}`;
const INDEX_PATH = `modules/${MODULE_ID}/data/creature-type-index.json`;
const FILTER_SELECTOR = ".ffp-creature-type-filter";

const metadataCache = new Map();
const pendingMetadata = new Map();
const liveOverrides = new Map();
const hydrationJobs = new Map();
const openCompendiums = new Map();
let staticIndexPromise;

function warn(...args) {
  console.warn("Fiends & Fables Prime |", ...args);
}

export function normaliseDocumentId(value) {
  const text = String(value ?? "").trim();
  if (!text) return "";

  const actorKey = text.match(/!actors!([A-Za-z0-9]{16})\b/);
  if (actorKey) return actorKey[1];

  const actorUuid = text.match(/(?:Actor|actors)\.([A-Za-z0-9]{16})\b/);
  if (actorUuid) return actorUuid[1];

  const exactId = text.match(/^[A-Za-z0-9]{16}$/);
  if (exactId) return text;

  const trailingId = text.match(/([A-Za-z0-9]{16})$/);
  return trailingId ? trailingId[1] : text;
}

const whole = (value) => {
  const n = Math.trunc(Number(value));
  return Number.isFinite(n) ? n : null;
};

/** A creature's level from its source data, or null when it has none. */
export function extractLevel(source) {
  const documentSource = source?._source ?? source;
  const raw = documentSource?.system?.identity?.level;
  if (raw === undefined || raw === null || raw === "") return null;
  const level = whole(raw);
  return level === null ? null : Math.max(0, level);
}

/**
 * A creature's Effective Level from its source data, as the core reads it
 * (rewards.mjs `effectiveLevelOf`): a stored EL above 0, else a stored 0,
 * else the creature's level. Null when it has neither.
 */
export function extractEffectiveLevel(source) {
  const documentSource = source?._source ?? source;
  const gm = documentSource?.system?.gm ?? {};
  const typed = whole(gm.challenge);
  if (typed !== null && typed > 0) return typed;
  if (gm.challengeZero === true) return 0;
  return extractLevel(documentSource);
}

export function extractCreatureType(source) {
  const documentSource = source?._source ?? source;
  const items = documentSource?.items?.contents ?? documentSource?.items ?? [];

  for (const item of items) {
    const itemSource = item?._source ?? item;
    if (itemSource?.type !== "creature-type") continue;
    const name = String(itemSource?.name ?? item?.name ?? "").trim();
    if (name) return name;
  }

  return "";
}

function asElement(html) {
  const HTMLElementClass = globalThis.HTMLElement;
  if (!HTMLElementClass || !html) return null;
  if (html instanceof HTMLElementClass) return html;
  if (html[0] instanceof HTMLElementClass) return html[0];
  if (html.element instanceof HTMLElementClass) return html.element;
  if (html.element?.[0] instanceof HTMLElementClass) return html.element[0];
  return null;
}

function getPackFromApp(app) {
  const direct = app?.collection;
  if (direct?.collection === PACK_ID) return direct;
  if (direct?.metadata?.package === MODULE_ID && direct?.metadata?.name === PACK_NAME) return direct;

  const optionCollection = app?.options?.collection;
  if (optionCollection === PACK_ID) return game.packs.get(PACK_ID);

  const appId = String(app?.id ?? "");
  if (appId.includes(PACK_ID)) return game.packs.get(PACK_ID);

  return null;
}

function isTargetCompendium(app) {
  const pack = getPackFromApp(app);
  return pack?.collection === PACK_ID
    || (pack?.metadata?.package === MODULE_ID && pack?.metadata?.name === PACK_NAME);
}

async function loadStaticIndex() {
  if (staticIndexPromise) return staticIndexPromise;

  staticIndexPromise = (async () => {
    try {
      const version = game.modules.get(MODULE_ID)?.version ?? "";
      const response = await fetch(`${INDEX_PATH}?v=${encodeURIComponent(version)}`, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const records = await response.json();
      const metadata = new Map();
      for (const record of records ?? []) {
        const id = normaliseDocumentId(record?.id ?? record?._id);
        if (!id) continue;
        const level = record?.level === undefined ? null : whole(record.level);
        metadata.set(id, {
          id,
          name: String(record?.name ?? ""),
          type: String(record?.type ?? "").trim(),
          level,
          // An index built before 0.50.0 has no EL: such a row is opened once to read it.
          el: record?.el === undefined ? null : whole(record.el),
          resolved: level !== null && record?.el !== undefined
        });
      }
      return metadata;
    } catch (error) {
      warn("Unable to load packaged Creature Type metadata.", error);
      return new Map();
    }
  })();

  return staticIndexPromise;
}

function documentMetadata(document) {
  if (!document) return null;
  const source = typeof document.toObject === "function"
    ? document.toObject(false)
    : (document?._source ?? document);
  const id = normaliseDocumentId(source?._id ?? document?.id ?? document?._id);
  if (!id) return null;

  return {
    id,
    name: String(source?.name ?? document?.name ?? ""),
    type: extractCreatureType(source),
    level: extractLevel(source),
    el: extractEffectiveLevel(source),
    resolved: true
  };
}

async function loadPackMetadata(pack, { force = false } = {}) {
  if (!pack) return new Map();
  const collection = pack.collection ?? PACK_ID;

  if (force) {
    metadataCache.delete(collection);
    pendingMetadata.delete(collection);
  }
  if (metadataCache.has(collection)) return metadataCache.get(collection);
  if (pendingMetadata.has(collection)) return pendingMetadata.get(collection);

  const job = (async () => {
    const metadata = new Map();

    try {
      // The base index is safe in Foundry v14. Nested Actor-system projections are
      // intentionally avoided because mixed data shapes can make getIndex throw.
      const index = await pack.getIndex();
      for (const entry of index ?? []) {
        const source = entry?._source ?? entry;
        const id = normaliseDocumentId(entry?._id ?? source?._id);
        if (!id) continue;
        // The base index has names only: level and EL come from the packaged
        // index below, or from opening the actor.
        metadata.set(id, {
          id,
          name: String(entry?.name ?? source?.name ?? ""),
          type: extractCreatureType(source),
          level: null,
          el: null,
          resolved: false
        });
      }
    } catch (error) {
      warn("Unable to read the Creatures compendium index.", error);
    }

    const packaged = await loadStaticIndex();
    for (const [id, data] of packaged) {
      const current = metadata.get(id);
      metadata.set(id, {
        id,
        name: current?.name || data.name,
        type: current?.type || data.type,
        level: data.level,
        el: data.el,
        resolved: Boolean(current?.type || data.type) && data.resolved
      });
    }

    for (const [id, data] of liveOverrides) metadata.set(id, data);

    metadataCache.set(collection, metadata);
    return metadata;
  })();

  pendingMetadata.set(collection, job);
  return job.finally(() => pendingMetadata.delete(collection));
}

function documentRows(root) {
  const selectors = [
    ".directory-list .directory-item.document",
    ".directory-list .directory-item[data-document-id]",
    ".directory-list .directory-item[data-entry-id]",
    ".directory-list li[data-document-id]",
    ".directory-list li[data-entry-id]"
  ];
  const rows = new Set();
  for (const selector of selectors) root.querySelectorAll(selector).forEach(row => rows.add(row));
  return [...rows].filter(row => !row.classList.contains("folder"));
}

function rowId(row) {
  const dataset = row?.dataset ?? {};
  const direct = dataset.documentId || dataset.entryId || dataset.id;
  if (direct) return normaliseDocumentId(direct);

  const uuid = dataset.uuid || row.querySelector("[data-uuid]")?.dataset?.uuid;
  return normaliseDocumentId(uuid);
}

const SORTS = [
  ["name", "Name"],
  ["level-asc", "Level, lowest first"],
  ["level-desc", "Level, highest first"],
  ["el-asc", "EL, lowest first"],
  ["el-desc", "EL, highest first"]
];
const BOUNDS = ["levelMin", "levelMax", "elMin", "elMax"];

function field(text, control, modifier = "") {
  const label = document.createElement("label");
  label.className = `ffp-creature-type-field${modifier ? ` ${modifier}` : ""}`;
  const labelText = document.createElement("span");
  labelText.textContent = text;
  label.append(labelText, control);
  return label;
}

function numberBox(key, title) {
  const input = document.createElement("input");
  input.type = "number";
  input.min = "0";
  input.step = "1";
  input.inputMode = "numeric";
  input.dataset.ffpBound = key;
  input.title = title;
  input.setAttribute("aria-label", title);
  return input;
}

function range(text, minKey, maxKey, word) {
  const box = document.createElement("span");
  box.className = "ffp-creature-range";
  const dash = document.createElement("span");
  dash.textContent = "to";
  dash.className = "ffp-creature-range-to";
  box.append(numberBox(minKey, `Lowest ${word} shown`), dash, numberBox(maxKey, `Highest ${word} shown`));
  return field(text, box, "ffp-creature-range-field");
}

function createFilter() {
  const section = document.createElement("section");
  section.className = "ffp-creature-type-filter";

  const select = document.createElement("select");
  select.dataset.ffpCreatureType = "";
  select.setAttribute("aria-label", "Filter creatures by Creature Type");

  const sort = document.createElement("select");
  sort.dataset.ffpSort = "";
  sort.setAttribute("aria-label", "Sort the creatures");
  for (const [value, text] of SORTS) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = text;
    sort.append(option);
  }

  const clear = document.createElement("button");
  clear.type = "button";
  clear.className = "ffp-creature-type-clear";
  clear.dataset.ffpClearType = "";
  clear.textContent = "Clear";
  clear.title = "Clear every filter and sort by name";

  const summary = document.createElement("span");
  summary.className = "ffp-creature-type-summary";
  summary.dataset.ffpTypeSummary = "";
  summary.textContent = "Loading creatures…";

  section.append(
    field("Type", select),
    range("Level", "levelMin", "levelMax", "level"),
    range("Effective Level (EL)", "elMin", "elMax", "Effective Level"),
    field("Sort by", sort),
    clear,
    summary
  );
  return section;
}

function insertFilter(root) {
  const existing = root.querySelector(FILTER_SELECTOR);
  if (existing) return existing;

  const filter = createFilter();
  const header = root.querySelector(".directory-header, .compendium-header, header");
  const list = root.querySelector(".directory-list");

  if (header?.parentElement) header.insertAdjacentElement("afterend", filter);
  else if (list?.parentElement) list.insertAdjacentElement("beforebegin", filter);
  else (root.querySelector(".window-content") ?? root).prepend(filter);
  return filter;
}

function populateTypes(filter, metadata) {
  const select = filter.querySelector("[data-ffp-creature-type]");
  if (!select) return;

  const selected = select.value;
  const types = [...new Set([...metadata.values()].map(data => data?.type).filter(Boolean))]
    .sort((left, right) => left.localeCompare(right));

  select.replaceChildren();
  const all = document.createElement("option");
  all.value = "";
  all.textContent = "All Types";
  select.append(all);

  for (const type of types) {
    const option = document.createElement("option");
    option.value = type;
    option.textContent = type;
    select.append(option);
  }

  select.value = types.includes(selected) ? selected : "";
}

/** A typed bound: a whole number of 0 or more, or null for "no bound". */
export function parseBound(value) {
  const text = String(value ?? "").trim();
  if (!text) return null;
  const n = Number(text);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : null;
}

/**
 * The criteria as one object. A bare string is the Creature Type alone, as
 * `filterRecords(records, type)` was called before 0.50.0.
 */
export function normaliseCriteria(criteria) {
  const given = (criteria && typeof criteria === "object") ? criteria : { type: criteria };
  const out = { type: String(given.type ?? "") };
  for (const key of BOUNDS) out[key] = parseBound(given[key]);
  return out;
}

const within = (value, min, max) => {
  if (min === null && max === null) return true;
  // A bound is set and this creature has no such number: it cannot be shown to meet it.
  if (value === null || value === undefined) return false;
  return (min === null || value >= min) && (max === null || value <= max);
};

/** Whether one creature's record meets the criteria. */
export function matchesCriteria(record, criteria) {
  const c = normaliseCriteria(criteria);
  if (c.type && record?.type !== c.type) return false;
  return within(record?.level ?? null, c.levelMin, c.levelMax) && within(record?.el ?? null, c.elMin, c.elMax);
}

export function filterRecords(records, criteria) {
  const c = normaliseCriteria(criteria);
  return records.filter(record => matchesCriteria(record, c));
}

/** Whether any criterion narrows the list. */
export function isFiltering(criteria) {
  const c = normaliseCriteria(criteria);
  return Boolean(c.type) || BOUNDS.some(key => c[key] !== null);
}

/**
 * Records in the chosen order: by name; or by level or EL, lowest or highest
 * first, with the other number and then the name settling ties. A creature
 * with no number goes last either way. The array given is not changed.
 */
export function sortRecords(records, sort = "name") {
  const [key, direction] = String(sort ?? "name").split("-");
  const byName = (a, b) => String(a?.name ?? "").localeCompare(String(b?.name ?? ""), undefined, { sensitivity: "base", numeric: true });
  const list = [...records];
  if (key !== "level" && key !== "el") return list.sort(byName);
  const other = key === "level" ? "el" : "level";
  const sign = direction === "desc" ? -1 : 1;
  const compare = (field, a, b) => {
    const x = a?.[field] ?? null;
    const y = b?.[field] ?? null;
    if (x === null && y === null) return 0;
    if (x === null) return 1;
    if (y === null) return -1;
    return sign * (x - y);
  };
  return list.sort((a, b) => compare(key, a, b) || compare(other, a, b) || byName(a, b));
}

/** What a row says beside the creature's name. */
export function badgeText(record) {
  const level = record?.level ?? null;
  const el = record?.el ?? null;
  if (level === null && el === null) return "";
  return `Lv ${level === null ? "?" : level} · EL ${el === null ? "?" : el}`;
}

/** The line under the controls. */
export function summaryText(visible, total, filtering) {
  return filtering ? `${visible} of ${total} creatures shown` : `${total} creatures available`;
}

function readCriteria(filter) {
  const criteria = { type: filter.querySelector("[data-ffp-creature-type]")?.value ?? "" };
  for (const key of BOUNDS) criteria[key] = filter.querySelector(`[data-ffp-bound="${key}"]`)?.value ?? "";
  return normaliseCriteria(criteria);
}

function updateFolders(root) {
  const folders = [...root.querySelectorAll(".directory-item.folder")].reverse();
  for (const folder of folders) {
    const children = [...folder.querySelectorAll(
      ".directory-item.document, .directory-item[data-document-id], .directory-item[data-entry-id]"
    )].filter(row => !row.classList.contains("folder"));
    if (!children.length) continue;
    folder.classList.toggle("ffp-type-hidden", children.every(row => row.classList.contains("ffp-type-hidden")));
  }
}

function setBadge(row, text) {
  let badge = row.querySelector(":scope > .ffp-creature-badge, .ffp-creature-badge");
  if (!text) {
    badge?.remove();
    return;
  }
  if (!badge) {
    badge = document.createElement("span");
    badge.className = "ffp-creature-badge";
    row.append(badge);
  }
  // Written only when it differs: the list is watched, and a write is a change.
  if (badge.textContent !== text) badge.textContent = text;
}

/** Put the rows of each list in the chosen order, moving a row only when it is out of place. */
export function orderRows(rows, metadata, sort) {
  const byParent = new Map();
  for (const row of rows) {
    const parent = row.parentElement;
    if (!parent) continue;
    if (!byParent.has(parent)) byParent.set(parent, []);
    byParent.get(parent).push(row);
  }
  for (const [parent, siblings] of byParent) {
    const records = siblings.map(row => {
      const data = metadata.get(rowId(row));
      return { row, name: data?.name || row.textContent?.trim() || "", level: data?.level ?? null, el: data?.el ?? null };
    });
    const wanted = sortRecords(records, sort).map(record => record.row);
    if (wanted.every((row, index) => row === siblings[index])) continue;
    for (const row of wanted) parent.append(row);
  }
}

function applyFilter(root, metadata) {
  const filter = root.querySelector(FILTER_SELECTOR);
  if (!filter) return;

  const criteria = readCriteria(filter);
  const sort = filter.querySelector("[data-ffp-sort]")?.value ?? "name";
  const rows = documentRows(root);
  let visible = 0;

  for (const row of rows) {
    const record = metadata.get(rowId(row)) ?? {};
    const matches = matchesCriteria(record, criteria);
    row.classList.toggle("ffp-type-hidden", !matches);
    setBadge(row, badgeText(record));
    if (matches) visible += 1;
  }

  orderRows(rows, metadata, sort);
  updateFolders(root);
  const summary = filter.querySelector("[data-ffp-type-summary]");
  if (summary) summary.textContent = summaryText(visible, rows.length, isFiltering(criteria));
}

async function hydrateUnknownRows(root, pack, metadata) {
  let changed = false;
  for (const row of documentRows(root)) {
    const id = rowId(row);
    if (!id || metadata.get(id)?.resolved || hydrationJobs.has(`${PACK_ID}:${id}`)) continue;

    const key = `${PACK_ID}:${id}`;
    const job = (async () => {
      try {
        const document = await pack.getDocument(id);
        const data = documentMetadata(document);
        if (data) {
          metadata.set(id, data);
          liveOverrides.set(id, data);
          changed = true;
        }
      } catch (error) {
        const current = metadata.get(id) ?? { id, name: "", type: "", level: null, el: null };
        metadata.set(id, { ...current, resolved: true });
        warn(`Unable to resolve Creature Type for Actor ${id}.`, error);
      } finally {
        hydrationJobs.delete(key);
      }
    })();

    hydrationJobs.set(key, job);
    await job;
  }
  return changed;
}

function bindFilter(root, filter, metadata, pack) {
  filter._ffpMetadata = metadata;
  filter._ffpPack = pack;
  if (filter.dataset.ffpBound === "true") return;
  filter.dataset.ffpBound = "true";

  const apply = () => {
    const currentMetadata = filter._ffpMetadata ?? metadata;
    const currentPack = filter._ffpPack ?? pack;
    applyFilter(root, currentMetadata);
    hydrateUnknownRows(root, currentPack, currentMetadata).then(changed => {
      if (!changed) return;
      populateTypes(filter, currentMetadata);
      applyFilter(root, currentMetadata);
    }).catch(error => warn("Unable to refresh Creature Type metadata.", error));
  };

  filter.querySelector("[data-ffp-creature-type]")?.addEventListener("change", apply);
  filter.querySelector("[data-ffp-sort]")?.addEventListener("change", apply);
  for (const input of filter.querySelectorAll("[data-ffp-bound]")) {
    input.addEventListener("input", apply);
    input.addEventListener("change", apply);
  }
  filter.querySelector("[data-ffp-clear-type]")?.addEventListener("click", event => {
    event.preventDefault();
    const select = filter.querySelector("[data-ffp-creature-type]");
    if (select) select.value = "";
    for (const input of filter.querySelectorAll("[data-ffp-bound]")) input.value = "";
    const sort = filter.querySelector("[data-ffp-sort]");
    if (sort) sort.value = "name";
    apply();
  });

  const list = root.querySelector(".directory-list");
  if (list && list.dataset.ffpTypeObserver !== "true") {
    list.dataset.ffpTypeObserver = "true";
    // The list is watched for Foundry re-drawing it. Our own badges and
    // re-ordering are changes too, so they are made with the watch paused:
    // otherwise each pass would call the next.
    const observer = new MutationObserver(() => {
      observer.disconnect();
      try { apply(); } finally {
        observer.takeRecords();
        observer.observe(list, { childList: true, subtree: true });
      }
    });
    observer.observe(list, { childList: true, subtree: true });
  }
}

async function enhanceCompendium(app, html, { force = false } = {}) {
  if (!game.modules.get(MODULE_ID)?.active || !isTargetCompendium(app)) return;

  const root = asElement(html) ?? asElement(app?.element);
  if (!root) return;

  const pack = getPackFromApp(app) ?? game.packs.get(PACK_ID);
  if (!pack) return;

  const filter = insertFilter(root);
  const metadata = await loadPackMetadata(pack, { force });
  openCompendiums.set(root, app);
  populateTypes(filter, metadata);
  bindFilter(root, filter, metadata, pack);
  applyFilter(root, metadata);
  await hydrateUnknownRows(root, pack, metadata);
  populateTypes(filter, metadata);
  applyFilter(root, metadata);
}

function isTargetPackDocument(document) {
  return String(document?.pack ?? document?.compendium?.collection ?? "") === PACK_ID;
}

function refreshOpenCompendiums() {
  for (const [root, app] of openCompendiums) {
    if (!root?.isConnected) {
      openCompendiums.delete(root);
      continue;
    }
    enhanceCompendium(app, root, { force: true }).catch(error => warn("Unable to refresh the creature filter.", error));
  }
}

function updateLiveMetadata(document) {
  if (!isTargetPackDocument(document)) return;
  const data = documentMetadata(document);
  if (data) liveOverrides.set(data.id, data);
  metadataCache.delete(PACK_ID);
  refreshOpenCompendiums();
}

function deleteLiveMetadata(document) {
  if (!isTargetPackDocument(document)) return;
  const id = normaliseDocumentId(document?.id ?? document?._id);
  if (id) liveOverrides.delete(id);
  metadataCache.delete(PACK_ID);
  refreshOpenCompendiums();
}

if (globalThis.Hooks) {
  Hooks.on("createActor", updateLiveMetadata);
  Hooks.on("updateActor", updateLiveMetadata);
  Hooks.on("deleteActor", deleteLiveMetadata);
  Hooks.on("renderCompendium", (app, html) => {
    enhanceCompendium(app, html).catch(error => warn("Unable to render the creature filter.", error));
  });
  // renderCompendiumCollection was removed here: no such application class exists in Foundry 13+.
}
