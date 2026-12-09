import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { CaretDown } from '@phosphor-icons/react';
import { FAQ_ITEMS } from '../data/siteData';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section id="savollar" className="bg-white py-16 text-[#0E1E42] sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-left sm:text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#0E1E42] sm:text-4xl">
            Ko'p beriladigan savollar
          </h2>
          <p className="mt-3 text-base text-[#0E1E42]/75">
            Kamera tanlash, o'rnatish, kafolat va ishlash shartlari bo'yicha eng muhim javoblar.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#D9DADA] bg-[#F5F6F8]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/60"
                >
                  <span className="text-base font-semibold text-[#0E1E42]">
                    {item.question}
                  </span>
                  <CaretDown
                    size={18}
                    weight="bold"
                    className={`shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#9E1616]' : 'text-[#0E1E42]/60'
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduce ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={reduce ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="border-t border-[#D9DADA] bg-white px-6 pb-5 pt-3.5 text-sm leading-relaxed text-[#0E1E42]/80">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
