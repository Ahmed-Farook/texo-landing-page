import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, writeFileSync } from 'node:fs';

// Used if GitHub can't be reached while building
const KNOWN_RELEASE = 'v0.5.2';

const latestRelease = async (): Promise<string> => {
  try {
    const res = await fetch('https://api.github.com/repos/Ahmed-Farook/texo/releases/latest', {
      signal: AbortSignal.timeout(10_000),
    });
    const { tag_name: tag } = await res.json();
    return /^v\d+\.\d+\.\d+$/.test(tag) ? tag : KNOWN_RELEASE;
  } catch {
    return KNOWN_RELEASE;
  }
};

// The page and its prerendered HTML are built one after the other, and have to show the same version
const NOTE = 'node_modules/.texo-release';

export default defineConfig(async ({ isSsrBuild }) => {
  const release = isSsrBuild ? readFileSync(NOTE, 'utf8') : await latestRelease();
  if (!isSsrBuild) writeFileSync(NOTE, release);
  return {
    plugins: [react()],
    define: { __LATEST_RELEASE__: JSON.stringify(release) },
  };
});
