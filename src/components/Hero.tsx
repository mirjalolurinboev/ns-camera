import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, TelegramLogo } from '@phosphor-icons/react';
import { CONTACTS } from '../data/siteData';
import { BrandPattern } from './BrandPattern';

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden bg-[#0E1E42] pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-20">
      <BrandPattern
        tone="on-navy"
        className="absolute right-0 top-0 hidden h-full w-48 opacity-[0.07] lg:block"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <motion.div
          className="lg:col-span-6"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9DADA]">
            NAMANGAN DO'KON VA OMBOR
          </p>

          <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
            Uyingiz va biznesingiz telefondan ko'rinib turadi
          </h1>

          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#D9DADA] sm:text-lg">
            Wi-Fi bor yoki internetsiz joylar uchun kuzatuv kameralari, aniq hisob-kitob, o'rnatish va 3 oylik servis kafolati.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#ariza"
              className="inline-flex whitespace-nowrap items-center gap-2 rounded-xl bg-[#9E1616] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#B51B1B] active:scale-[0.98]"
            >
              Maslahat olish
              <ArrowRight size={18} weight="bold" />
            </a>

            <a
              href={CONTACTS.botUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex whitespace-nowrap items-center gap-2 rounded-xl border border-white/25 bg-[#0A1633] px-5 py-3.5 text-base font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/10 active:scale-[0.98]"
            >
              <TelegramLogo size={18} weight="fill" />
              Telegram botga o'tish
            </a>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-6"
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0A1633]">
            <img
              src="./images/hero-camera.jpg"
              alt="Zamonaviy bino fasadiga o'rnatilgan tashqi kuzatuv kamerasi"
              className="aspect-[4/3] w-full object-cover"
              loading="eager"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
