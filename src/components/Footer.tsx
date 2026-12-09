import { InstagramLogo, TelegramLogo } from '@phosphor-icons/react';
import { CONTACTS } from '../data/siteData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-[#f8fafb] py-10 dark:border-slate-800/80 dark:bg-[#0c1317]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0f766e] text-white dark:bg-[#14b8a6] dark:text-[#0c1317]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2.2" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2.2" />
              </svg>
            </span>
            <span className="text-base font-bold text-slate-900 dark:text-slate-100">
              {CONTACTS.brand}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {CONTACTS.location}. Kuzatuv kameralari savdosi, o'rnatish va servis xizmati.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-700 dark:text-slate-300">
          <a
            href={CONTACTS.botUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0f766e] dark:hover:text-[#14b8a6]"
          >
            <TelegramLogo size={18} weight="fill" />
            <span>{CONTACTS.botHandle}</span>
          </a>

          <a
            href={CONTACTS.telegramChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0f766e] dark:hover:text-[#14b8a6]"
          >
            <TelegramLogo size={18} weight="regular" />
            <span>{CONTACTS.telegramChannelLabel}</span>
          </a>

          <a
            href={CONTACTS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0f766e] dark:hover:text-[#14b8a6]"
          >
            <InstagramLogo size={18} weight="regular" />
            <span>{CONTACTS.instagramHandle}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
