import type { Service } from '@/types';
import type { PricingConfig } from '@/lib/estimate';
import type { FaqItem } from '@/data/faq';

/**
 * Everything about the offer that the owner may change without touching code: the bars with their descriptions
 * and topping lists, the prices, the FAQ and the text each bar gets in the quote. It is one document; the site is
 * built from it (see catalog.data.ts, which is generated from it) so every page, the quote and the API agree.
 * Rules that depend on specific bars (glassware choice, cantaritos take-home…) are still in code (services.ts).
 */
export interface CatalogDoc {
  schemaVersion: 1;
  services: Service[];
  pricing: PricingConfig;
  faq: FaqItem[];
  /** What goes under each bar in the quote the website writes into WhatsApp, keyed by bar id. */
  quoteCopy: Record<string, string[]>;
  estimateNotes: { includes: string; travel: string; payment: string };
  /**
   * Photos she uploaded for toppings and drinks, by name (the name written without capitals or accents, as toppingImage.ts
   * looks it up) → address of the picture. They win over the photos that come with the site.
   */
  toppingImages?: Record<string, string>;
  /**
   * Only in what the agenda saves: her changes on top of the catalog in the code (see src/lib/catalogOverlay.ts). The site is
   * built from the code with these changes applied, so a change in the code still shows where she did not touch it.
   */
  overlay?: CatalogOverlay;
}

export interface CatalogOverlay {
  v: 1;
  /** Each piece she changed (bar.<id>.<field>, price.<id>, quote.<id>, img.<key>, rules.<key>, faq, notes); null = she removed it. */
  units: Record<string, unknown>;
  /** Bars she created, in her order. */
  added: string[];
  /** Bars of the code she took off the page. */
  removed: string[];
}
