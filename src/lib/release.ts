import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { SITE } from '../consts';

export interface ReleaseAsset {
  name: string;
  size: number;
  url: string;
  downloads: number;
}

export interface Release {
  tag: string;
  publishedAt: string;
  url: string;
  assets: ReleaseAsset[];
  /** false when the build could not reach the GitHub API and used the fallback. */
  live: boolean;
}

/**
 * Last known good release. Only the tag is load-bearing: asset URLs are derived
 * from it, so this stays correct as long as the naming scheme in release.yml
 * does (`koma-v<version>-<abi>.apk`). Bump it if a build ever runs offline.
 */
const FALLBACK_TAG = 'v1.0.9';
const FALLBACK_DATE = '2026-12-09';

function assetsForTag(tag: string): ReleaseAsset[] {
  const base = `${SITE.releasesUrl}/download/${tag}`;
  return ['arm64-v8a', 'armeabi-v7a', 'x86_64', 'universal'].map((abi) => ({
    name: `koma-${tag}-${abi}.apk`,
    size: 0,
    url: `${base}/koma-${tag}-${abi}.apk`,
    downloads: 0,
  }));
}

function fallback(): Release {
  return {
    tag: FALLBACK_TAG,
    publishedAt: FALLBACK_DATE,
    url: `${SITE.releasesUrl}/tag/${FALLBACK_TAG}`,
    assets: assetsForTag(FALLBACK_TAG),
    live: false,
  };
}

const RELEASE_FILE = path.join(process.cwd(), 'public', 'release.json');

/** CI writes this before the build; local builds fall through to the API. */
async function readLocalRelease(): Promise<Release | null> {
  try {
    const raw = await readFile(RELEASE_FILE, 'utf8');
    const data = JSON.parse(raw) as Partial<Release>;
    if (!data.tag || !Array.isArray(data.assets)) return null;
    return {
      tag: data.tag,
      publishedAt: data.publishedAt ?? '',
      url: data.url ?? `${SITE.releasesUrl}/tag/${data.tag}`,
      live: data.live !== false,
      assets: data.assets
        .filter((asset) => typeof asset?.name === 'string' && typeof asset?.url === 'string')
        .map((asset) => ({
          name: asset.name,
          size: Number(asset.size) || 0,
          url: asset.url,
          downloads: Number(asset.downloads) || 0,
        })),
    };
  } catch {
    return null;
  }
}

/**
 * Resolved once at build time. CI writes public/release.json from the app repo;
 * local builds fall back to the GitHub API and then to the offline tag. The page
 * refreshes from /release.json in src/scripts/site.ts. Never throws: a
 * rate-limited or offline build must still produce a deployable site.
 */
let cachedRelease: Promise<Release> | null = null;

export function getLatestRelease(): Promise<Release> {
  if (!cachedRelease) cachedRelease = resolveLatestRelease();
  return cachedRelease;
}

async function resolveLatestRelease(): Promise<Release> {
  const local = await readLocalRelease();
  if (local) {
    console.log(`[release] using public/release.json (${local.tag})`);
    return local;
  }

  try {
    const res = await fetch(`https://api.github.com/repos/${SITE.repo}/releases/latest`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': `${SITE.name}-site-build`,
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      console.warn(`[release] GitHub API returned ${res.status}; using fallback ${FALLBACK_TAG}`);
      return fallback();
    }

    const data = (await res.json()) as {
      tag_name: string;
      published_at: string;
      html_url: string;
      assets: { name: string; size: number; browser_download_url: string; download_count: number }[];
    };

    return {
      tag: data.tag_name,
      publishedAt: data.published_at,
      url: data.html_url,
      assets: data.assets.map((a) => ({
        name: a.name,
        size: a.size,
        url: a.browser_download_url,
        downloads: a.download_count,
      })),
      live: true,
    };
  } catch (error) {
    console.warn(`[release] fetch failed (${(error as Error).message}); using fallback ${FALLBACK_TAG}`);
    return fallback();
  }
}

export function abiFromName(name: string): string {
  const match = name.match(/-(arm64-v8a|armeabi-v7a|x86_64|universal)\.apk$/);
  return match ? match[1] : 'unknown';
}

export function findApk(assets: ReleaseAsset[], abi: string): ReleaseAsset | undefined {
  return assets.find((a) => a.name.endsWith(`-${abi}.apk`));
}

export function formatSize(bytes: number): string {
  if (!bytes) return '';
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
