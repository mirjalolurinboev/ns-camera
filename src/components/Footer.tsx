import { InstagramLogo, TelegramLogo } from '@phosphor-icons/react';
import { CONTACTS } from '../data/siteData';

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-[#0A1633] py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <a href="#" className="inline-flex items-center py-1" aria-label="ENES Security Systems">
            <img
              src="./images/enes-logo-white.png"
              alt="ENES Security Systems"
              className="h-7 w-auto object-contain"
            />
          </a>
          <p className="mt-2.5 text-sm text-[#D9DADA]">
            {CONTACTS.location}. Kuzatuv kameralari savdosi, o'rnatish va servis xizmati.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#D9DADA]">
          <a
            href={CONTACTS.botUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <TelegramLogo size={18} weight="fill" className="text-[#9E1616]" />
            <span>{CONTACTS.botHandle}</span>
          </a>

          <a
            href={CONTACTS.telegramChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <TelegramLogo size={18} weight="regular" />
            <span>{CONTACTS.telegramChannelLabel}</span>
          </a>

          <a
            href={CONTACTS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <InstagramLogo size={18} weight="regular" />
            <span>{CONTACTS.instagramHandle}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
