import React, { useState } from 'react';
import {
  Bold,
  Check,
  CheckSquare,
  Cloud,
  Download,
  Folder,
  FolderPlus,
  Heading1,
  Heading2,
  Heading3,
  Highlighter,
  History,
  ImagePlus,
  Italic,
  Keyboard,
  LayoutGrid,
  Link,
  List,
  ListOrdered,
  Lock,
  Moon,
  MoreHorizontal,
  PanelLeft,
  Pencil,
  Redo2,
  Search,
  Settings,
  Share2,
  SquarePen,
  Sun,
  Table,
  Trash2,
  Underline,
  Undo2,
  Upload,
} from 'lucide-react';
import { PhoneDemo } from './PhoneDemo';
import { sections } from './appIcons';

interface AppMockupProps {
  isDark?: boolean;
  onToggleTheme?: () => void;
}

const muted = 'text-[#4F6275] dark:text-[#9DB0C2]';
const card = 'bg-[#FDFAF4] dark:bg-[#1B2632]';
const page = 'bg-[#EFE7D8] dark:bg-[#2A3846]';
const iconCell = 'w-8 h-8 shrink-0 flex items-center justify-center rounded-full';
const sideRow = 'h-9 px-3 rounded-[13px] flex items-center gap-2.5 text-[13px]';

const key = (name: string) => (
  <span className="px-1 py-0.5 rounded font-mono text-[11px] bg-[#E8F1F7] dark:bg-[#1E2E3E] text-[#213A50] dark:text-[#7EAAD0]">
    {name}
  </span>
);

const startTasks: { id: string; text: React.ReactNode; isDone: boolean }[] = [
  {
    id: 'new',
    text: (
      <>
        Create a fresh note with <strong>New Note</strong> (or press {key('Cmd+N')} / {key('Ctrl+N')})
      </>
    ),
    isDone: false,
  },
  { id: 'folders', text: 'Organize your ideas into folders', isDone: false },
  { id: 'sync', text: 'Sign in to sync between macOS, Windows, Android and the web', isDone: false },
  { id: 'draw', text: 'Switch to Draw to sketch freehand', isDone: false },
  { id: 'tick', text: 'Check off items on your to-do lists', isDone: true },
];

const NoteRow: React.FC<{ title: string; time: string; text: string; isOpen?: boolean }> = ({ title, time, text, isOpen }) => (
  <div
    className={`px-3.5 py-2.5 space-y-0.5 border-b last:border-b-0 border-[#E6DCCB] dark:border-[#2A3846] ${
      isOpen ? 'bg-[#213A50] dark:bg-[#2C4A66] text-white' : ''
    }`}
  >
    <div className="flex items-center justify-between gap-2.5">
      <p className="min-w-0 truncate text-[13px] leading-[18px] font-semibold">{title}</p>
      <span className={`shrink-0 text-[11px] ${isOpen ? 'text-[#C3D2DF]' : muted}`}>{time}</span>
    </div>
    <p className={`truncate text-xs leading-4 ${isOpen ? 'text-[#C3D2DF]' : muted}`}>{text}</p>
  </div>
);

const NoteGroup: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-2">
    <p className="px-1 text-xs leading-4 font-semibold">{title}</p>
    <div className={`rounded-[18px] overflow-hidden ${card}`}>{children}</div>
  </div>
);

const Divider = () => <span className="h-4 w-px mx-0.5 shrink-0 bg-[#D6CAB5] dark:bg-[#40546A]" />;

/**
 * How texō looks on a computer. The theme button and the checklist work; the rest is a picture of the app.
 * The markup follows the app (TopNavbar, FolderList, NotesList and EditorToolbar), so keep the two alike.
 */
export const AppMockup: React.FC<AppMockupProps> = ({ isDark = false, onToggleTheme }) => {
  const [tasks, setTasks] = useState(startTasks);

  // Done tasks move to the bottom, like in the app
  const toggle = (id: string) =>
    setTasks((all) => {
      const next = all.map((t) => (t.id === id ? { ...t, isDone: !t.isDone } : t));
      return [...next.filter((t) => !t.isDone), ...next.filter((t) => t.isDone)];
    });

  return (
    <section className="max-w-6xl mx-auto px-3 sm:px-6 pb-16 sm:pb-32">
      {/* Phones get the phone app, larger screens the desktop app */}
      <div className="sm:hidden space-y-5">
        <PhoneDemo />
        <p className="text-center text-sm text-[#4C627E] dark:text-[#8AA0B4]">
          A preview of texō on your phone. Tap to look around.
        </p>
      </div>

      <div
        role="group"
        aria-label="Preview of the texō desktop app"
        className="hidden sm:block rounded-3xl overflow-hidden border border-[#DFD3C0] dark:border-[#223344] shadow-2xl bg-[#EFE7D8] dark:bg-[#101720] text-[#1C2B36] dark:text-[#E8EEF3] transition-colors duration-300 select-none cursor-default"
      >
        {/* Top bar */}
        <div className="relative h-12 pl-4 pr-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-2 mr-3">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
            </div>
            <span className={`w-9 h-9 rounded-full flex items-center justify-center ${card}`}>
              <PanelLeft size={18} />
            </span>
            <span className={`h-9 px-1 rounded-full hidden md:flex items-center ${card}`}>
              <span className={`w-8 h-7 rounded-full flex items-center justify-center ${page}`}>
                <List size={15} />
              </span>
              <span className={`w-8 h-7 flex items-center justify-center ${muted}`}>
                <LayoutGrid size={15} />
              </span>
            </span>
          </div>

          <div className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 flex items-center gap-2">
            <img src={isDark ? '/texo-logo-light.png' : '/texo-logo.png'} alt="" className="w-5 h-5 object-contain" />
            <span className="font-bold text-sm tracking-tight">texō</span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className={`h-9 px-0.5 rounded-full flex items-center ${card} ${muted}`}>
              {[Upload, Download, Share2, History, Lock].map((Icon, i) => (
                <span key={i} className={`${iconCell} ${i < 2 ? 'hidden lg:flex' : ''}`}>
                  <Icon size={17} />
                </span>
              ))}
              <span className={`relative ${iconCell}`}>
                <Cloud size={17} />
                <span className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </span>
              <button
                type="button"
                onClick={onToggleTheme}
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className={`${iconCell} hover:bg-[#EFE7D8] dark:hover:bg-[#2A3846] hover:text-[#1C2B36] dark:hover:text-[#E8EEF3] transition-colors`}
              >
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
              </button>
              <span className={iconCell}>
                <Settings size={17} />
              </span>
            </div>
            <span className="h-9 px-4 rounded-full flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap bg-[#213A50] dark:bg-[#A8CEF0] text-white dark:text-[#101720]">
              <SquarePen size={15} />
              New Note
            </span>
          </div>
        </div>

        <div className="flex h-[600px]">
          {/* Sections and folders */}
          <div className="hidden lg:flex w-52 shrink-0 flex-col justify-between px-3 py-2">
            <div className="space-y-5">
              <div className="space-y-0.5">
                {sections.slice(0, 3).map(({ id, label, Icon, SolidIcon }, i) => (
                  <div key={id} className={`${sideRow} ${i === 0 ? `${card} font-semibold` : ''}`}>
                    <span className={i === 0 ? 'text-[#213A50] dark:text-[#A8CEF0]' : muted}>
                      {i === 0 ? <SolidIcon size={17} /> : <Icon size={17} strokeWidth={1.9} />}
                    </span>
                    <span className="flex-1">{label}</span>
                    <span className={`text-xs font-normal ${muted}`}>{[5, 3, 2][i]}</span>
                  </div>
                ))}
              </div>
              <div>
                <div className={`pl-3 pr-2 pb-1.5 flex items-center justify-between ${muted}`}>
                  <span className="text-xs font-semibold text-[#1C2B36] dark:text-[#E8EEF3]">Folders</span>
                  <FolderPlus size={15} />
                </div>
                <div className="space-y-0.5">
                  {['Work & Projects', 'Personal & Ideas'].map((name, i) => (
                    <div key={name} className={sideRow}>
                      <Folder size={17} strokeWidth={1.9} className={muted} />
                      <span className="flex-1 truncate">{name}</span>
                      <span className={`text-xs ${muted}`}>{[3, 5][i]}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className={sideRow}>
                <Trash2 size={17} strokeWidth={1.9} className={muted} />
                <span className="flex-1">Recently Deleted</span>
                <span className={`text-xs ${muted}`}>0</span>
              </div>
            </div>
          </div>

          {/* Notes list */}
          <div className="hidden md:flex w-[250px] lg:w-[264px] shrink-0 flex-col px-3">
            <div className="px-1 pt-1.5 flex items-start justify-between">
              <div className="text-[25px] leading-[30px] tracking-[-0.02em]">
                <p>Notes</p>
                <p className="font-light text-[#6E7B88] dark:text-[#8195A8]">3 edited today</p>
              </div>
              <span className={`text-xs leading-[30px] font-medium ${muted}`}>Select</span>
            </div>
            <div className={`mt-3.5 mb-3 h-9 px-3 rounded-full flex items-center gap-2 text-[13px] ${card} ${muted}`}>
              <Search size={15} />
              Search all notes...
            </div>
            <div className="space-y-4">
              <NoteGroup title="Pinned">
                <NoteRow isOpen title="Welcome to texō 👋" time="10:24 AM" text="Everything you write is saved…" />
              </NoteGroup>
              <NoteGroup title="Today">
                <NoteRow title="Kitchen layout" time="9:48 AM" text="Sink under the window" />
                <NoteRow title="Monday meeting" time="9:10 AM" text="Show the new sketches…" />
              </NoteGroup>
              <NoteGroup title="Yesterday">
                <NoteRow title="Reading list" time="Yesterday" text="Books to pick up from the…" />
                <NoteRow title="Lemon pasta" time="Yesterday" text="Zest first, then the butter" />
              </NoteGroup>
            </div>
          </div>

          {/* The open note */}
          <div className={`flex-1 min-w-0 m-3 mt-0 max-md:ml-3 md:ml-0 rounded-[26px] overflow-hidden flex flex-col ${card}`}>
            <div className={`mt-3 mx-3 self-center h-11 px-1.5 rounded-full flex items-center max-w-[calc(100%-24px)] ${page} ${muted}`}>
              <span className="p-0.5 mr-0.5 rounded-full flex items-center bg-[#E2D8C6] dark:bg-[#1B2632]">
                <span className="h-7 px-2.5 rounded-full flex items-center gap-1 text-xs font-semibold bg-[#FDFAF4] dark:bg-[#2C4A66] text-[#1C2B36] dark:text-white">
                  <Keyboard size={14} />
                  Type
                </span>
                <span className="h-7 px-2.5 flex items-center">
                  <Pencil size={14} />
                </span>
              </span>
              <Divider />
              {[Undo2, Redo2].map((Icon, i) => (
                <span key={i} className={`w-[29px] h-8 flex items-center justify-center ${i ? 'opacity-40' : ''}`}>
                  <Icon size={16} />
                </span>
              ))}
              <Divider />
              {[Heading1, Heading2, Heading3, Bold, Italic, Underline, Highlighter, Link, CheckSquare, List, ListOrdered, ImagePlus, Table].map(
                (Icon, i) => (
                  <span
                    key={i}
                    className={`w-[29px] h-8 items-center justify-center ${[2, 5, 7, 10].includes(i) ? 'hidden lg:flex' : i > 10 ? 'hidden min-[1120px]:flex' : 'flex'}`}
                  >
                    <Icon size={16} />
                  </span>
                )
              )}
              <Divider />
              <span className="w-[29px] h-8 flex items-center justify-center">
                <MoreHorizontal size={16} />
              </span>
            </div>

            <div className="flex-1 min-h-0 px-7 lg:px-10 pt-6">
              <p className={`text-[13px] ${muted}`}>Edited today, 10:24 AM</p>
              <p className="mt-4 text-[32px] leading-10">Welcome to texō 👋</p>
              <p className="mt-7 text-[15px] leading-relaxed">
                Everything you write is saved on your device first, so it works without the internet. Try ticking a few of these:
              </p>
              <div className="mt-4 space-y-1">
                {tasks.map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    role="checkbox"
                    aria-checked={task.isDone}
                    onClick={() => toggle(task.id)}
                    className="w-full py-1.5 flex items-start gap-3 text-left text-[15px] leading-6"
                  >
                    <span
                      className={`mt-[3px] w-[18px] h-[18px] shrink-0 rounded-full border-[1.5px] flex items-center justify-center ${
                        task.isDone
                          ? 'bg-[#213A50] border-[#213A50] dark:bg-[#A8CEF0] dark:border-[#A8CEF0] text-white dark:text-[#101720]'
                          : 'border-[#A8997F] dark:border-[#5E758B]'
                      }`}
                    >
                      {task.isDone && <Check size={11} strokeWidth={3.5} />}
                    </span>
                    <span className={task.isDone ? 'line-through text-[#6E7B88] dark:text-[#8195A8]' : ''}>{task.text}</span>
                  </button>
                ))}
              </div>
              <p className="mt-6 pl-4 border-l-[3px] border-[#213A50] dark:border-[#4B708B] italic text-[15px] leading-relaxed text-[#395060] dark:text-[#9CB3C9]">
                &ldquo;Simplicity is the ultimate sophistication.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
