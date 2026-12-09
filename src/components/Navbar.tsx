import { useState } from 'react';
import { List, X } from '@phosphor-icons/react';
import { NAV_LINKS } from '../data/siteData';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/15 bg-[#0E1E42]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center shrink-0 py-1.5 pr-2" aria-label="ENES Security Systems">
          <img
            src="./images/enes-logo-white.png"
            alt="ENES Security Systems"
            className="h-8 w-auto object-contain"
          />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Asosiy menyu">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-[#D9DADA] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#ariza"
            className="hidden sm:inline-flex whitespace-nowrap items-center justify-center rounded-xl bg-[#9E1616] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B51B1B] active:scale-[0.98]"
          >
            Maslahat olish
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menyuni ochish"
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#0A1633] text-white lg:hidden"
          >
            {menuOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-b border-white/15 bg-[#0E1E42] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#D9DADA] hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#ariza"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-xl bg-[#9E1616] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#B51B1B]"
            >
              Maslahat olish
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
