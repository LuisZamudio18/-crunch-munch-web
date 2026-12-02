import type { CatalogDoc, CatalogOverlay } from '../data/catalogTypes';

/**
 * The catalog in the code is the BASE (src/data/catalog.base.ts, edited by Luis). What the owner changes in her agenda is kept
 * as an OVERLAY on top of it: only the pieces she changed. The site is the base with her overlay applied, so:
 *  - something Luis changes in the code shows up on the site (and in her editor) unless she had changed that same piece;
 *  - something she changes wins over the code for that piece only.
 *
 * A "piece" (unit) is small enough that the two rarely touch the same one:
 *   bar.<id>.<field>   one field of a bar (name, description, category, minPersonas, image, selectionGroups…)
 *   price.<id>         the prices of a bar          quote.<id>   the quote text of a bar
 *   img.<key>          one topping photo            rules.<key>  one pricing rule (discounts, travel…)
 *   faq                the questions                notes        the estimate notes
 * Bars she added live entirely in the overlay (`added`, in her order); bars of the code she took out are in `removed`.
 * `null` in a unit means "she removed it" (a photo, a price).
 *
 * Copy of crunch-munch-agenda/src/lib/siteCatalog/overlay.ts. Keep both in step.
 */

type Json = unknown;
type Units = Record<string, Json>;

const clone = <T>(v: T): T => (v === undefined ? v : (JSON.parse(JSON.stringify(v)) as T));

/** Same JSON, ignoring the order of object keys. */
export function sameJson(a: Json, b: Json): boolean {
  if (a === b) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) return a.length === (b as Json[]).length && a.every((x, i) => sameJson(x, (b as Json[])[i]));
  const ka = Object.keys(a as object).filter((k) => (a as Record<string, Json>)[k] !== undefined);
  const kb = Object.keys(b as object).filter((k) => (b as Record<string, Json>)[k] !== undefined);
  return ka.length === kb.length && ka.every((k) => sameJson((a as Record<string, Json>)[k], (b as Record<string, Json>)[k]));
}

/** Every unit of a catalog, by its key. Bars are keyed by id; absent things are simply not in the map. */
function unitsOf(doc: CatalogDoc): Units {
  const u: Units = {};
  for (const s of doc.services) for (const [k, v] of Object.entries(s)) if (k !== 'id' && v !== undefined) u[`bar.${s.id}.${k}`] = v;
  for (const [id, p] of Object.entries(doc.pricing.services ?? {})) if (p !== undefined) u[`price.${id}`] = p;
  for (const [k, v] of Object.entries(doc.pricing)) if (k !== 'services' && v !== undefined) u[`rules.${k}`] = v;
  for (const [id, lines] of Object.entries(doc.quoteCopy ?? {})) u[`quote.${id}`] = lines;
  for (const [key, url] of Object.entries(doc.toppingImages ?? {})) u[`img.${key}`] = url;
  u.faq = doc.faq;
  u.notes = doc.estimateNotes;
  return u;
}

/** What `doc` changes on top of `base`. */
export function overlayOf(doc: CatalogDoc, base: CatalogDoc): CatalogOverlay {
  const baseIds = new Set(base.services.map((s) => s.id));
  const docIds = new Set(doc.services.map((s) => s.id));
  const added = doc.services.filter((s) => !baseIds.has(s.id)).map((s) => s.id);
  const removed = base.services.filter((s) => !docIds.has(s.id)).map((s) => s.id);
  const mine = unitsOf(doc);
  const theirs = unitsOf(base);
  const units: Units = {};
  for (const key of Array.from(new Set(Object.keys(mine).concat(Object.keys(theirs))))) {
    // A removed bar takes all its pieces with it
    const bar = /^(?:bar|price|quote)\.([^.]+)/.exec(key)?.[1];
    if (bar && removed.includes(bar)) continue;
    const a = mine[key];
    if (a === undefined ? theirs[key] !== undefined : !sameJson(a, theirs[key])) units[key] = a === undefined ? null : clone(a);
  }
  return { v: 1, units, added, removed };
}

/** The base with an overlay applied: the catalog the site and her editor show. */
export function applyOverlay(base: CatalogDoc, overlay: CatalogOverlay | undefined): CatalogDoc {
  const doc = clone(base);
  delete (doc as Partial<CatalogDoc>).overlay;
  if (!overlay) return doc;
  const units = overlay.units ?? {};
  const removed = new Set(overlay.removed ?? []);
  const services = doc.services.filter((s) => !removed.has(s.id));
  for (const id of Array.from(removed)) {
    delete doc.pricing.services[id];
    delete doc.quoteCopy[id];
  }
  // Bars she added: built only from her pieces, in her order, after the bars of the code
  for (const id of overlay.added ?? []) if (!services.some((s) => s.id === id)) services.push({ id } as CatalogDoc['services'][number]);
  const byId = new Map(services.map((s) => [s.id, s as unknown as Record<string, Json>]));
  for (const [key, value] of Object.entries(units)) {
    const dot = key.indexOf('.');
    const kind = dot < 0 ? key : key.slice(0, dot);
    const rest = dot < 0 ? '' : key.slice(dot + 1);
    if (kind === 'bar') {
      const cut = rest.lastIndexOf('.');
      const s = byId.get(rest.slice(0, cut));
      if (!s) continue; // a bar the code no longer has and she did not add
      const field = rest.slice(cut + 1);
      if (value === null) delete s[field];
      else s[field] = clone(value);
    } else if (kind === 'price') {
      if (!byId.has(rest)) continue;
      if (value === null) delete doc.pricing.services[rest];
      else doc.pricing.services[rest] = clone(value) as CatalogDoc['pricing']['services'][string];
    } else if (kind === 'quote') {
      if (!byId.has(rest)) continue;
      if (value === null) delete doc.quoteCopy[rest];
      else doc.quoteCopy[rest] = clone(value) as string[];
    } else if (kind === 'img') {
      const imgs = { ...(doc.toppingImages ?? {}) };
      if (value === null) delete imgs[rest];
      else imgs[rest] = String(value);
      doc.toppingImages = imgs;
    } else if (kind === 'rules') {
      const pricing = doc.pricing as unknown as Record<string, Json>;
      if (value === null) delete pricing[rest];
      else pricing[rest] = clone(value);
    } else if (kind === 'faq' && value !== null) doc.faq = clone(value) as CatalogDoc['faq'];
    else if (kind === 'notes' && value !== null) doc.estimateNotes = clone(value) as CatalogDoc['estimateNotes'];
  }
  doc.services = services;
  if (doc.toppingImages && !Object.keys(doc.toppingImages).length) delete doc.toppingImages;
  return doc;
}

/** The keys of her overlay that touch one bar (to show "you changed this" and offer going back to the code). */
export function barUnits(overlay: CatalogOverlay | undefined, id: string): string[] {
  return Object.keys(overlay?.units ?? {}).filter((k) => k.startsWith(`bar.${id}.`) || k === `price.${id}` || k === `quote.${id}`);
}
