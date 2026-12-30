import { useState, useEffect } from 'react';

export const GITHUB_REPO = 'Ahmed-Farook/texo';
/** The newest release when the site was built (vite.config.ts) */
export const CURRENT_RELEASE_VERSION: string = __LATEST_RELEASE__;

export type UserPlatform = 'mac' | 'windows' | 'android' | 'web';

export interface DownloadInfo {
  version: string;
  macDmgUrl: string;
  winExeUrl: string;
  androidApkUrl: string;
  webAppUrl: string;
  releasePageUrl: string;
}

export const getDownloadLinks = (tag: string = CURRENT_RELEASE_VERSION): DownloadInfo => {
  const cleanTag = tag.startsWith('v') ? tag : `v${tag}`;
  const versionNum = cleanTag.replace(/^v/, '');
  const baseUrl = `https://github.com/${GITHUB_REPO}/releases/download/${cleanTag}`;

  return {
    version: cleanTag,
    macDmgUrl: `${baseUrl}/texo-${versionNum}-arm64.dmg`,
    winExeUrl: `${baseUrl}/texo-Setup-${versionNum}.exe`,
    androidApkUrl: `${baseUrl}/texo-${versionNum}.apk`,
    webAppUrl: 'https://texo-notes.vercel.app',
    releasePageUrl: `https://github.com/${GITHUB_REPO}/releases/latest`,
  };
};

const CACHE_KEY = 'texo_latest_release_v3';
const REVALIDATE_INTERVAL_MS = 2 * 60 * 1000; // 2 minutes

interface CachedRelease {
  timestamp: number;
  data: DownloadInfo;
}

const getCachedRelease = (): CachedRelease | null => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed: CachedRelease = JSON.parse(raw);
    if (parsed?.data?.version) {
      return parsed;
    }
  } catch {
    // Ignore storage parse errors
  }
  return null;
};

const isNewer = (a: string, b: string): boolean => {
  const [x, y] = [a, b].map((v) => v.replace(/^v/, '').split('.').map(Number));
  for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
  return false;
};

/** What to show without GitHub's answer: the version seen last time, unless the site itself is newer. */
const getKnownRelease = (): DownloadInfo => {
  const cached = getCachedRelease();
  return cached && isNewer(cached.data.version, CURRENT_RELEASE_VERSION) ? cached.data : getDownloadLinks();
};

const setCachedRelease = (data: DownloadInfo) => {
  if (typeof window === 'undefined') return;
  try {
    const item: CachedRelease = {
      timestamp: Date.now(),
      data,
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(item));
  } catch {
    // Ignore storage quota errors
  }
};

const findAssetUrl = (
  assets: Array<{ name?: string; browser_download_url?: string }>,
  ext: string,
  preferredPrefix: string = 'texo'
): string | undefined => {
  if (!Array.isArray(assets)) return undefined;

  // 1. Preferred asset matching prefix and extension (case-insensitive)
  const preferred = assets.find(
    (a) =>
      typeof a.name === 'string' &&
      a.name.toLowerCase().endsWith(ext.toLowerCase()) &&
      a.name.toLowerCase().includes(preferredPrefix.toLowerCase())
  );
  if (preferred?.browser_download_url) return preferred.browser_download_url;

  // 2. Any asset matching the extension
  const anyMatch = assets.find(
    (a) => typeof a.name === 'string' && a.name.toLowerCase().endsWith(ext.toLowerCase())
  );
  return anyMatch?.browser_download_url;
};

export const fetchLatestRelease = async (): Promise<DownloadInfo> => {
  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    });

    if (!res.ok) {
      throw new Error(`GitHub API returned HTTP ${res.status}`);
    }

    const data = await res.json();
    const tag = (data.tag_name as string) || CURRENT_RELEASE_VERSION;
    const cleanTag = tag.startsWith('v') ? tag : `v${tag}`;
    const versionNum = cleanTag.replace(/^v/, '');
    const baseUrl = `https://github.com/${GITHUB_REPO}/releases/download/${cleanTag}`;

    const assets = Array.isArray(data.assets) ? data.assets : [];
    const macDmgUrl =
      findAssetUrl(assets, '.dmg', 'texo') ||
      `${baseUrl}/texo-${versionNum}-arm64.dmg`;

    const winExeUrl =
      findAssetUrl(assets, '.exe', 'texo') ||
      `${baseUrl}/texo-Setup-${versionNum}.exe`;

    const androidApkUrl =
      findAssetUrl(assets, '.apk', 'texo') ||
      `${baseUrl}/texo-${versionNum}.apk`;

    const releaseInfo: DownloadInfo = {
      version: cleanTag,
      macDmgUrl,
      winExeUrl,
      androidApkUrl,
      webAppUrl: 'https://texo-notes.vercel.app',
      releasePageUrl: (data.html_url as string) || `https://github.com/${GITHUB_REPO}/releases/latest`,
    };

    setCachedRelease(releaseInfo);
    return releaseInfo;
  } catch (err) {
    console.warn('[texō] Could not fetch latest release from GitHub API, using the last known one:', err);
    return getKnownRelease();
  }
};

/**
 * Hook providing the latest live release data from GitHub with Stale-While-Revalidate caching.
 * Renders the bundled fallback first, then switches to cached or newer data after mount.
 */
export const useLatestRelease = (): DownloadInfo => {
  // Start from the fallback so the first client render matches the prerendered HTML
  const [release, setRelease] = useState<DownloadInfo>(() => getDownloadLinks());

  useEffect(() => {
    let isMounted = true;
    const cached = getCachedRelease();
    const now = Date.now();
    if (cached) setRelease(getKnownRelease());

    // If cache is fresh (less than REVALIDATE_INTERVAL_MS old), don't spam GitHub API
    if (cached && now - cached.timestamp < REVALIDATE_INTERVAL_MS && !isNewer(CURRENT_RELEASE_VERSION, cached.data.version)) {
      return;
    }

    fetchLatestRelease().then((latest) => {
      if (isMounted) {
        setRelease(latest);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return release;
};

export const detectUserOS = (): UserPlatform => {
  if (typeof window === 'undefined') return 'web';
  const ua = navigator.userAgent.toLowerCase();

  if (/android/i.test(ua)) return 'android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'web';
  if (/macintosh|mac os x/i.test(ua)) return 'mac';
  if (/windows/i.test(ua)) return 'windows';

  return 'web';
};

