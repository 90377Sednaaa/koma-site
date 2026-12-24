import type { APIRoute } from 'astro';
import { sitePath } from '../consts';
import { DOC_PAGES } from '../data/docs';
import { stripMarkdown } from '../lib/format';

export const GET: APIRoute = () => {
  const entries: {
    title: string;
    group: string;
    url: string;
    text: string;
    headings: { text: string; id: string }[];
  }[] = DOC_PAGES.map((page) => {
    const textParts: string[] = [];
    const headings: { text: string; id: string }[] = [];

    for (const block of page.blocks) {
      if (block.type === 'h2' || block.type === 'h3') {
        headings.push({ text: block.text, id: block.id });
      } else if (block.type === 'p') {
        textParts.push(block.text);
      } else if ('items' in block && block.items) {
        for (const item of block.items) {
          if (typeof item === 'string') textParts.push(item);
          else if ('label' in item && 'text' in item) textParts.push(`${item.label} ${item.text}`);
        }
      } else if (block.type === 'callout' && block.text) {
        textParts.push(block.text);
      } else if (block.type === 'table') {
        for (const row of block.rows) textParts.push(row.join(' '));
      }
    }

    return {
      title: page.title,
      group: page.group === 'FAQ' ? 'FAQ' : page.group,
      url: sitePath(`/docs/${page.slug}/`),
      text: stripMarkdown(textParts.join(' ')).slice(0, 7000),
      headings,
    };
  });

  entries.push(
    {
      title: 'Download',
      group: 'Releases',
      url: sitePath('/download/'),
      text: 'Download Koma stable APK arm64-v8a armeabi-v7a x86_64 universal Android requirements SHA-256 SHA256SUMS checksum verification in-app updates.',
      headings: [
        { text: 'Stable release', id: 'stable-release' },
        { text: 'Choosing an APK variant', id: 'choosing-an-apk' },
        { text: 'Verify the SHA-256 checksum', id: 'verify-checksum' },
        { text: 'In-app updates', id: 'in-app-updates' },
      ],
    },
    {
      title: 'Changelogs',
      group: 'Releases',
      url: sitePath('/changelogs/'),
      text: 'Koma release notes changelogs version history latest stable Added Improved Fixed.',
      headings: [],
    },
    {
      title: 'Privacy policy',
      group: 'Legal',
      url: sitePath('/privacy/'),
      text: 'What Koma stores locally on your device, trackers AniList MyAnimeList Kitsu MangaUpdates network connections, no accounts, no ads, no telemetry.',
      headings: [],
    },
  );

  return new Response(JSON.stringify(entries), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
