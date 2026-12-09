import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, TelegramLogo } from '@phosphor-icons/react';
import { CONTACTS } from '../data/siteData';

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[calc(100dvh-4rem)] items-center pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-20">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <motion.div
          className="lg:col-span-6"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0f766e] dark:text-[#14b8a6]">
            NAMANGAN DO'KON VA OMBOR
          </p>

          <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] dark:text-slate-100">
            Uyingiz va biznesingiz telefondan ko'rinib turadi
          </h1>

          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Wi-Fi bor yoki internetsiz joylar uchun kuzatuv kameralari, aniq hisob-kitob, o'rnatish va 3 oylik servis kafolati.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#ariza"
              className="inline-flex whitespace-nowrap items-center gap-2 rounded-xl bg-[#0f766e] px-6 py-3.5 text-base font-semibold text-white transition-all hover:bg-[#115e59] active:scale-[0.98] dark:bg-[#14b8a6] dark:text-[#0c1317] dark:hover:bg-[#2dd4bf]"
            >
              Maslahat olish
              <ArrowRight size={18} weight="bold" />
            </a>

            <a
              href={CONTACTS.botUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex whitespace-nowrap items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-base font-semibold text-slate-800 transition-colors hover:border-[#0f766e] hover:text-[#0f766e] active:scale-[0.98] dark:border-slate-700 dark:bg-[#131d24] dark:text-slate-100 dark:hover:border-[#14b8a6] dark:hover:text-[#14b8a6]"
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
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#eef3f5] shadow-lg shadow-slate-900/5 dark:border-slate-800 dark:bg-[#131d24] dark:shadow-black/30">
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
