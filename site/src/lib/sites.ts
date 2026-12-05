import manifest from '../data/sites.json';
import log from '../data/log.json';

export type Status = 'active' | 'maintained' | 'resting' | 'archived';

export interface Site {
  slug: string;
  title: string;
  family: string;
  status: Status;
  url: string;
  blurb: string;
  repo?: string;
  public?: boolean;
  started?: string;
  note?: string;
  showTitles?: boolean;
}

export interface Family {
  id: string;
  title: string;
  blurb: string;
}

export interface RepoLog {
  commits: Record<string, number>;
  agents: Record<string, Record<string, number>>;
  merged: Record<string, number>;
  recent: { title: string; merged: string }[];
}

export const families = manifest.families as Family[];
export const sites = manifest.sites as Site[];
export const hub = manifest.hub;
export const activity = log as { generated: string; since: string; sites: Record<string, RepoLog> };

export const statusLabel: Record<Status, string> = {
  active: 'Active',
  maintained: 'Maintained',
  resting: 'Resting',
  archived: 'Archived',
};

export function sitesIn(familyId: string): Site[] {
  const order: Status[] = ['active', 'maintained', 'resting', 'archived'];
  return sites
    .filter((s) => s.family === familyId)
    .sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));
}

/** Most recent month in which a site had commits, or undefined. */
export function lastActive(slug: string): string | undefined {
  const months = Object.keys(activity.sites[slug]?.commits ?? {}).sort();
  return months.at(-1);
}

export function monthLabel(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleString('en-AU', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

/** The public shape served at /sites.json for the shared header. */
export function publicManifest() {
  return {
    home: 'https://www.sandford.systems/',
    families: families.map(({ id, title }) => ({ id, title })),
    sites: sites
      .filter((s) => s.status !== 'archived')
      .map(({ slug, title, family, url, status }) => ({ slug, title, family, url, status })),
  };
}
