import React, { useState } from 'react';
import { Check, ChevronRight, Folder, FolderPlus, MoreHorizontal, Plus, Search, Settings, Trash2 } from 'lucide-react';
import { sections, SectionId } from './appIcons';

/**
 * How texō looks on a phone. The tabs work and the groceries can be ticked; the rest is a picture of the app.
 * The markup is copied from the app (src/components/Mobile), so keep the two alike.
 */

const ink = 'text-[#1C2B36] dark:text-[#E8EEF3]';
const muted = 'text-[#4F6275] dark:text-[#9DB0C2]';
const card = 'bg-[#FDFAF4] dark:bg-[#1B2632]';
const lifted = 'bg-[#213A50] dark:bg-[#2C4A66] text-white';
const onLifted = 'text-[#C3D2DF]';
const group = `rounded-[22px] overflow-hidden ${card}`;
const row = 'min-h-[64px] px-3.5 py-3 border-b last:border-b-0 border-[#E6DCCB] dark:border-[#2A3846]';
const shadow = 'shadow-[0_8px_24px_rgba(60,45,20,0.16)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.45)]';

const Page: React.FC<{ title: string; subtitle: string; children: React.ReactNode }> = ({ title, subtitle, children }) => (
  <div className="px-4 pt-4 space-y-[22px]">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 text-[31px] leading-[37px] tracking-[-0.02em]">
        <p className="truncate">{title}</p>
        <p className="font-light truncate text-[#6E7B88] dark:text-[#8195A8]">{subtitle}</p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {[Search, Settings].map((Icon, i) => (
          <span key={i} className={`w-11 h-11 rounded-full flex items-center justify-center ${card}`}>
            <Icon size={20} strokeWidth={1.8} />
          </span>
        ))}
      </div>
    </div>
    {children}
  </div>
);

const Group: React.FC<{ title: string; canSelect?: boolean; children: React.ReactNode }> = ({ title, canSelect, children }) => (
  <div className="space-y-2.5">
    <div className="px-1 flex items-center justify-between">
      <p className="text-sm leading-[18px] font-semibold">{title}</p>
      {canSelect && <span className={`pr-1 text-[13px] leading-[18px] font-medium ${muted}`}>Select</span>}
    </div>
    {children}
  </div>
);

const Row: React.FC<{ title: string; side: string; text: string; icon?: React.ReactNode }> = ({ title, side, text, icon }) => (
  <div className={`${row} flex items-center gap-3`}>
    {icon}
    <div className="flex-1 min-w-0 space-y-[3px]">
      <div className="flex items-center justify-between gap-2.5">
        <p className="truncate text-[15px] leading-5 font-semibold">{title}</p>
        <span className={`shrink-0 text-xs ${muted}`}>{side}</span>
      </div>
      <p className={`truncate text-[13px] leading-[18px] ${muted}`}>{text}</p>
    </div>
  </div>
);

const PinnedCard: React.FC<{ title: string; text: string; side: string; isFirst?: boolean }> = ({ title, text, side, isFirst }) => (
  <div className={`flex-1 min-w-0 h-[122px] p-3.5 rounded-[22px] flex flex-col gap-1 ${isFirst ? lifted : card}`}>
    <p className="truncate text-[15px] leading-[19px] font-semibold">{title}</p>
    <p className={`line-clamp-2 text-[13px] leading-[18px] ${isFirst ? onLifted : muted}`}>{text}</p>
    <p className={`mt-auto truncate text-xs ${isFirst ? onLifted : muted}`}>{side}</p>
  </div>
);

const Ring: React.FC<{ done: number; total: number }> = ({ done, total }) => {
  const length = 2 * Math.PI * 15;
  return (
    <svg width={40} height={40} viewBox="0 0 40 40" fill="none" strokeWidth="4" aria-hidden="true" className="shrink-0">
      <circle cx="20" cy="20" r="15" className="stroke-[#E6DCCB] dark:stroke-[#2A3846]" />
      <circle
        cx="20"
        cy="20"
        r="15"
        strokeLinecap="round"
        strokeDasharray={`${(length * done) / total} ${length}`}
        transform="rotate(-90 20 20)"
        className="stroke-[#213A50] dark:stroke-[#A8CEF0]"
      />
    </svg>
  );
};

const BoardTile: React.FC<{ title: string; side: string; children: React.ReactNode }> = ({ title, side, children }) => (
  <div className={`min-w-0 p-2 pb-3.5 rounded-[24px] ${card}`}>
    <div className="aspect-[4/3] rounded-[17px] overflow-hidden bg-[#F4EDE0] dark:bg-[#141D27]">
      <svg
        viewBox="0 0 160 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="w-full h-full"
      >
        {children}
      </svg>
    </div>
    <div className="pt-2.5 px-1.5">
      <p className="truncate text-[15px] leading-5 font-semibold">{title}</p>
      <p className={`mt-0.5 text-xs leading-4 ${muted}`}>{side}</p>
    </div>
  </div>
);
const label = { stroke: 'none', fill: 'currentColor', fontSize: 9 };

export const PhoneDemo: React.FC = () => {
  const [tab, setTab] = useState<SectionId>('notes');
  const [tasks, setTasks] = useState([
    { text: 'Lemons and basil', isDone: false },
    { text: 'Oat milk', isDone: false },
    { text: 'Coffee beans', isDone: false },
    { text: 'Eggs', isDone: true },
  ]);
  const left = tasks.filter((t) => !t.isDone).length;

  return (
    <div
      role="group"
      aria-label="Preview of the texō phone app"
      // The app's own size, made smaller as a whole on narrow phones
      className="mx-auto w-[372px] max-[395px]:[zoom:0.94] max-[373px]:[zoom:0.89] max-[355px]:[zoom:0.79] rounded-[2.9rem] p-2.5 bg-[#1C2B36] dark:bg-[#2A3E52] shadow-elevation select-none cursor-default"
    >
      <div className={`relative h-[640px] rounded-[2.3rem] overflow-hidden bg-[#EFE7D8] dark:bg-[#101720] ${ink}`}>
        {tab === 'notes' && (
          <Page title="Notes" subtitle="4 edited today">
            <Group title="Pinned" canSelect>
              <div className="flex gap-2.5">
                <PinnedCard isFirst title="Welcome to texō" text="Notes, checklists and sketches…" side="10:24 AM" />
                <PinnedCard title="Trip to Kyoto" text="Trains, temples, two free days…" side="Work & Projects" />
              </div>
            </Group>
            <Group title="Today">
              <div className={group}>
                <Row title="Kitchen layout" side="9:48 AM" text="Sink under the window" />
                <Row title="Monday meeting" side="9:10 AM" text="Show the new sketches…" />
              </div>
            </Group>
            <Group title="Yesterday">
              <div className={group}>
                <Row title="Reading list" side="Yesterday" text="Books to pick up from the…" />
                <Row title="Lemon pasta" side="Yesterday" text="Zest first, then the butter" />
              </div>
            </Group>
          </Page>
        )}

        {tab === 'checklists' && (
          <Page title="Checklists" subtitle={`${left + 4} tasks left`}>
            <div className={`rounded-[26px] px-4 pt-[18px] pb-2 ${lifted}`}>
              <div className="px-0.5 space-y-3">
                <div className="flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className={`text-[13px] leading-[18px] ${onLifted}`}>Last used</p>
                    <p className="truncate text-[21px] leading-[27px] font-medium">Weekend groceries</p>
                  </div>
                  <p className="shrink-0 text-[27px] leading-[30px] font-light">
                    {left}
                    <span className={`text-[13px] font-normal ${onLifted}`}> left</span>
                  </p>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-white/20">
                  <div
                    className="h-full rounded-full bg-white transition-[width] duration-200"
                    style={{ width: `${((tasks.length - left) / tasks.length) * 100}%` }}
                  />
                </div>
              </div>
              <div className="pt-2">
                {tasks.map((task, i) => (
                  <button
                    key={task.text}
                    type="button"
                    role="checkbox"
                    aria-checked={task.isDone}
                    onClick={() => setTasks((all) => all.map((t, j) => (j === i ? { ...t, isDone: !t.isDone } : t)))}
                    className="w-full min-h-[46px] py-1.5 px-0.5 flex items-center gap-3 text-left text-[15px] leading-5 touch-manipulation"
                  >
                    <span
                      className={`w-6 h-6 shrink-0 rounded-full border-[1.8px] flex items-center justify-center text-[#213A50] ${
                        task.isDone ? 'bg-white border-white' : 'border-[#C3D2DF]'
                      }`}
                    >
                      {task.isDone && <Check size={14} strokeWidth={3} />}
                    </span>
                    <span className={task.isDone ? `line-through ${onLifted}` : ''}>{task.text}</span>
                  </button>
                ))}
              </div>
            </div>
            <Group title="Other lists" canSelect>
              <div className={group}>
                <Row title="Moving out" side="2 of 3" text="Next: Book the van" icon={<Ring done={2} total={3} />} />
                <Row title="Kyoto packing" side="1 of 4" text="Next: Plug adapter" icon={<Ring done={1} total={4} />} />
              </div>
            </Group>
          </Page>
        )}

        {tab === 'whiteboards' && (
          <Page title="Whiteboards" subtitle="2 boards">
            <Group title="Recent" canSelect>
              <div className="grid grid-cols-2 gap-2.5">
                <BoardTile title="App flow" side="9:41 AM">
                  <rect x="16" y="20" width="46" height="24" rx="5" />
                  <rect x="98" y="20" width="46" height="24" rx="5" />
                  <path d="M62 32h34m-6-4 6 4-6 4M121 44v24m-4-6 4 6 4-6" />
                  <path className="stroke-[#1971C2] dark:stroke-[#7EB6EC]" d="m121 70 22 15-22 15-22-15Z" />
                  <path className="stroke-[#E03131] dark:stroke-[#FF9A9A]" d="M18 84c7-12 12 10 19 0s12 10 19 0 9 4 12 0" />
                  <text x="28" y="35" {...label}>Start</text>
                  <text x="111" y="35" {...label}>Note</text>
                </BoardTile>
                <BoardTile title="Garden plan" side="Yesterday">
                  <rect x="18" y="16" width="124" height="88" />
                  <path d="M18 62h48M66 62v42" />
                  <circle cx="108" cy="42" r="15" className="stroke-[#2F9E44] fill-[#B2F2BB] dark:stroke-[#7FD893] dark:fill-[#1F4A2B]" />
                  <circle cx="86" cy="78" r="8" className="stroke-[#2F9E44] fill-[#B2F2BB] dark:stroke-[#7FD893] dark:fill-[#1F4A2B]" />
                  <text x="26" y="87" {...label}>Shed</text>
                </BoardTile>
              </div>
            </Group>
          </Page>
        )}

        {tab === 'folders' && (
          <Page title="Folders" subtitle="2 folders">
            <Group title="Your folders" canSelect>
              <div className="grid grid-cols-2 gap-2.5">
                {['Work & Projects', 'Personal & Ideas'].map((name, i) => (
                  <div key={name} className={`relative min-w-0 h-[138px] p-4 rounded-[24px] flex flex-col ${i === 0 ? lifted : card}`}>
                    <Folder size={26} fill="currentColor" className={i === 0 ? '' : 'text-[#213A50] dark:text-[#A8CEF0]'} />
                    <MoreHorizontal size={19} className={`absolute top-[18px] right-[18px] ${i === 0 ? onLifted : muted}`} />
                    <span className="mt-auto text-[27px] leading-8 font-light">{i === 0 ? 3 : 5}</span>
                    <span className="truncate text-sm leading-[19px] font-semibold">{name}</span>
                  </div>
                ))}
                <div className="h-[138px] rounded-[24px] border border-dashed border-[#B5A98F] dark:border-[#4B6075] flex flex-col items-center justify-center gap-2 text-sm font-semibold">
                  <FolderPlus size={22} strokeWidth={1.8} />
                  New folder
                </div>
              </div>
            </Group>
            <div className={`h-14 px-4 rounded-[22px] flex items-center gap-3 text-[15px] font-semibold ${card}`}>
              <Trash2 size={19} strokeWidth={1.8} />
              <span className="flex-1">Recently Deleted</span>
              <span className={`text-xs font-normal ${muted}`}>0</span>
              <ChevronRight size={17} className={muted} />
            </div>
          </Page>
        )}

        {/* The list fades out behind the bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none bg-gradient-to-t from-[#EFE7D8] dark:from-[#101720] from-30% to-transparent"
        />
        <div className="absolute bottom-3 inset-x-3.5 flex items-center gap-2.5">
          <div className={`flex-1 min-w-0 flex px-1.5 rounded-full ${card} ${shadow}`}>
            {sections.map(({ id, label: name, Icon, SolidIcon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={tab === id}
                onClick={() => setTab(id)}
                className={`flex-auto h-[60px] px-0.5 flex flex-col items-center justify-center gap-0.5 transition-colors touch-manipulation ${
                  tab === id ? 'text-[#213A50] dark:text-[#A8CEF0]' : muted
                }`}
              >
                <span className="h-7 flex items-center justify-center">
                  {tab === id ? <SolidIcon size={22} /> : <Icon size={22} strokeWidth={1.9} />}
                </span>
                <span className={`text-[11px] leading-none ${tab === id ? 'font-semibold' : 'font-medium'}`}>{name}</span>
              </button>
            ))}
          </div>
          <span
            className={`w-[60px] h-[60px] shrink-0 rounded-full flex items-center justify-center bg-[#213A50] dark:bg-[#A8CEF0] text-white dark:text-[#101720] ${shadow}`}
          >
            <Plus size={26} />
          </span>
        </div>
      </div>
    </div>
  );
};
