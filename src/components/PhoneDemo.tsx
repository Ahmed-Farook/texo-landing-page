import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eraser,
  FileText,
  Folder,
  ListTodo,
  Moon,
  MoreVertical,
  Pin,
  Plus,
  Search,
  Shapes,
  Sun,
  Trash2,
  Undo2,
} from 'lucide-react';

type Kind = 'note' | 'checklist' | 'whiteboard';
type Tab = 'notes' | 'checklists' | 'whiteboards' | 'folders';
interface Task {
  id: number;
  text: string;
  done: boolean;
}
interface Stroke {
  color: string;
  points: string;
}
interface Item {
  id: number;
  kind: Kind;
  title: string;
  body: string;
  tasks: Task[];
  strokes: Stroke[];
  folder?: string;
  pinned?: boolean;
  time: string;
}

const FOLDERS = ['Work & Projects', 'Personal & Ideas'];
// "ink" is the theme's own text color
const PENS = ['ink', '#2563EB', '#059669', '#D97706', '#DC2626'];
const HOLD_MS = 380;

const sections: Record<Exclude<Tab, 'folders'>, { title: string; kind: Kind }> = {
  notes: { title: 'Notes', kind: 'note' },
  checklists: { title: 'Checklists', kind: 'checklist' },
  whiteboards: { title: 'Whiteboards', kind: 'whiteboard' },
};
const tabs = [
  { id: 'notes', label: 'Notes', Icon: FileText },
  { id: 'checklists', label: 'Checklists', Icon: ListTodo },
  { id: 'whiteboards', label: 'Whiteboards', Icon: Shapes },
  { id: 'folders', label: 'Folders', Icon: Folder },
] as const;
const kinds = [
  { kind: 'note', label: 'Note', Icon: FileText },
  { kind: 'checklist', label: 'Checklist', Icon: ListTodo },
  { kind: 'whiteboard', label: 'Whiteboard', Icon: Shapes },
] as const;

const blank = { body: '', tasks: [], strokes: [] };
const task = (id: number, text: string, done = false): Task => ({ id, text, done });
const samples: Item[] = [
  {
    ...blank,
    id: 1,
    kind: 'note',
    title: 'Welcome to texō 👋',
    body: 'This is a small copy of the texō phone app. Tap anywhere here and type.\n\nTap + for a new note, or hold it to pick a checklist or a whiteboard.',
    pinned: true,
    time: '10:24 AM',
  },
  {
    ...blank,
    id: 2,
    kind: 'note',
    title: 'Weekend trip',
    body: 'Train leaves at 08:40 from platform 4. Book the hostel before Thursday.',
    folder: 'Personal & Ideas',
    time: '9:10 AM',
  },
  {
    ...blank,
    id: 3,
    kind: 'note',
    title: 'Monday meeting',
    body: 'Show the new sketches. Ask about the launch date.',
    folder: 'Work & Projects',
    time: 'Yesterday',
  },
  {
    ...blank,
    id: 4,
    kind: 'checklist',
    title: 'Groceries',
    tasks: [task(1, 'Milk'), task(2, 'Tomatoes'), task(3, 'Coffee beans'), task(4, 'Bread', true)],
    time: '8:02 AM',
  },
  {
    ...blank,
    id: 5,
    kind: 'whiteboard',
    title: 'Lake view',
    strokes: [
      { color: 'ink', points: '20,190 62,128 84,98 106,132 124,158 158,102 184,64 214,112 246,162 268,190' },
      { color: '#D97706', points: '236,74 230,58 240,44 256,42 268,52 268,68 256,78 242,76 236,70' },
      { color: '#2563EB', points: '14,206 44,200 74,208 104,201 136,208 168,201 200,208 232,201 276,207' },
      { color: '#2563EB', points: '60,230 86,224 112,232 140,225 168,232 196,226' },
      { color: '#059669', points: '40,190 40,150 28,170 40,160 52,170 40,150' },
    ],
    time: 'Monday',
  },
];

const preview = (item: Item) =>
  item.kind === 'checklist'
    ? `${item.tasks.filter((t) => t.done).length} of ${item.tasks.length} done`
    : item.kind === 'whiteboard'
      ? 'Drawing'
      : item.body.trim() || 'No additional text';

const text = 'text-[#1C2B36] dark:text-[#E8EEF3]';
const muted = 'text-[#5A6E82] dark:text-[#8AA0B4]';
const line = 'border-[#DFD3C0] dark:border-[#223344]';
const accent = 'text-[#213A50] dark:text-[#7EAAD0]';
const iconButton = `w-11 h-11 flex items-center justify-center rounded-xl active:bg-[#E5DCCB] dark:active:bg-[#223344] ${muted}`;
// 16px text keeps iPhones from zooming in when a field is tapped
const field = `w-full bg-transparent outline-none placeholder-[#5A6E82]/60 dark:placeholder-[#8AA0B4]/60 ${text}`;

const Board: React.FC<{ strokes: Stroke[]; onChange: (strokes: Stroke[]) => void }> = ({ strokes, onChange }) => {
  const [pen, setPen] = useState(PENS[0]);
  const [current, setCurrent] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const point = (e: React.PointerEvent) => {
    const box = svgRef.current!.getBoundingClientRect();
    return `${Math.round(e.clientX - box.left)},${Math.round(e.clientY - box.top)}`;
  };
  const finish = () => {
    if (current) onChange([...strokes, { color: pen, points: current }]);
    setCurrent(null);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <svg
        ref={svgRef}
        role="img"
        aria-label="Whiteboard. Draw with your finger."
        className={`flex-1 min-h-0 w-full touch-none cursor-crosshair ${text}`}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          // Twice, so a tap leaves a dot
          setCurrent(`${point(e)} ${point(e)}`);
        }}
        onPointerMove={(e) => {
          if (current) setCurrent(`${current} ${point(e)}`);
        }}
        onPointerUp={finish}
        onPointerCancel={finish}
      >
        {[...strokes, ...(current ? [{ color: pen, points: current }] : [])].map((s, i) => (
          <polyline
            key={i}
            points={s.points}
            fill="none"
            stroke={s.color === 'ink' ? 'currentColor' : s.color}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>
      <div className={`h-14 shrink-0 px-1.5 border-t ${line} flex items-center justify-between`}>
        <div className="flex">
          {PENS.map((p, i) => (
            <button
              key={p}
              type="button"
              aria-label={['Theme color', 'Blue', 'Green', 'Orange', 'Red'][i]}
              aria-pressed={pen === p}
              onClick={() => setPen(p)}
              className="w-9 h-11 flex items-center justify-center"
            >
              <span
                className={`w-6 h-6 rounded-full border-2 border-[#FAF6EF] dark:border-[#131B24] ${p === 'ink' ? 'bg-[#1C2B36] dark:bg-[#E8EEF3]' : ''} ${
                  pen === p ? 'ring-2 ring-[#213A50] dark:ring-[#7EAAD0]' : ''
                }`}
                style={p === 'ink' ? undefined : { backgroundColor: p }}
              />
            </button>
          ))}
        </div>
        <div className="flex">
          <button
            type="button"
            aria-label="Undo"
            disabled={!strokes.length}
            onClick={() => onChange(strokes.slice(0, -1))}
            className={`${iconButton} disabled:opacity-40`}
          >
            <Undo2 size={19} />
          </button>
          <button
            type="button"
            aria-label="Clear the board"
            disabled={!strokes.length}
            onClick={() => onChange([])}
            className={`${iconButton} disabled:opacity-40`}
          >
            <Eraser size={19} />
          </button>
        </div>
      </div>
    </div>
  );
};

const Tasks: React.FC<{ tasks: Task[]; onChange: (tasks: Task[]) => void }> = ({ tasks, onChange }) => {
  const [draft, setDraft] = useState('');
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onChange([task(Math.max(0, ...tasks.map((t) => t.id)) + 1, draft.trim()), ...tasks]);
    setDraft('');
  };
  // Finished tasks move to the end, like in the app
  const ordered = [...tasks.filter((t) => !t.done), ...tasks.filter((t) => t.done)];
  return (
    <div className="flex-1 overflow-y-auto px-4 pb-4">
      <form onSubmit={add} className={`flex items-center gap-1 border-b ${line}`}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a task"
          aria-label="Add a task"
          enterKeyHint="done"
          className={`${field} h-12 text-base`}
        />
        <button type="submit" aria-label="Add" className={`${iconButton} ${accent}`}>
          <Plus size={20} />
        </button>
      </form>
      {ordered.map((t) => (
        <button
          key={t.id}
          type="button"
          role="checkbox"
          aria-checked={t.done}
          onClick={() => onChange(tasks.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))}
          className={`w-full min-h-[46px] flex items-center gap-3 text-left text-base ${t.done ? `line-through ${muted}` : text}`}
        >
          <span
            className={`w-[22px] h-[22px] shrink-0 rounded-full border flex items-center justify-center ${
              t.done
                ? 'bg-[#213A50] border-[#213A50] dark:bg-[#345A7D] dark:border-[#345A7D] text-white'
                : 'border-[#8A9BA8] dark:border-[#4C627E]'
            }`}
          >
            {t.done && <Check size={13} strokeWidth={3} />}
          </span>
          <span className="min-w-0 break-words">{t.text}</span>
        </button>
      ))}
    </div>
  );
};

interface PhoneDemoProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

/** A small working copy of texō's phone app. Everything in it stays in memory. */
export const PhoneDemo: React.FC<PhoneDemoProps> = ({ isDark, onToggleTheme }) => {
  const [items, setItems] = useState(samples);
  const [tab, setTab] = useState<Tab>('notes');
  const [folder, setFolder] = useState<string | null>(null);
  const [openId, setOpenId] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [isNoteMenuOpen, setIsNoteMenuOpen] = useState(false);
  const holdRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const wasHeldRef = useRef(false);
  const cancelHold = () => clearTimeout(holdRef.current);
  useEffect(() => cancelHold, []);

  const open = items.find((i) => i.id === openId);
  const update = (change: Partial<Item>) =>
    setItems((all) => all.map((i) => (i.id === openId ? { ...i, ...change, time: 'Now' } : i)));

  const create = (kind: Kind) => {
    const id = Math.max(0, ...items.map((i) => i.id)) + 1;
    const inFolder = kind === 'note' && tab === 'folders' && folder ? folder : undefined;
    setItems([{ ...blank, id, kind, title: '', folder: inFolder, time: 'Now' }, ...items]);
    if (!inFolder) {
      setTab(kind === 'note' ? 'notes' : kind === 'checklist' ? 'checklists' : 'whiteboards');
      setFolder(null);
    }
    setQuery('');
    setIsCreating(false);
    setOpenId(id);
  };
  const remove = () => {
    setItems(items.filter((i) => i.id !== openId));
    setOpenId(null);
    setIsNoteMenuOpen(false);
  };

  const isFolderList = tab === 'folders' && !folder;
  const title = tab === 'folders' ? (folder ?? 'Folders') : sections[tab].title;
  const newKind = tab === 'folders' ? 'note' : sections[tab].kind;
  const search = query.trim().toLowerCase();
  const shown = items.filter((i) =>
    search
      ? [i.title, i.body, ...i.tasks.map((t) => t.text)].join(' ').toLowerCase().includes(search)
      : tab === 'folders'
        ? i.folder === folder
        : i.kind === sections[tab].kind
  );
  const pinned = shown.filter((i) => i.pinned);
  const rest = shown.filter((i) => !i.pinned);

  const row = (item: Item) => (
    <button
      key={item.id}
      type="button"
      onClick={() => setOpenId(item.id)}
      className="w-full px-3 py-2.5 rounded-xl text-left active:bg-[#E5DCCB] dark:active:bg-[#233242]"
    >
      <span className="flex items-center gap-2">
        <span className={`flex-1 truncate text-[15px] font-semibold ${text}`}>{item.title || 'Untitled'}</span>
        {item.pinned && <Pin size={13} className={`shrink-0 ${accent}`} fill="currentColor" />}
        <span className={`shrink-0 text-xs ${muted}`}>{item.time}</span>
      </span>
      <span className={`block mt-0.5 truncate text-[13px] ${muted}`}>{preview(item)}</span>
    </button>
  );
  const label = (name: string) => (
    <p className={`px-3 pt-1 pb-1 text-[11px] font-semibold uppercase tracking-wider ${muted}`}>{name}</p>
  );

  const tabButton = ({ id, label: name, Icon }: (typeof tabs)[number]) => (
    <button
      key={id}
      type="button"
      aria-current={tab === id ? 'page' : undefined}
      onClick={() => {
        setTab(id);
        setFolder(null);
        setQuery('');
        setIsCreating(false);
      }}
      className={`h-full flex flex-col items-center justify-center gap-1 text-[10px] max-[350px]:text-[9px] max-[350px]:tracking-tighter ${
        tab === id ? `font-semibold ${accent}` : `font-medium ${muted}`
      }`}
    >
      <Icon size={20} strokeWidth={tab === id ? 2.5 : 1.8} />
      {name}
    </button>
  );

  return (
    <div
      role="group"
      aria-label="Try the texō phone app"
      className="mx-auto w-full max-w-[350px] rounded-[2.75rem] p-2.5 bg-[#1C2B36] dark:bg-[#2A3E52] shadow-elevation"
    >
      <div
        className={`relative h-[620px] rounded-[2.2rem] overflow-hidden flex flex-col bg-[#F7F2EA] dark:bg-[#131B24] ${text}`}
      >
        {open ? (
          <>
            <div className={`h-[60px] shrink-0 pt-2 px-1.5 border-b ${line} bg-[#F2ECE0] dark:bg-[#151E28] flex items-center justify-between`}>
              <button
                type="button"
                onClick={() => {
                  setOpenId(null);
                  setIsNoteMenuOpen(false);
                }}
                className={`h-11 pl-1 pr-3 flex items-center gap-0.5 text-sm font-semibold ${accent}`}
              >
                <ChevronLeft size={20} />
                <span className="truncate max-w-[180px]">{title}</span>
              </button>
              <button
                type="button"
                aria-label="Note options"
                aria-expanded={isNoteMenuOpen}
                onClick={() => setIsNoteMenuOpen(!isNoteMenuOpen)}
                className={iconButton}
              >
                <MoreVertical size={19} />
              </button>
            </div>
            <input
              value={open.title}
              onChange={(e) => update({ title: e.target.value })}
              placeholder="Title"
              aria-label="Title"
              className={`${field} shrink-0 px-4 pt-4 pb-2 text-2xl font-bold tracking-tight`}
            />
            {open.kind === 'note' && (
              <textarea
                value={open.body}
                onChange={(e) => update({ body: e.target.value })}
                placeholder="Start writing"
                aria-label="Note"
                className={`${field} flex-1 resize-none px-4 pb-4 text-base leading-relaxed`}
              />
            )}
            {open.kind === 'checklist' && <Tasks tasks={open.tasks} onChange={(tasks) => update({ tasks })} />}
            {open.kind === 'whiteboard' && <Board strokes={open.strokes} onChange={(strokes) => update({ strokes })} />}
            {isNoteMenuOpen && (
              <>
                <div className="absolute inset-0 top-[60px]" onClick={() => setIsNoteMenuOpen(false)} />
                <div className={`absolute top-[56px] right-3 w-44 rounded-2xl overflow-hidden border ${line} bg-[#FAF6EF] dark:bg-[#1C2733] shadow-xl`}>
                  <button
                    type="button"
                    onClick={() => {
                      update({ pinned: !open.pinned });
                      setIsNoteMenuOpen(false);
                    }}
                    className="w-full h-12 px-4 flex items-center gap-3 text-[15px] font-medium"
                  >
                    <Pin size={17} className={accent} />
                    {open.pinned ? 'Unpin' : 'Pin'}
                  </button>
                  <button
                    type="button"
                    onClick={remove}
                    className={`w-full h-12 px-4 flex items-center gap-3 border-t ${line} text-[15px] font-medium text-red-700 dark:text-red-400`}
                  >
                    <Trash2 size={17} />
                    Delete
                  </button>
                </div>
              </>
            )}
          </>
        ) : (
          <>
            <div className="shrink-0 pt-4 pl-4 pr-1.5 flex items-center justify-between">
              <div className="min-w-0 flex items-center">
                {folder && (
                  <button type="button" aria-label="Back to folders" onClick={() => setFolder(null)} className={`${iconButton} -ml-3`}>
                    <ChevronLeft size={22} />
                  </button>
                )}
                <p className="truncate text-2xl font-bold tracking-tight">{title}</p>
              </div>
              <button
                type="button"
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                onClick={onToggleTheme}
                className={iconButton}
              >
                {isDark ? <Sun size={19} /> : <Moon size={19} />}
              </button>
            </div>

            {isFolderList ? (
              <div className="flex-1 overflow-y-auto px-4 pt-3">
                <div className={`rounded-xl overflow-hidden border ${line} bg-[#EFE7D8]/60 dark:bg-[#1C2733]/70 divide-y divide-[#DFD3C0]/70 dark:divide-[#263747]`}>
                  {FOLDERS.map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setFolder(name)}
                      className="w-full h-[54px] px-3.5 flex items-center gap-3 text-sm font-medium text-left"
                    >
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center bg-[#CDDBE6] dark:bg-[#203448] ${accent}`}>
                        <Folder size={16} fill="currentColor" />
                      </span>
                      <span className="flex-1">{name}</span>
                      <span className={muted}>{items.filter((i) => i.folder === name).length}</span>
                      <ChevronRight size={16} className={muted} />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="shrink-0 px-4 pt-2 pb-3 relative">
                  <Search size={17} className={`absolute left-7 top-[21px] pointer-events-none ${muted}`} />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search all notes..."
                    aria-label="Search all notes"
                    className={`${field} h-11 pl-10 pr-3 text-base rounded-xl border ${line} !bg-[#EFE7D8]/80 dark:!bg-[#1C2733]`}
                  />
                </div>
                <div className="flex-1 overflow-y-auto px-1.5 pb-4">
                  {pinned.length > 0 && label('Pinned')}
                  {pinned.map(row)}
                  {pinned.length > 0 && rest.length > 0 && label(tab === 'notes' ? 'Notes' : 'More')}
                  {rest.map(row)}
                  {shown.length === 0 && (
                    <p className={`pt-24 text-center text-sm ${muted}`}>{search ? 'Nothing found' : 'Nothing here yet. Tap + to start.'}</p>
                  )}
                </div>
              </>
            )}

            {isCreating && (
              <>
                <div className="absolute inset-0 bg-black/30 dark:bg-black/50" onClick={() => setIsCreating(false)} />
                <div
                  role="menu"
                  aria-label="Create"
                  className={`absolute z-20 bottom-[80px] left-1/2 -translate-x-1/2 w-48 rounded-2xl overflow-hidden border ${line} bg-[#FAF6EF] dark:bg-[#1C2733] shadow-xl divide-y divide-[#DFD3C0]/60 dark:divide-[#263747]`}
                >
                  {kinds.map(({ kind, label: name, Icon }) => (
                    <button
                      key={kind}
                      type="button"
                      role="menuitem"
                      onClick={() => create(kind)}
                      className="w-full h-[50px] px-4 flex items-center gap-3 text-[15px] font-medium"
                    >
                      <Icon size={19} className={accent} />
                      {name}
                    </button>
                  ))}
                </div>
              </>
            )}
            <div className={`relative z-10 h-[68px] shrink-0 grid grid-cols-5 items-center px-1.5 border-t ${line} bg-[#F7F2EA] dark:bg-[#131B24] select-none`}>
              {tabs.slice(0, 2).map(tabButton)}
              <div className="flex justify-center">
                <button
                  type="button"
                  aria-label={isCreating ? 'Close menu' : `New ${newKind}`}
                  aria-haspopup="menu"
                  aria-expanded={isCreating}
                  onPointerDown={() => {
                    cancelHold();
                    wasHeldRef.current = false;
                    if (isCreating) return;
                    holdRef.current = setTimeout(() => {
                      wasHeldRef.current = true;
                      setIsCreating(true);
                    }, HOLD_MS);
                  }}
                  onPointerUp={cancelHold}
                  onPointerLeave={cancelHold}
                  onPointerCancel={cancelHold}
                  onContextMenu={(e) => e.preventDefault()}
                  onClick={() => {
                    cancelHold();
                    // The end of a hold also counts as a click
                    if (wasHeldRef.current) wasHeldRef.current = false;
                    else if (isCreating) setIsCreating(false);
                    else create(newKind);
                  }}
                  className="w-[52px] h-[52px] rounded-full bg-[#213A50] dark:bg-[#345A7D] text-white shadow-md flex items-center justify-center active:scale-95 transition-transform touch-manipulation [-webkit-touch-callout:none]"
                >
                  <Plus size={26} className={`transition-transform ${isCreating ? 'rotate-45' : ''}`} />
                </button>
              </div>
              {tabs.slice(2).map(tabButton)}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
