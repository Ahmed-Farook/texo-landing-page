/** Every indexable page. The prerender script builds the HTML files and sitemap.xml from this list. */
export const SITE_URL = 'https://gettexo.vercel.app';

export interface RouteMeta {
  path: string;
  /** <title>, also used for social cards */
  title: string;
  description: string;
  /** Short label used in breadcrumbs and "keep reading" links */
  label: string;
  /** Last time the page content changed (YYYY-MM-DD), used in sitemap.xml */
  updated: string;
}

export const routes: RouteMeta[] = [
  {
    path: '/',
    title: 'texō — Free, Offline-First & Encrypted Note-Taking App (macOS, Windows, Android, Web)',
    description:
      'texō (also written texo) is a free, MIT-licensed note-taking app. Write offline without an account, and sync encrypted notes across macOS, Windows, Android and the web.',
    label: 'Home',
    updated: '2026-12-17',
  },
  {
    path: '/security',
    title: 'How texō (texo) Encrypts and Stores Your Notes',
    description:
      'What texō encrypts, what it does not, where notes are stored, and what happens if you forget your password. With links to the source code for each claim.',
    label: 'Security and storage',
    updated: '2026-12-17',
  },
  {
    path: '/import',
    title: 'Import Notes from Apple Notes, Notion or Obsidian into texō (texo)',
    description:
      'Move your notes into texō with Markdown, plain text, HTML or ZIP files. Steps for Apple Notes, Notion and Obsidian, and what formatting carries over.',
    label: 'Import your notes',
    updated: '2026-12-17',
  },
  {
    path: '/install',
    title: 'Install texō (texo) Notes on macOS, Windows or Android',
    description:
      'System requirements and setup steps for the texō notes app, including Gatekeeper and SmartScreen warnings, plus what to do on iPhone, iPad and Linux.',
    label: 'Install guide',
    updated: '2026-12-17',
  },
  {
    path: '/vs/apple-notes',
    title: 'texō vs Apple Notes: A Free Alternative for Windows and Android',
    description:
      'An honest comparison of texō (texo) and Apple Notes: platforms, price, encryption, import and export, and when Apple Notes is the better choice.',
    label: 'texō vs Apple Notes',
    updated: '2026-12-17',
  },
  {
    path: '/vs/standard-notes',
    title: 'texō vs Standard Notes: Free Rich Text or Stronger Encryption?',
    description:
      'texō (texo) and Standard Notes compared on price, free features, encryption design, audits and platforms, including where Standard Notes wins.',
    label: 'texō vs Standard Notes',
    updated: '2026-12-17',
  },
  {
    path: '/vs/obsidian',
    title: 'texō vs Obsidian: Simple Notes or a Linked Knowledge Base?',
    description:
      'texō (texo) and Obsidian compared on price, sync, encryption, file format, plugins and platforms, including where Obsidian wins.',
    label: 'texō vs Obsidian',
    updated: '2026-12-17',
  },
];

export const normalizePath = (pathname: string): string => pathname.replace(/\/+$/, '') || '/';
