import { Warehouse, TelegramLogo, Package } from '@phosphor-icons/react';
import { BrandPattern } from './BrandPattern';

interface InstallerPartnerProps {
  onPartnerClick: () => void;
}

export function InstallerPartner({ onPartnerClick }: InstallerPartnerProps) {
  return (
    <section
      id="ustalarga"
      className="relative overflow-hidden bg-[#0E1E42] py-16 text-white sm:py-24"
    >
      <BrandPattern
        tone="on-navy"
        className="absolute left-0 top-0 hidden h-full w-32 opacity-[0.06] lg:block"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0A1633] lg:col-span-6">
          <img
            src="./images/warehouse-b2b.jpg"
            alt="Namangandagi kuzatuv kameralari va tarmoq uskunalari ombori"
            className="aspect-[16/10] w-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="lg:col-span-6">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Kamerachi ustalar va do'konlar uchun ulgurji hamkorlik
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#D9DADA]">
            Namangandagi omborimizdan obyektlaringiz va do'koningiz uchun kerakli barcha uskunalarni bir joydan komplekt qilib oling.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-[#0A1633] p-5">
              <Package size={22} weight="bold" className="text-[#9E1616]" />
              <h3 className="mt-3 text-base font-bold text-white">
                To'liq assortiment omborda
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#D9DADA]">
                Simli, Wi-Fi va 4G kameralar, 8-64 kanalli NVR, HDD disklar, PoE svitchlar, kabel, domofon va turniketlar.
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-[#0A1633] p-5">
              <Warehouse size={22} weight="bold" className="text-[#9E1616]" />
              <h3 className="mt-3 text-base font-bold text-white">
                Shaffof yozma hisob-kitob
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#D9DADA]">
                Har bir hamkor usta uchun alohida Telegram ishchi guruhi va yopiq optom kanal orqali yangilangan prayslar beriladi.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#ariza"
              onClick={onPartnerClick}
              className="inline-flex whitespace-nowrap items-center gap-2 rounded-xl bg-[#9E1616] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B51B1B] active:scale-[0.98]"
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
