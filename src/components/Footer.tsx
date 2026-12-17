import React from 'react';
import { Logo } from './Logo';
import { GithubIcon } from './Icons';
import { routes } from '../routes';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E6E0D5] dark:border-[#223344] bg-[#FAF6EF]/60 dark:bg-[#101720]/80 py-12 px-4 sm:px-6 transition-colors">
      <nav
        aria-label="Guides and comparisons"
        className="max-w-6xl mx-auto mb-8 flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-3 text-sm font-medium text-[#4C627E] dark:text-[#8AA0B4]"
      >
        {routes
          .filter((r) => r.path !== '/')
          .map((r) => (
            <a
              key={r.path}
              href={r.path}
              className="hover:text-[#263950] dark:hover:text-[#E8EEF3] transition-colors"
            >
              {r.label}
            </a>
          ))}
      </nav>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#6E7E8E] dark:text-[#8AA0B4]">
        {/* Brand & Open-Source Attribution */}
        <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 text-center sm:text-left">
          <Logo size={24} />
          <span className="hidden sm:inline opacity-40">|</span>
          <p>
            <strong className="font-semibold text-[#263950] dark:text-[#E8EEF3]">texō</strong> is
            free, open-source software licensed under the{' '}
            <a
              href="https://github.com/Ahmed-Farook/texo/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[#263950] dark:hover:text-[#E8EEF3] transition-colors"
            >
              MIT License
            </a>
            .
          </p>
        </div>

        {/* Repository, License & Policy Links */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-2">
          <a
            href="https://github.com/Ahmed-Farook/texo"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#263950] dark:hover:text-[#E8EEF3] flex items-center space-x-1.5 transition-colors"
          >
            <GithubIcon size={14} />
            <span>GitHub Repository</span>
          </a>
          <a
            href="https://github.com/Ahmed-Farook/texo/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#263950] dark:hover:text-[#E8EEF3] transition-colors"
          >
            MIT License
          </a>
          <a
            href="/security"
            className="hover:text-[#263950] dark:hover:text-[#E8EEF3] transition-colors"
          >
            Security and Privacy
          </a>
          <a
            href="https://github.com/Ahmed-Farook/texo/releases/latest"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#263950] dark:hover:text-[#E8EEF3] transition-colors"
          >
            Releases
          </a>
          <a
            href="https://github.com/Ahmed-Farook/texo/issues/new?title=How%20I%20heard%20about%20tex%C5%8D"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#263950] dark:hover:text-[#E8EEF3] transition-colors"
          >
            How did you hear about texō?
          </a>
        </div>
      </div>
    </footer>
  );
};

