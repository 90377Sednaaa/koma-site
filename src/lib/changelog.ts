import { readFile } from 'node:fs/promises';
import path from 'node:path';

export interface ChangelogSection {
  name: string;
  items: string[];
}

export interface ChangelogEntry {
  version: string;
  tag: string;
  date: string | null;
  anchor: string;
  sections: ChangelogSection[];
}

let cached: ChangelogEntry[] | null = null;

export async function getChangelogs(): Promise<ChangelogEntry[]> {
  if (cached) return cached;
  const file = path.join(process.cwd(), 'src', 'data', 'CHANGELOG.md');
  const raw = await readFile(file, 'utf8');
  const lines = raw.split(/\r?\n/);

  const entries: ChangelogEntry[] = [];
  let current: ChangelogEntry | null = null;
  let section: ChangelogSection | null = null;

  for (const line of lines) {
    const versionMatch = /^##\s+\[([^\]]+)\](?:\s*-\s*(\d{4}-\d{2}-\d{2}))?/.exec(line);
    if (versionMatch) {
      const version = versionMatch[1].trim();
      if (version === 'Unreleased') {
        current = null;
        section = null;
        continue;
      }
      current = {
        version,
        tag: version.startsWith('v') ? version : `v${version}`,
        date: versionMatch[2] ?? null,
        anchor: `v${version.replace(/^v/, '').replace(/\./g, '-')}`,
        sections: [],
      };
      entries.push(current);
      section = null;
      continue;
    }

    const headingMatch = /^###\s+(.+)$/.exec(line);
    if (headingMatch && current) {
      section = { name: headingMatch[1].trim(), items: [] };
      current.sections.push(section);
      continue;
    }

    const itemMatch = /^-\s+(.+)$/.exec(line);
    if (itemMatch && current) {
      if (!section) {
        section = { name: 'Changes', items: [] };
        current.sections.push(section);
      }
      section.items.push(itemMatch[1].trim());
    }
  }

  cached = entries.filter((e) => e.sections.some((s) => s.items.length > 0));
  return cached;
}

export function formatChangelogDate(iso: string | null): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
