import React, { useState } from 'react';
import {
  ChevronRight,
  CloudOff,
  FileText,
  Folder,
  FolderPlus,
  ListTodo,
  MoreHorizontal,
  Pin,
  Plus,
  Search,
  Settings,
  Shapes,
  Trash2,
} from 'lucide-react';

/**
 * How texō looks on a phone. Only the tabs work; the rest is a picture of the app.
 * The markup is copied from the app (src/components/Mobile and NotesList), so keep the two alike.
 */

type Tab = 'notes' | 'checklists' | 'whiteboards' | 'folders';
interface Row {
  title: string;
  time: string;
  preview: string;
  isPinned?: boolean;
}

const pages: Record<Exclude<Tab, 'folders'>, { title: string; count: string; groups: [string, Row[]][] }> = {
  notes: {
    title: 'Notes',
    count: '4 notes',
    groups: [
      ['Pinned', [{ title: 'Welcome to texō 👋', time: '10:24 AM', preview: 'Notes, checklists and…', isPinned: true }]],
      ['Today', [{ title: 'Weekend trip', time: '9:10 AM', preview: 'Train leaves at 08:40 from…' }]],
      [
        'Yesterday',
        [
          { title: 'Reading list', time: 'Yesterday', preview: 'Books to pick up from the…' },
          { title: 'Monday meeting', time: 'Yesterday', preview: 'Show the new sketches. Ask about…' },
        ],
      ],
    ],
  },
  checklists: {
    title: 'Checklists',
    count: '2 checklists',
    groups: [
      ['Today', [{ title: 'Groceries', time: '8:02 AM', preview: '✓ 1/4 completed' }]],
      ['Yesterday', [{ title: 'Packing', time: 'Yesterday', preview: '✓ 2/3 completed' }]],
    ],
  },
  whiteboards: {
    title: 'Whiteboards',
    count: '2 whiteboards',
    groups: [
      ['Today', [{ title: 'App flow', time: '9:41 AM', preview: 'Drawing' }]],
      ['Yesterday', [{ title: 'Garden plan', time: 'Yesterday', preview: 'Drawing' }]],
    ],
  },
};
const folders = ['Work & Projects', 'Personal & Ideas'];

// Solid versions of the tab icons, with details cut out in the bar's own color
const cutout = 'fill-none stroke-[#F7F2EA] dark:stroke-[#131B24]';
const Solid: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg
    width={22}
    height={22}
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);
const tabs = [
  {
    id: 'notes',
    label: 'Notes',
    Icon: FileText,
    active: (
      <Solid>
        <path d="M6 2h8.5L20 7.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" />
        <path className={cutout} d="M8 9h3M8 13h8M8 17h8" />
      </Solid>
    ),
  },
  {
    id: 'checklists',
    label: 'Checklists',
    Icon: ListTodo,
    active: (
      <Solid>
        <rect x="3" y="4" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <path className={cutout} strokeWidth={1.75} d="m4.6 17.6 1.4 1.4 2.5-2.7" />
        <path strokeWidth={2.75} d="M14.5 7.5H21M14.5 17.5H21" />
      </Solid>
    ),
  },
  { id: 'whiteboards', label: 'Whiteboards', Icon: Shapes, active: <Shapes size={22} fill="currentColor" /> },
  { id: 'folders', label: 'Folders', Icon: Folder, active: <Folder size={22} fill="currentColor" /> },
] as const;

const muted = 'text-[#5A6E82] dark:text-[#8AA0B4]';
const accent = 'text-[#213A50] dark:text-[#7EAAD0]';
const card =
  'rounded-xl overflow-hidden border border-[#DFD3C0] dark:border-[#263747] bg-[#EFE7D8]/60 dark:bg-[#1C2733]/70 divide-y divide-[#DFD3C0]/70 dark:divide-[#263747]';
const folderRow = 'w-full min-h-[52px] pl-3.5 flex items-center gap-3 text-sm';
const folderIcon = `w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-[#CDDBE6] dark:bg-[#203448] ${accent}`;
const headerIcon = `w-10 h-10 flex items-center justify-center ${muted}`;

const Header: React.FC<{ title: string; count?: string }> = ({ title, count }) => (
  <div className="px-4 pt-3 pb-2 min-h-[60px] flex items-center justify-between gap-3 shrink-0">
    <div className="min-w-0">
      <p className="text-2xl leading-tight font-bold tracking-tight truncate">{title}</p>
      {count && <p className={`text-xs ${muted}`}>{count}</p>}
    </div>
    <div className="flex items-center gap-1 shrink-0">
      <span className={`h-10 px-3 flex items-center text-sm font-semibold ${accent}`}>Select</span>
      {count && (
        <span className={headerIcon}>
          <CloudOff size={21} />
        </span>
      )}
      <span className={`${headerIcon} -mr-2`}>
        <Settings size={21} />
      </span>
    </div>
  </div>
);

const NoteRow: React.FC<{ row: Row; isBoard: boolean }> = ({ row, isBoard }) => (
  <div className="px-2 py-2.5 border border-transparent">
    <div className="flex items-center justify-between mb-[7px]">
      <div className="flex items-center space-x-1.5 min-w-0 pr-2">
        {isBoard && <Shapes size={13} className="shrink-0 opacity-70" />}
        <p className="font-semibold text-sm leading-5 truncate">{row.title}</p>
      </div>
      <div className="flex items-center space-x-1 shrink-0">
        {row.isPinned && (
          <span className={`p-1 ${accent}`}>
            <Pin size={15} fill="currentColor" />
          </span>
        )}
        <span className={`pl-1 text-xs whitespace-nowrap ${muted}`}>{row.time}</span>
      </div>
    </div>
    <p className="text-xs truncate text-[#485B6D] dark:text-[#A0B5C8]">{row.preview}</p>
  </div>
);

export const PhoneDemo: React.FC = () => {
  const [tab, setTab] = useState<Tab>('notes');

  const tabButton = ({ id, label, Icon, active }: (typeof tabs)[number]) => (
    <button
      key={id}
      type="button"
      aria-pressed={tab === id}
      onClick={() => setTab(id)}
      className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors touch-manipulation ${
        tab === id ? 'text-[#213A50] dark:text-[#A8CEF0]' : muted
      }`}
    >
      <span className="h-7 flex items-center justify-center">
        {tab === id ? active : <Icon size={22} strokeWidth={1.9} />}
      </span>
      <span className={`text-[11px] leading-none ${tab === id ? 'font-semibold' : 'font-medium'}`}>{label}</span>
    </button>
  );

  return (
    <div
      role="group"
      aria-label="Preview of the texō phone app"
      // The app's own size, made smaller as a whole on narrow phones
      className="mx-auto w-[350px] max-[373px]:[zoom:0.95] max-[355px]:[zoom:0.84] rounded-[2.75rem] p-2.5 bg-[#1C2B36] dark:bg-[#2A3E52] shadow-elevation select-none cursor-default"
    >
      <div className="h-[620px] rounded-[2.2rem] overflow-hidden flex flex-col bg-[#F6EFE4] dark:bg-[#16202A] text-[#1C2B36] dark:text-[#E8EEF3]">
        <div className="flex-1 min-h-0 flex flex-col">
          {tab === 'folders' ? (
            <>
              <Header title="Folders" />
              <div className="px-4 pt-1 space-y-4">
                <div className={card}>
                  {folders.map((name) => (
                    <div key={name}>
                      <div className={folderRow}>
                        <span className={folderIcon}>
                          <Folder size={18} fill="currentColor" />
                        </span>
                        <span className="flex-1 truncate font-medium">{name}</span>
                        <span className={muted}>1</span>
                        <span className={`w-12 -ml-3 flex justify-center ${muted}`}>
                          <MoreHorizontal size={19} />
                        </span>
                      </div>
                    </div>
                  ))}
                  <div className={`${folderRow} pr-3.5 font-semibold ${accent}`}>
                    <span className={folderIcon}>
                      <FolderPlus size={18} />
                    </span>
                    New folder
                  </div>
                </div>
                <div className={card}>
                  <div className={`${folderRow} pr-3.5`}>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-red-500/15 text-red-700 dark:text-red-400">
                      <Trash2 size={18} />
                    </span>
                    <span className="flex-1 font-medium">Recently Deleted</span>
                    <span className={muted}>0</span>
                    <ChevronRight size={17} className="text-[#8A9BA8] dark:text-[#6E8092]" />
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <Header title={pages[tab].title} count={pages[tab].count} />
              <div className="px-4 pt-1 pb-3">
                <div className="h-11 pl-3 flex items-center gap-[11px] text-base rounded-xl bg-[#EFE7D8]/80 dark:bg-[#1C2733] border border-[#DFD3C0]/70 dark:border-[#223344]">
                  <Search size={17} className={muted} />
                  <span className="text-[#5A6E82]/75 dark:text-[#8AA0B4]/70">Search all notes...</span>
                </div>
              </div>
              <div className="px-2 pt-2 space-y-4">
                {pages[tab].groups.map(([name, rows]) => (
                  <div key={name} className="space-y-1">
                    <p className={`px-2 text-[11px] leading-4 font-medium uppercase tracking-wider ${muted}`}>{name}</p>
                    <div>
                      {rows.map((row) => (
                        <NoteRow key={row.title} row={row} isBoard={tab === 'whiteboards'} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="h-16 shrink-0 grid grid-cols-5 items-center px-1 border-t border-[#DFD3C0] dark:border-[#223344] bg-[#F7F2EA] dark:bg-[#131B24]">
          {tabs.slice(0, 2).map(tabButton)}
          <div className="flex justify-center">
            <span className="w-[52px] h-[52px] rounded-full bg-[#213A50] dark:bg-[#345A7D] text-white shadow-md flex items-center justify-center">
              <Plus size={26} />
            </span>
          </div>
          {tabs.slice(2).map(tabButton)}
        </div>
      </div>
    </div>
  );
};
