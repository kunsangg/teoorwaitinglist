/**
 * Programme credentials shown in the "Backed by" strip under the hero.
 *
 * Only entries with `active: true` are rendered, and the whole strip hides
 * itself when none are active. Set an entry to active ONLY once Teoor has
 * actually been accepted, and use the official badge file the programme
 * provides in its member portal (drop it in /public/badges and set `badge`).
 */
export interface Credential {
  id: string;
  name: string;
  detail: string;
  href?: string;
  badge?: string; // path under /public, e.g. '/badges/microsoft-for-startups.svg'
  active: boolean;
}

export const CREDENTIALS: Credential[] = [
  {
    id: 'microsoft-for-startups',
    name: 'Microsoft for Startups',
    detail: 'Founders Hub member',
    href: 'https://www.microsoft.com/en-us/startups',
    // Switch on after the Founders Hub membership is claimed and approved.
    active: false,
  },
];
