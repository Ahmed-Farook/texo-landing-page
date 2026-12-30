import React from 'react';
import { Article, Ext } from '../components/Article';

interface ComparisonProps {
  other: string;
  title: string;
  intro: string;
  rows: [label: string, texo: string, other: string][];
  chooseTexo: string[];
  chooseOther: string[];
  switching: React.ReactNode;
  sources: { href: string; label: string }[];
  related: string[];
}

const Comparison: React.FC<ComparisonProps> = (c) => (
  <Article title={c.title} intro={c.intro} related={c.related}>
    <h2>At a glance</h2>
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <td />
            <th scope="col">texō</th>
            <th scope="col">{c.other}</th>
          </tr>
        </thead>
        <tbody>
          {c.rows.map(([label, texo, other]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{texo}</td>
              <td>{other}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>Choose {c.other} if</h2>
    <ul>
      {c.chooseOther.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>

    <h2>Choose texō if</h2>
    <ul>
      {c.chooseTexo.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>

    <h2>Switching to texō</h2>
    {c.switching}

    <h2>Sources</h2>
    <p>
      We make texō, so check the details that matter to you. Facts about {c.other} were checked on
      December 17, 2026:
    </p>
    <ul>
      {c.sources.map((s) => (
        <li key={s.href}>
          <Ext href={s.href}>{s.label}</Ext>
        </li>
      ))}
    </ul>
  </Article>
);

const TEXO_PLATFORMS =
  'macOS (Apple Silicon), Windows, Android and web. No iOS or Linux app.';
const TEXO_EXPORT = 'PDF, Markdown, plain text, HTML, or all notes in one file';
const TEXO_INSTALL = 'Unsigned downloads, so macOS and Windows show a warning';

export const AppleNotesPage: React.FC = () => (
  <Comparison
    other="Apple Notes"
    title="texō vs Apple Notes"
    intro="Apple Notes is hard to beat if you only use Apple devices. texō offers a similar, simple way to write on Windows and Android too."
    rows={[
      ['Price', 'Free, MIT open source', 'Free with Apple devices, not open source'],
      ['Platforms', TEXO_PLATFORMS, 'Mac, iPhone and iPad, plus iCloud.com in a browser'],
      [
        'Synced note encryption',
        'Encrypted on your device with AES-256-GCM. New accounts never send their password.',
        'Encrypted with keys Apple holds by default. End-to-end if you turn on Advanced Data Protection.',
      ],
      ['Without an account', 'Yes', 'Yes, for notes stored on your Mac'],
      ['Working together', 'Read-only share links', 'Shared notes and folders'],
      ['Export', TEXO_EXPORT, 'PDF or Markdown, one note at a time from the File menu on a Mac'],
      ['Installing', TEXO_INSTALL, 'Comes with the device'],
    ]}
    chooseOther={[
      'All your devices are from Apple.',
      'You need a native iPhone or iPad app. texō does not have one.',
      'You share notes and edit them with other people.',
      'You want an app that is built in and needs no setup.',
    ]}
    chooseTexo={[
      'You also use Windows or Android and want an app there, not only a website.',
      'You want to read the source code of the app that holds your notes.',
      'You want code blocks with syntax highlighting, LaTeX math and Markdown import in one app.',
    ]}
    switching={
      <p>
        Export each note as Markdown from Notes on a Mac, then import the files. See the{' '}
        <a href="/import#apple-notes">steps for Apple Notes</a>.
      </p>
    }
    sources={[
      { href: 'https://support.apple.com/en-us/102651', label: 'Apple: iCloud data security overview' },
      {
        href: 'https://support.apple.com/guide/notes/import-export-and-print-notes-not201900c07/mac',
        label: 'Apple: Import, export and print notes on Mac',
      },
    ]}
    related={['/vs/standard-notes', '/vs/obsidian', '/import', '/install']}
  />
);

export const StandardNotesPage: React.FC = () => (
  <Comparison
    other="Standard Notes"
    title="texō vs Standard Notes"
    intro="Standard Notes is the stronger choice for security. texō gives you rich text, checklists, tables and drawing for free."
    rows={[
      ['Price', 'Free, with no paid plan', 'Free plan. Productivity is $90 a year and Professional is $120 a year.'],
      [
        'Free note types',
        'Rich text, checklists, tables, code, math, drawings and whiteboards',
        'Plain text. Rich text, Markdown, checklists and spreadsheets need a paid plan.',
      ],
      ['Platforms', TEXO_PLATFORMS, 'macOS, Windows, Linux, iOS, Android and web'],
      ['Encryption', 'AES-256-GCM, with a PBKDF2 key (600,000 rounds)', 'XChaCha20-Poly1305, with an Argon2 key'],
      ['Independent audit', 'None', 'Several completed'],
      ['Two-factor sign-in', 'No', 'Yes, on the free plan'],
      ['Source code', 'Open source (MIT)', 'Open source'],
      ['Installing', TEXO_INSTALL, 'Apps for each platform'],
    ]}
    chooseOther={[
      'Security matters more to you than features. Its encryption has been audited, and texō has not.',
      'You want two-factor sign-in.',
      'You need an iPhone or Linux app.',
      'You want a paid product with a support team behind it.',
    ]}
    chooseTexo={[
      'You want formatting, checklists and tables without paying for a plan.',
      'You sketch or handwrite in your notes.',
      'You are comfortable with the limits described on our security page.',
    ]}
    switching={
      <p>
        Export your notes from Standard Notes as plain text, then{' '}
        <a href="/import">import the files into texō</a>. Before you move sensitive notes, read{' '}
        <a href="/security">what texō does and does not encrypt</a>.
      </p>
    }
    sources={[
      { href: 'https://standardnotes.com/plans', label: 'Standard Notes: Plans' },
      { href: 'https://standardnotes.com/features', label: 'Standard Notes: Features' },
      {
        href: 'https://standardnotes.com/help/3/how-does-standard-notes-secure-my-notes',
        label: 'Standard Notes: How it secures your notes',
      },
    ]}
    related={['/security', '/vs/apple-notes', '/vs/obsidian']}
  />
);

export const ObsidianPage: React.FC = () => (
  <Comparison
    other="Obsidian"
    title="texō vs Obsidian"
    intro="Obsidian is built for large collections of linked Markdown files. texō is for quick notes, lists and sketches, with sync included."
    rows={[
      ['Price', 'Free, sync included', 'App is free, including for work. Sync is $4 a month billed yearly, or $5 monthly.'],
      ['Platforms', TEXO_PLATFORMS, 'macOS, Windows, Linux, iOS and Android'],
      ['Source code', 'Open source (MIT)', 'Not open source'],
      ['How notes are stored', 'In the app’s own storage. Export to get files.', 'Markdown files in a folder you control'],
      [
        'Sync encryption',
        'AES-256-GCM, with a PBKDF2 key. One password signs you in and unlocks your notes.',
        'AES-256-GCM, with a scrypt key. Uses a separate encryption password.',
      ],
      ['Plugins and graph view', 'No', 'Yes'],
      ['Whiteboards', 'Built in', 'Canvas, built in'],
      ['Drawing in a note', 'Built in', 'Through plugins'],
      ['Installing', TEXO_INSTALL, 'App Store, Google Play and desktop installers'],
    ]}
    chooseOther={[
      'You want links between notes, a graph view or plugins.',
      'You want your notes as plain files that other apps can open.',
      'You need an iPhone, iPad or Linux app.',
      'You want sync with a separate encryption password.',
    ]}
    chooseTexo={[
      'You want sync between devices without paying for it.',
      'You would rather format text in a toolbar than write Markdown.',
      'You want a web app you can open on any computer.',
      'You prefer an open-source app.',
    ]}
    switching={
      <p>
        Compress your vault folder and import the ZIP. Pictures, tables and tags come along, but links
        between notes stay as plain text. See the <a href="/import#obsidian">steps for Obsidian</a>.
      </p>
    }
    sources={[
      { href: 'https://obsidian.md/pricing', label: 'Obsidian: Pricing' },
      { href: 'https://obsidian.md/license', label: 'Obsidian: License' },
      { href: 'https://obsidian.md/download', label: 'Obsidian: Download' },
      { href: 'https://obsidian.md/help/sync/security', label: 'Obsidian: Sync security and privacy' },
    ]}
    related={['/import', '/vs/apple-notes', '/vs/standard-notes']}
  />
);
