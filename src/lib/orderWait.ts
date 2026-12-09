/**
 * About how long a guest waits for their order. The same rule is in the agenda (crunch-munch-agenda src/lib/orders.ts),
 * where she sets the minutes one order takes and how many people are making them.
 */

/** Minutes one order usually takes: a coffee about 5, a drink or a snack less. */
export const defaultPace = (barName: string) => (/coffee|caf[eé]|latte|frapp|chocolate|crep|hot ?cake|waffle/i.test(barName) ? 5 : 3);
export const barPace = (bar: { pace?: number | null; name: string }) => (bar.pace && bar.pace > 0 ? bar.pace : defaultPace(bar.name));
export const barMakers = (bar: { makers?: number | null }) => (bar.makers && bar.makers > 0 ? Math.round(bar.makers) : 1);

/** With `ahead` orders before theirs: the people making orders work in parallel, and their own order takes one more turn. */
export function waitMinutes(ahead: number, pace: number, makers = 1): number {
  const m = Math.max(1, Math.round(makers));
  return (Math.floor(Math.max(0, ahead) / m) + 1) * Math.max(1, pace);
}

/** "8 min", "1 h", "1 h 25 min" */
export function formatWait(min: number): string {
  const m = Math.max(1, Math.round(min));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} h ${r} min` : `${h} h`;
}

/** "8:45 p. m." — the time it should be ready, rounded up to 5 minutes so it does not look more exact than it is. */
export function readyAt(min: number, now: number = Date.now()): string {
  const t = new Date(now + min * 60000);
  const r = Math.ceil(t.getMinutes() / 5) * 5;
  t.setMinutes(r, 0, 0);
  return t.toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit' });
}
