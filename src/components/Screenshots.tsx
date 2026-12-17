import React from 'react';

const shots = [
  {
    src: '/screenshots/texo-macos-math-table-checklist.jpg',
    alt: 'texō on macOS showing a physics note with a LaTeX formula, a table of lab readings and a checklist',
    caption: 'A LaTeX formula, a table and a checklist in one note.',
  },
  {
    src: '/screenshots/texo-macos-freehand-drawing.jpg',
    alt: 'texō on macOS in Draw mode with a freehand sketch of a desk, and pen, eraser and select tools in the toolbar',
    caption: 'Draw mode, with pen, eraser, select and stylus-only tools.',
  },
];

export const Screenshots: React.FC = () => (
  <section
    id="screenshots"
    className="scroll-mt-4 pt-14 sm:pt-24 max-w-6xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-14"
  >
    <div className="max-w-2xl mx-auto text-center space-y-3">
      <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#263950] dark:text-[#E8EEF3]">
        The real app, on a Mac.
      </h2>
      <p className="text-sm sm:text-base text-[#4C627E] dark:text-[#8AA0B4]">
        Screenshots of texō v0.2.91 on macOS, with sample notes.
      </p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {shots.map((s) => (
        <figure key={s.src} className="space-y-3">
          <a href={s.src} aria-label={`Open full size: ${s.caption}`}>
            <img
              src={s.src}
              alt={s.alt}
              width={1600}
              height={1000}
              loading="lazy"
              className="w-full h-auto rounded-xl border border-[#E6E0D5] dark:border-[#223344] shadow-soft"
            />
          </a>
          <figcaption className="text-sm text-[#4C627E] dark:text-[#8AA0B4]">{s.caption}</figcaption>
        </figure>
      ))}
    </div>
  </section>
);
