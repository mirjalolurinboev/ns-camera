import { Warehouse, TelegramLogo, Package } from '@phosphor-icons/react';

interface InstallerPartnerProps {
  onPartnerClick: () => void;
}

export function InstallerPartner({ onPartnerClick }: InstallerPartnerProps) {
  return (
    <section
      id="ustalarga"
      className="border-y border-slate-200/80 bg-[#eef3f5]/60 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-[#10181d]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white lg:col-span-6 dark:border-slate-800 dark:bg-[#131d24]">
          <img
            src="./images/warehouse-b2b.jpg"
            alt="Namangandagi kuzatuv kameralari va tarmoq uskunalari ombori"
            className="aspect-[16/10] w-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="lg:col-span-6">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Kamerachi ustalar va do'konlar uchun ulgurji hamkorlik
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Namangandagi omborimizdan obyektlaringiz va do'koningiz uchun kerakli barcha uskunalarni bir joydan komplekt qilib oling.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#131d24]">
              <Package size={22} weight="bold" className="text-[#0f766e] dark:text-[#14b8a6]" />
              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-slate-100">
                To'liq assortiment omborda
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Simli, Wi-Fi va 4G kameralar, 8-64 kanalli NVR, HDD disklar, PoE svitchlar, kabel, domofon va turniketlar.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#131d24]">
              <Warehouse size={22} weight="bold" className="text-[#0f766e] dark:text-[#14b8a6]" />
              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-slate-100">
                Shaffof yozma hisob-kitob
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Har bir hamkor usta uchun alohida Telegram ishchi guruhi va yopiq optom kanal orqali yangilangan prayslar beriladi.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#ariza"
              onClick={onPartnerClick}
              className="inline-flex whitespace-nowrap items-center gap-2 rounded-xl bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#115e59] active:scale-[0.98] dark:bg-[#14b8a6] dark:text-[#0c1317] dark:hover:bg-[#2dd4bf]"
            >
              <TelegramLogo size={18} weight="fill" />
              Maslahat olish
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
