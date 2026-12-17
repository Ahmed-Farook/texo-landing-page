import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { SecurityPage } from './pages/SecurityPage';
import { ImportPage } from './pages/ImportPage';
import { InstallPage } from './pages/InstallPage';
import { AppleNotesPage, ObsidianPage, StandardNotesPage } from './pages/ComparisonPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { normalizePath } from './routes';

const pages: Record<string, React.FC> = {
  '/security': SecurityPage,
  '/import': ImportPage,
  '/install': InstallPage,
  '/vs/apple-notes': AppleNotesPage,
  '/vs/standard-notes': StandardNotesPage,
  '/vs/obsidian': ObsidianPage,
};

export const App: React.FC<{ path: string }> = ({ path }) => {
  // The inline script in index.html sets the class before first paint; mirror it after mount
  // so the first render matches the prerendered HTML.
  const [isDark, setIsDark] = useState(false);
  useEffect(() => setIsDark(document.documentElement.classList.contains('dark')), []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('texo-theme', next ? 'dark' : 'light');
    } catch {
      // Storage can be unavailable in private windows
    }
  };

  const route = normalizePath(path);
  const Page = pages[route] ?? NotFoundPage;

  return (
    <div className="min-h-screen bg-[#F5F0E6] dark:bg-[#131B24] text-[#1C2B36] dark:text-[#E8EEF3] transition-colors duration-300 font-sans flex flex-col">
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
      <main className="flex-1">
        {route === '/' ? <HomePage isDark={isDark} onToggleTheme={toggleTheme} /> : <Page />}
      </main>
      <Footer />
    </div>
  );
};

export default App;
