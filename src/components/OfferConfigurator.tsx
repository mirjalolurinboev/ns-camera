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

    if (count === 'four') {
      return {
        title: "Uy va kichik obyektlar uchun 3-4 kamerali komplekt",
        desc: "Hovli, darvoza yoki do'konni to'liq qamrab oluvchi to'plam. Ustalar o'rnatib, telefonga ulab beradi va 3 oylik servis kafolati rasmiylashtiriladi.",
        badge: 'Tayyor komplekt',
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
    <section id="tanlash" className="bg-[#0E1E42] py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#0A1633] p-7 text-white sm:p-9 lg:col-span-5">
          <div>
            <span className="inline-block rounded-lg bg-[#9E1616] px-3 py-1 text-xs font-semibold text-white">
              SHAFFOF HISOB-KITOB
            </span>

            <h2 className="mt-5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Obyektingizga mos tizim va oldindan aniq hisob
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#D9DADA]">
              Kamera turi, registrator, xotira diski va kabel hajmi obyektingiz sharoitiga qarab oldindan yozma kelishiladi.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Simli IP, Wi-Fi yoki 4G quyosh panelli komplekt yig'ish",
                "Ustalar tomonidan o'rnatish va telefonga ulab berish",
                "Qilingan montaj ishlariga 3 oylik servis kafolati",
                "Ish boshlanishidan oldin kelishilgan aniq summa",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#D9DADA]">
                  <CheckCircle
                    size={18}
                    weight="fill"
                    className="mt-0.5 shrink-0 text-[#9E1616]"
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
                place: 'Uy yoki biznes obyekti',
                count: 'Mutaxassis bilan aniqlanadi',
                internet: 'Mutaxassis bilan aniqlanadi',
                recommendation: "Obyektga mos komplekt va aniq yozma hisob",
              });
              document.getElementById('ariza')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-8 inline-flex w-full whitespace-nowrap items-center justify-center gap-2 rounded-xl bg-[#9E1616] px-5 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#B51B1B] active:scale-[0.98]"
          >
            Maslahat olish
            <ArrowRight size={18} weight="bold" />
          </button>
        </div>

        <div className="rounded-2xl border border-[#D9DADA] bg-white p-7 text-[#0E1E42] sm:p-9 lg:col-span-7">
          <h3 className="text-2xl font-bold tracking-tight text-[#0E1E42]">
            Obyektingizga mos yechimni tanlang
          </h3>
          <p className="mt-2 text-sm text-[#0E1E42]/75">
            3 ta shartni belgilang, sizga qaysi tizim to'g'ri kelishini darhol ko'rsatamiz.
          </p>

          <div className="mt-6 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#0E1E42]/70">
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
                      className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors active:scale-[0.98] ${
                        active
                          ? 'border-[#0E1E42] bg-[#0E1E42] text-white'
                          : 'border-[#D9DADA] bg-[#F5F6F8] text-[#0E1E42] hover:border-[#0E1E42]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#0E1E42]/70">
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
                      className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors active:scale-[0.98] ${
                        active
                          ? 'border-[#0E1E42] bg-[#0E1E42] text-white'
                          : 'border-[#D9DADA] bg-[#F5F6F8] text-[#0E1E42] hover:border-[#0E1E42]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#0E1E42]/70">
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
                      className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors active:scale-[0.98] ${
                        active
                          ? 'border-[#0E1E42] bg-[#0E1E42] text-white'
                          : 'border-[#D9DADA] bg-[#F5F6F8] text-[#0E1E42] hover:border-[#0E1E42]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-7 rounded-2xl border border-[#D9DADA] bg-[#F5F6F8] p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="max-w-lg">
                <span className="text-xs font-bold text-[#9E1616]">
                  {recommendation.badge}
                </span>
                <h4 className="mt-1 text-lg font-bold text-[#0E1E42]">
                  {recommendation.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#0E1E42]/75">
                  {recommendation.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={handleApply}
                className="inline-flex shrink-0 whitespace-nowrap items-center gap-2 rounded-xl bg-[#9E1616] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B51B1B] active:scale-[0.98]"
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
