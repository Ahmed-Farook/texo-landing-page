import React from 'react';
import { FileText, Folder, ListTodo, Shapes } from 'lucide-react';

/** The app's four sections, with the icon each has when closed and the solid one it has when open. */

// Details are cut out of the solid icons in the color they sit on
const cutout = 'fill-none stroke-[#FDFAF4] dark:stroke-[#1B2632]';
const Solid: React.FC<{ size: number; children: React.ReactNode }> = ({ size, children }) => (
  <svg
    width={size}
    height={size}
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

export const sections = [
  {
    id: 'notes',
    label: 'Notes',
    Icon: FileText,
    SolidIcon: ({ size }: { size: number }) => (
      <Solid size={size}>
        <path d="M6 2h8.5L20 7.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" />
        <path className={cutout} d="M8 9h3M8 13h8M8 17h8" />
      </Solid>
    ),
  },
  {
    id: 'checklists',
    label: 'Checklists',
    Icon: ListTodo,
    SolidIcon: ({ size }: { size: number }) => (
      <Solid size={size}>
        <rect x="3" y="4" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <path className={cutout} strokeWidth={1.75} d="m4.6 17.6 1.4 1.4 2.5-2.7" />
        <path strokeWidth={2.75} d="M14.5 7.5H21M14.5 17.5H21" />
      </Solid>
    ),
  },
  {
    id: 'whiteboards',
    label: 'Whiteboards',
    Icon: Shapes,
    SolidIcon: ({ size }: { size: number }) => <Shapes size={size} fill="currentColor" />,
  },
  {
    id: 'folders',
    label: 'Folders',
    Icon: Folder,
    SolidIcon: ({ size }: { size: number }) => <Folder size={size} fill="currentColor" />,
  },
] as const;

export type SectionId = (typeof sections)[number]['id'];
