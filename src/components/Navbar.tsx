import { useState, useEffect } from 'react';
import { Sun, Moon, List, X } from '@phosphor-icons/react';
import { NAV_LINKS } from '../data/siteData';

export function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('ns-theme', next ? 'dark' : 'light');
    } catch {
      // ignore storage failure
    }
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-200/80 bg-[#f8fafb]/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0c1317]/90">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0f766e] text-white dark:bg-[#14b8a6] dark:text-[#0c1317]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2.2" />
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
            NS Camera
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Asosiy menyu">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-slate-600 transition-colors hover:text-[#0f766e] dark:text-slate-300 dark:hover:text-[#14b8a6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Yorug' rejimga o'tish" : "Qorong'i rejimga o'tish"}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#0f766e] hover:text-[#0f766e] active:scale-[0.98] dark:border-slate-800 dark:bg-[#131d24] dark:text-slate-200 dark:hover:border-[#14b8a6] dark:hover:text-[#14b8a6]"
          >
            {isDark ? <Sun size={18} weight="bold" /> : <Moon size={18} weight="bold" />}
          </button>

          <a
            href="#ariza"
            className="hidden sm:inline-flex whitespace-nowrap items-center justify-center rounded-xl bg-[#0f766e] px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:bg-[#115e59] active:scale-[0.98] dark:bg-[#14b8a6] dark:text-[#0c1317] dark:hover:bg-[#2dd4bf]"
          >
            Maslahat olish
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menyuni ochish"
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-slate-800 dark:bg-[#131d24] dark:text-slate-200"
          >
            {menuOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-b border-slate-200 bg-[#f8fafb] px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-[#0c1317]">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/60"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#ariza"
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-xl bg-[#0f766e] px-4 py-2.5 text-sm font-semibold text-white dark:bg-[#14b8a6] dark:text-[#0c1317]"
            >
              Maslahat olish
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
