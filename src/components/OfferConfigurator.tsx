import { useState, useMemo } from 'react';
import { CheckCircle, ArrowRight } from '@phosphor-icons/react';
import { PLACE_TYPES, CAMERA_COUNTS, INTERNET_OPTIONS } from '../data/siteData';

export interface SelectionSummary {
  place: string;
  count: string;
  internet: string;
  recommendation: string;
}

interface OfferConfiguratorProps {
  onSelectOffer: (summary: SelectionSummary) => void;
}

export function OfferConfigurator({ onSelectOffer }: OfferConfiguratorProps) {
  const [place, setPlace] = useState(PLACE_TYPES[0].id);
  const [count, setCount] = useState(CAMERA_COUNTS[1].id);
  const [internet, setInternet] = useState(INTERNET_OPTIONS[0].id);

  const recommendation = useMemo(() => {
    const placeLabel = PLACE_TYPES.find((p) => p.id === place)?.label ?? '';
    const countLabel = CAMERA_COUNTS.find((c) => c.id === count)?.label ?? '';
    const netLabel = INTERNET_OPTIONS.find((n) => n.id === internet)?.label ?? '';

    if (count === 'large') {
      return {
        title: "Yirik obyekt loyihasi va smeta (10+ kamera)",
        desc: "NVR registrator, PoE tarmoq kommutatorlari, katta hajmli HDD arxiv va rahbariyat uchun tayyor yozma smeta tayyorlanadi.",
        badge: 'Individual loyiha',
      };
    }

    if (internet === 'no-wifi' || place === 'farm') {
      return {
        title: 'SIM-kartali (4G) yoki quyosh panelli komplekt',
        desc: "Wi-Fi va kabel talab qilmaydi. Mobil aloqa orqali telefoningizga ulanadi, SD kartaga uzluksiz yozib boradi.",
        badge: 'Internetsiz yechim',
      };
    }

    if (count === 'promo4') {
      return {
        title: "4 talik tayyor aksiya komplekti ($219, o'rnatish bilan)",
        desc: "Uy va do'konlar uchun tayyor to'plam. Ustalar o'rnatib, telefonga ulab beradi va 3 oylik servis kafolati rasmiylashtiriladi.",
        badge: 'Aksiya taklifi',
      };
    }

    if (place === 'shop') {
      return {
        title: "Do'kon va ofis uchun ovozli IP tizim",
        desc: "Kassa va savdo zalini ovoz bilan yozib oluvchi kameralar va yagona ilovada masofadan ko'rish sozlamasi.",
        badge: 'Biznes nazorati',
      };
    }

    return {
      title: `${placeLabel} uchun moslashtirilgan kameralar`,
      desc: `${countLabel} va "${netLabel}" sharoitiga mos kamera modeli, xotira hajmi va o'rnatish hisobi chiqariladi.`,
      badge: 'Mos yechim',
    };
  }, [place, count, internet]);

  const handleApply = () => {
    const placeLabel = PLACE_TYPES.find((p) => p.id === place)?.label ?? place;
    const countLabel = CAMERA_COUNTS.find((c) => c.id === count)?.label ?? count;
    const netLabel = INTERNET_OPTIONS.find((n) => n.id === internet)?.label ?? internet;

    onSelectOffer({
      place: placeLabel,
      count: countLabel,
      internet: netLabel,
      recommendation: recommendation.title,
    });

    const target = document.getElementById('ariza');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="aksiya" className="border-y border-slate-200/80 bg-[#eef3f5]/60 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-[#10181d]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="flex flex-col justify-between rounded-2xl border border-[#0f766e]/25 bg-white p-7 sm:p-9 lg:col-span-5 dark:border-[#14b8a6]/30 dark:bg-[#131d24]">
          <div>
            <span className="inline-block rounded-lg bg-[#0f766e]/10 px-3 py-1 font-mono text-xs font-semibold text-[#0f766e] dark:bg-[#14b8a6]/15 dark:text-[#14b8a6]">
              DOIMIY AKSIYA
            </span>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-mono text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                $219
              </span>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                o'rnatish xizmati bilan
              </span>
            </div>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4 talik tayyor kamera komplekti
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Uy, hovli va kichik do'konlar uchun aniq belgilangan narx. Aniq kamera tarkibi obyekt sharoitiga qarab mutaxassis bilan oldindan kelishiladi.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                '4 ta kuzatuv kamerasi va yozib olish jamlanmasi',
                "Ustalar tomonidan o'rnatish va telefonga ulab berish",
                "Qilingan montaj ishlariga 3 oylik servis kafolati",
                "Ish boshlanishidan oldin kelishilgan aniq summa",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                  <CheckCircle
                    size={18}
                    weight="fill"
                    className="mt-0.5 shrink-0 text-[#0f766e] dark:text-[#14b8a6]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => {
              onSelectOffer({
                place: 'Uy yoki do\'kon',
                count: '4 talik aksiya ($219)',
                internet: 'Mutaxassis bilan aniqlanadi',
                recommendation: "4 talik komplekt - $219 (o'rnatish bilan)",
              });
              document.getElementById('ariza')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-8 inline-flex w-full whitespace-nowrap items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-5 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#115e59] active:scale-[0.98] dark:bg-[#14b8a6] dark:text-[#0c1317] dark:hover:bg-[#2dd4bf]"
          >
            Maslahat olish
            <ArrowRight size={18} weight="bold" />
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-9 lg:col-span-7 dark:border-slate-800 dark:bg-[#131d24]">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Obyektingizga mos yechimni tanlang
          </h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            3 ta shartni belgilang, sizga qaysi tizim to'g'ri kelishini darhol ko'rsatamiz.
          </p>

          <div className="mt-6 space-y-6">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                1. Joy turi
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {PLACE_TYPES.map((item) => {
                  const active = place === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPlace(item.id)}
                      className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-all active:scale-[0.98] ${
                        active
                          ? 'border-[#0f766e] bg-[#0f766e] text-white dark:border-[#14b8a6] dark:bg-[#14b8a6] dark:text-[#0c1317]'
                          : 'border-slate-200 bg-[#f8fafb] text-slate-700 hover:border-[#0f766e]/50 dark:border-slate-700 dark:bg-[#0c1317] dark:text-slate-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                2. Taxminiy kamera soni
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {CAMERA_COUNTS.map((item) => {
                  const active = count === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCount(item.id)}
                      className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-all active:scale-[0.98] ${
                        active
                          ? 'border-[#0f766e] bg-[#0f766e] text-white dark:border-[#14b8a6] dark:bg-[#14b8a6] dark:text-[#0c1317]'
                          : 'border-slate-200 bg-[#f8fafb] text-slate-700 hover:border-[#0f766e]/50 dark:border-slate-700 dark:bg-[#0c1317] dark:text-slate-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                3. Internet sharoiti
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {INTERNET_OPTIONS.map((item) => {
                  const active = internet === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setInternet(item.id)}
                      className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-all active:scale-[0.98] ${
                        active
                          ? 'border-[#0f766e] bg-[#0f766e] text-white dark:border-[#14b8a6] dark:bg-[#14b8a6] dark:text-[#0c1317]'
                          : 'border-slate-200 bg-[#f8fafb] text-slate-700 hover:border-[#0f766e]/50 dark:border-slate-700 dark:bg-[#0c1317] dark:text-slate-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-7 rounded-2xl border border-slate-200 bg-[#f8fafb] p-5 dark:border-slate-800 dark:bg-[#0c1317]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="max-w-lg">
                <span className="font-mono text-xs font-semibold text-[#0f766e] dark:text-[#14b8a6]">
                  {recommendation.badge}
                </span>
                <h4 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                  {recommendation.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {recommendation.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={handleApply}
                className="inline-flex shrink-0 whitespace-nowrap items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.98] dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                Maslahat olish
                <ArrowRight size={16} weight="bold" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
