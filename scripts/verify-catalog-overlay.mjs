#!/usr/bin/env node
/**
 * The code is the base and the owner's changes are an overlay on top (src/lib/catalogOverlay.ts). Checks:
 *   npm run verify:catalog-overlay
 */
import { readFileSync } from 'node:fs';
import { applyOverlay, overlayOf, sameJson, barUnits } from '../src/lib/catalogOverlay.ts';
import { CATALOG_BASE } from '../src/data/catalog.base.ts';
import { validateCatalog } from '../src/lib/catalogValidate.ts';

const MIGRATION = JSON.parse(readFileSync(new URL('../src/data/catalog.migration-base.json', import.meta.url), 'utf8'));
let passed = 0;
const failed = [];
const check = (name, ok, detail) => (ok ? passed++ : failed.push(name), console.log(`${ok ? '  ok ' : 'FAIL '} ${name}`), !ok && detail !== undefined && console.log('       ', JSON.stringify(detail).slice(0, 400)));
const clone = (v) => JSON.parse(JSON.stringify(v));

const base = clone(CATALOG_BASE);
check('nothing changed: empty overlay, same catalog', (() => { const o = overlayOf(base, base); return Object.keys(o.units).length === 0 && !o.added.length && !o.removed.length && sameJson(applyOverlay(base, o), base); })());

// What she did in the agenda
const hers = clone(base);
const chil = hers.services.find((s) => s.id === 'chilaquiles-bar');
chil.category = 'brunch';
hers.pricing.services['coffee-bar'].tiers[0].pricePerPerson = 80;
hers.services.push({ id: 'hot-dogs-bar', name: 'Hot Dogs Bar', shortName: 'Hot Dogs Bar', description: 'Hot dogs.', category: 'salado', emoji: '🌭', minPersonas: 30, selectionGroups: [] });
hers.quoteCopy['hot-dogs-bar'] = ['-Hot dogs'];
const ice = hers.services.find((s) => s.id === 'ice-bar');
hers.services = hers.services.filter((s) => s.id !== 'ice-bar');
delete hers.pricing.services['ice-bar'];
delete hers.quoteCopy['ice-bar'];
hers.toppingImages = { 'pumpkin spice': 'https://example.com/p.webp' };
const ov = overlayOf(hers, base);
check('her changes are only the pieces she touched', sameJson(Object.keys(ov.units).filter((k) => !k.startsWith('bar.hot-dogs-bar.') && k !== 'quote.hot-dogs-bar').sort(), ['bar.chilaquiles-bar.category', 'img.pumpkin spice', 'price.coffee-bar'].sort()), ov.units);
check('a bar she added and one she removed are listed', sameJson(ov.added, ['hot-dogs-bar']) && sameJson(ov.removed, ['ice-bar']), [ov.added, ov.removed]);
check('the code plus her changes is exactly what she sees', sameJson(applyOverlay(base, ov), hers));

// Then Luis changes the code
const code = clone(base);
code.services.find((s) => s.id === 'chilaquiles-bar').description = 'Chilaquiles nuevos (cambio en el código).';
code.services.find((s) => s.id === 'chilaquiles-bar').category = 'salado'; // same piece she changed: hers wins
code.pricing.services['coffee-bar'].tiers[0].pricePerPerson = 90; // same piece: hers wins
code.pricing.services['snack-bar'].tiers[0].pricePerPerson = 61; // a piece she did not touch: the code wins
code.services.push({ ...clone(code.services[0]), id: 'tacos-bar', name: 'Tacos Bar' });
code.pricing.services['tacos-bar'] = clone(code.pricing.services[code.services[0].id]);
const site = applyOverlay(code, ov);
const sChil = site.services.find((s) => s.id === 'chilaquiles-bar');
check("a change in the code shows where she did not touch it", sChil.description === 'Chilaquiles nuevos (cambio en el código).' && site.pricing.services['snack-bar'].tiers[0].pricePerPerson === 61);
check('where she did touch it, hers wins', sChil.category === 'brunch' && site.pricing.services['coffee-bar'].tiers[0].pricePerPerson === 80);
check('a bar added in the code appears, hers stays, the removed one stays out', site.services.some((s) => s.id === 'tacos-bar') && site.services.some((s) => s.id === 'hot-dogs-bar') && !site.services.some((s) => s.id === 'ice-bar') && !site.pricing.services['ice-bar']);
check('her bar keeps its quote text and has no price', sameJson(site.quoteCopy['hot-dogs-bar'], ['-Hot dogs']) && !site.pricing.services['hot-dogs-bar']);
check('the result is a valid catalog', validateCatalog(site).length === 0, validateCatalog(site));
check('the pieces of one bar are found (to offer going back to the code)', sameJson(barUnits(ov, 'coffee-bar'), ['price.coffee-bar']) && barUnits(ov, 'chilaquiles-bar').includes('bar.chilaquiles-bar.category'));
check('going back to the code for a piece', (() => { const o = clone(ov); delete o.units['price.coffee-bar']; return applyOverlay(code, o).pricing.services['coffee-bar'].tiers[0].pricePerPerson === 90; })());

// An older save (a whole catalog, no overlay) compared to the code as it was when this started
// (her same edits made on the snapshot must give the same changes, even after the code moved on from it)
const legacy = overlayOf(applyOverlay(MIGRATION, ov), MIGRATION);
check('an older whole save becomes the same changes', sameJson(legacy, ov));
check('a photo she removed is removed', (() => { const b2 = clone(base); b2.services[0].image = '/x.jpg'; const h2 = clone(b2); delete h2.services[0].image; const o = overlayOf(h2, b2); return o.units[`bar.${b2.services[0].id}.image`] === null && applyOverlay(b2, o).services[0].image === undefined; })());
check('the overlay never carries an overlay', applyOverlay(base, { ...ov }).overlay === undefined);

console.log(`\n${passed} passed, ${failed.length} failed.`);
process.exit(failed.length ? 1 : 0);
