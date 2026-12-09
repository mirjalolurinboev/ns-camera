import { motion, useReducedMotion } from 'motion/react';
import { WifiSlash, HouseLine, Storefront, Wrench } from '@phosphor-icons/react';

export function PainBento() {
  const reduce = useReducedMotion();

  return (
    <section id="yechimlar" className="bg-white py-16 text-[#0E1E42] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#0E1E42] sm:text-4xl">
            Qaysi holat sizga tanish?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#0E1E42]/75">
            Har bir obyekt sharoiti turlicha. Internet, elektr ta'minoti va kuzatuv maqsadiga qarab mos tizim tanlab beramiz.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          <motion.article
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-2xl border border-[#D9DADA] bg-[#F5F6F8] md:col-span-7"
          >
            <div className="grid h-full grid-cols-1 sm:grid-cols-2">
              <div className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#9E1616] text-white">
                    <WifiSlash size={22} weight="bold" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-[#0E1E42]">
                    Joyingizda Wi-Fi yoki elektr toki yo'qmi?
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#0E1E42]/75">
                    Dala, molxona, baliqxona va qurilish uchastkalari uchun SIM-kartali (4G) va quyosh panelli kameralar kabel tortmasdan ishlaydi.
                  </p>
                </div>
              </div>
              <div className="min-h-[220px]">
                <img
                  src="./images/solar-4g.jpg"
                  alt="Quyosh panelli 4G kuzatuv kamerasi dalada ustunga o'rnatilgan"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.article>

          <motion.article
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-[#D9DADA] bg-white p-6 sm:p-7 md:col-span-5"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E1E42] text-white">
                <HouseLine size={22} weight="bold" />
              </span>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-[#0E1E42]">
                Uyda yo'q paytingiz hovli qarovsiz qoladimi?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#0E1E42]/75">
                Darvoza, hovli va ko'cha tomonni istalgan vaqtda telefondan ko'rib turing. Safar va ish vaqtida xavfni kamaytirishga yordam beradi.
              </p>
            </div>
          </motion.article>

          <motion.article
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-[#D9DADA] bg-white p-6 sm:p-7 md:col-span-5"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E1E42] text-white">
                <Storefront size={22} weight="bold" />
              </span>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-[#0E1E42]">
                Do'kon, kassa va xodimlar intizomini nazorat qilish
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#0E1E42]/75">
                Ovoz yozuvchi va tiniq tasvirli kameralar kassa oldidagi hisob-kitob hamda savdo jarayonini tartibda saqlash imkonini beradi.
              </p>
            </div>
          </motion.article>

          <motion.article
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-[#0E1E42] bg-[#0E1E42] p-6 text-white sm:p-7 md:col-span-7"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#9E1616] text-white">
                <Wrench size={22} weight="bold" />
              </span>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-white">
                Oldingi kamerangiz xira ko'rsatadimi yoki ustasi qaytib kelmayaptimi?
              </h3>
              <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-[#D9DADA]">
                Buzilgan tizimni tekshirib beramiz, qotayotgan Wi-Fi ulanishni kabelga o'tkazamiz va yangi qilingan montaj ishiga 3 oylik servis kafolati beramiz.
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
