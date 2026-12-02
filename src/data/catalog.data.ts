// The catalog the site is built from. In the project it is the catalog in the code (catalog.base.ts); in an automatic build
// scripts/pull-catalog.mjs rewrites this file with the code plus the owner's published changes. Edit catalog.base.ts, not this.
export { CATALOG_BASE as CATALOG } from './catalog.base.ts';
