import React from 'react';
import { Check, X } from 'lucide-react';

const goodFit = [
  'You want a free notes app without a subscription.',
  'You move between a Mac, a Windows PC, an Android phone and a browser.',
  'You want to start writing offline, without creating an account.',
  'You mix text with checklists, tables, code, math and sketches.',
];

const poorFit = [
  'Your team needs to edit the same note together in real time.',
  'You rely on Notion-style databases.',
  'You want plugins, note links or a graph view, as in Obsidian.',
  'You need a native iPhone or iPad app, or a Linux package. Today those devices use the web app.',
  'You need encryption that has passed an independent audit.',
];

const comparisons = [
  { href: '/vs/apple-notes', name: 'Apple Notes', text: 'Best if every device you own is from Apple.' },
  { href: '/vs/standard-notes', name: 'Standard Notes', text: 'Best if audited encryption comes first.' },
  { href: '/vs/obsidian', name: 'Obsidian', text: 'Best if you want linked notes and plugins.' },
];

const card =
  'p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#FAF6EF] dark:bg-[#1C2733] border border-[#E6E0D5] dark:border-[#223344]';
const heading = 'text-xl font-bold text-[#263950] dark:text-[#E8EEF3]';
const item = 'flex gap-3 text-sm sm:text-base text-[#4C627E] dark:text-[#8AA0B4] leading-relaxed';

export const FitSection: React.FC = () => (
  <section id="compare" className="scroll-mt-28 pb-14 sm:pb-24 max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
    <h2 className="text-center text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#263950] dark:text-[#E8EEF3]">
      Who texō is for, and who it isn&apos;t
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
      <div className={`${card} space-y-4`}>
        <h3 className={heading}>texō is a good fit if</h3>
        <ul className="space-y-3">
          {goodFit.map((t) => (
            <li key={t} className={item}>
              <Check size={18} className="shrink-0 mt-1 text-emerald-600 dark:text-emerald-400" aria-hidden />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={`${card} space-y-4`}>
        <h3 className={heading}>Choose something else if</h3>
        <ul className="space-y-3">
          {poorFit.map((t) => (
            <li key={t} className={item}>
              <X size={18} className="shrink-0 mt-1 text-red-600 dark:text-red-400" aria-hidden />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
      {comparisons.map((c) => (
        <a key={c.href} href={c.href} className={`${card} !p-5 sm:!p-6 block hover:shadow-soft transition-shadow`}>
          <h3 className="font-bold text-[#263950] dark:text-[#E8EEF3] underline underline-offset-4">
            texō vs {c.name}
          </h3>
          <p className="mt-1 text-sm text-[#4C627E] dark:text-[#8AA0B4]">{c.text}</p>
        </a>
      ))}
    </div>
  </section>
);
