import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Buildings, FileText, ShieldCheck, ArrowRight } from '@phosphor-icons/react';
import { COMPLIANCE_TABS } from '../data/siteData';

export function EnterpriseCompliance() {
  const [activeId, setActiveId] = useState(COMPLIANCE_TABS[0].id);
  const reduce = useReducedMotion();

  const activeTab = COMPLIANCE_TABS.find((t) => t.id === activeId) ?? COMPLIANCE_TABS[0];

  return (
    <section id="yirik-obyektlar" className="bg-white py-16 text-[#0E1E42] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E1616]">
            KORXONA VA TASHKILOTLAR UCHUN
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0E1E42] sm:text-4xl">
            10+ kamerali yirik obyektlar va qonun talablariga mos loyihalar
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#0E1E42]/75">
            Zavod, sex, savdo majmuasi, nodavlat ta'lim va qurilish obyektlari uchun yagona dasturga jamlangan tizim va rahbariyatga tushunarli yozma smeta tayyorlaymiz.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#D9DADA] bg-[#F5F6F8] p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0E1E42] text-white">
                  <Buildings size={20} weight="bold" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#0E1E42]">
                    Barcha tizimlar yagona dasturda
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#0E1E42]/75">
                    Kuzatuv kameralari, NVR registratorlar, PoE tarmoq, domofon, turniket va Face ID kirish nazoratini birga loyihalab o'rnatamiz.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D9DADA] bg-[#F5F6F8] p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0E1E42] text-white">
                  <FileText size={20} weight="bold" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#0E1E42]">
                    Rahbariyat uchun aniq yozma smeta
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#0E1E42]/75">
                    Obyektga mas'ul xodim murojaat qilganda, direktor yoki ta'sischiga ko'rsatish uchun qulay tayyor tijorat taklifi va xotira hisobi beriladi.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#ariza"
                className="inline-flex whitespace-nowrap items-center gap-2 rounded-xl bg-[#9E1616] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B51B1B] active:scale-[0.98]"
              >
                Maslahat olish
                <ArrowRight size={16} weight="bold" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#D9DADA] bg-[#F5F6F8] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0E1E42]">
              <ShieldCheck size={20} weight="bold" className="text-[#9E1616]" />
              <span>Amaldagi me'yoriy talablar (rasmiy hujjatlar asosida)</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Obyekt turlari bo'yicha talablar">
              {COMPLIANCE_TABS.map((tab) => {
                const isActive = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(tab.id)}
                    className={`rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors active:scale-[0.98] ${
                      isActive
                        ? 'border-[#0E1E42] bg-[#0E1E42] text-white'
                        : 'border-[#D9DADA] bg-white text-[#0E1E42] hover:border-[#0E1E42]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="mt-6 rounded-2xl border border-[#D9DADA] bg-white p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9DADA] pb-4">
                  <span className="text-sm font-bold text-[#9E1616]">
                    {activeTab.document}
                  </span>
                  <span className="text-xs font-medium text-[#0E1E42]/65">
                    {activeTab.effectiveDate}
                  </span>
                </div>

                <div className="mt-4 space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#0E1E42]/65">
                      Hujjat talabi
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#0E1E42]">
                      {activeTab.requirement}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#9E1616]">
                      ENES Security Systems yechimi
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#0E1E42]/80">
                      {activeTab.nsSolution}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
