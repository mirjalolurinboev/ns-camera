import { useState, useEffect, type FormEvent } from 'react';
import { CheckCircle, Copy, Check, TelegramLogo, ArrowRight } from '@phosphor-icons/react';
import { CONTACTS } from '../data/siteData';
import type { SelectionSummary } from './OfferConfigurator';

interface LeadFormProps {
  selectedSummary: SelectionSummary | null;
  partnerPreset: boolean;
}

const REQUEST_TYPES = [
  'Uy yoki hovli (1-9 kamera)',
  "Do'kon, ofis yoki kichik biznes",
  'Yirik obyekt (10+ kamera)',
  "Usta / do'kon uchun optom hamkorlik",
  "Mavjud kamerani ta'mirlash / servis",
];

export function LeadForm({ selectedSummary, partnerPreset }: LeadFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [requestType, setRequestType] = useState(REQUEST_TYPES[0]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedText, setSubmittedText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (partnerPreset) {
      setRequestType(REQUEST_TYPES[3]);
      setNote("Optom narx-varaq (prays) va hamkorlik shartlari bo'yicha ma'lumot kerak.");
    }
  }, [partnerPreset]);

  useEffect(() => {
    if (!selectedSummary) return;
    if (selectedSummary.count.includes('10+')) {
      setRequestType(REQUEST_TYPES[2]);
    } else if (selectedSummary.place.includes("Do'kon")) {
      setRequestType(REQUEST_TYPES[1]);
    } else {
      setRequestType(REQUEST_TYPES[0]);
    }

    setNote(
      `Tanlov: ${selectedSummary.place}, ${selectedSummary.count}, ${selectedSummary.internet}. Tavsiya: ${selectedSummary.recommendation}.`
    );
  }, [selectedSummary]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const digits = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setError('Iltimos, ismingizni kiriting.');
      return;
    }

    if (digits.length < 9) {
      setError("Iltimos, bog'lanish uchun to'g'ri telefon raqamingizni kiriting.");
      return;
    }

    setError('');
    setSubmitting(true);

    const formattedMessage = [
      'ENES Security Systems - Yangi murojaat',
      `Ism: ${cleanName}`,
      `Telefon: ${phone.trim()}`,
      `Yo'nalish: ${requestType}`,
      note.trim() ? `Izoh: ${note.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const existing = JSON.parse(localStorage.getItem('ns-camera-leads') || '[]');
      existing.push({
        name: cleanName,
        phone: phone.trim(),
        requestType,
        note: note.trim(),
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('ns-camera-leads', JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }

    setTimeout(() => {
      setSubmitting(false);
      setSubmittedText(formattedMessage);
    }, 350);
  };

  const handleCopy = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="ariza"
      className="border-t border-white/15 bg-[#0E1E42] py-16 text-white sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Obyektingiz uchun aniq hisob-kitob oling
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#D9DADA]">
            Ma'lumotingizni qoldiring yoki rasmiy Telegram botimiz orqali yozing. Mutaxassis joy sharoitini aniqlashtirib, mos komplekt va aniq narxni aytadi.
          </p>

          <div className="mt-8 space-y-4 rounded-2xl border border-white/15 bg-[#0A1633] p-6">
            <div>
              <p className="text-xs font-semibold text-[#D9DADA]/75">
                Joylashuv
              </p>
              <p className="mt-1 text-base font-semibold text-white">
                {CONTACTS.location}
              </p>
            </div>

            <div className="border-t border-white/10 pt-4">
              <p className="text-xs font-semibold text-[#D9DADA]/75">
                Mijozlar uchun rasmiy Telegram bot
              </p>
              <a
                href={CONTACTS.botUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-2 text-base font-bold text-white hover:underline"
              >
                <TelegramLogo size={20} weight="fill" className="text-[#9E1616]" />
                {CONTACTS.botHandle}
              </a>
            </div>

            <div className="border-t border-white/10 pt-4">
              <p className="text-xs font-semibold text-[#D9DADA]/75">
                Kafolat va servis
              </p>
              <p className="mt-1 text-sm text-[#D9DADA]">
                Bajarilgan o'rnatish va servis ishlariga 3 oy servis kafolati. Uskuna kafolati model turiga qarab 1 oydan 1 yilgacha.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#D9DADA] bg-white p-6 text-[#0E1E42] sm:p-8 lg:col-span-7">
          {submittedText ? (
            <div className="space-y-5 py-4">
              <div className="flex items-start gap-3">
                <CheckCircle
                  size={28}
                  weight="fill"
                  className="shrink-0 text-[#9E1616]"
                />
                <div>
                  <h3 className="text-xl font-bold text-[#0E1E42]">
                    Murojaatingiz tayyorlandi
                  </h3>
                  <p className="mt-1 text-sm text-[#0E1E42]/75">
                    Quyidagi tayyor matnni nusxalab, rasmiy Telegram botimizga yuboring. Shunda so'rovingiz darhol mutaxassisga yetib boradi.
                  </p>
                </div>
              </div>

              <pre className="whitespace-pre-wrap rounded-xl border border-[#D9DADA] bg-[#F5F6F8] p-4 text-xs leading-relaxed text-[#0E1E42]">
                {submittedText}
              </pre>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`${CONTACTS.botUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex whitespace-nowrap items-center gap-2 rounded-xl bg-[#9E1616] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B51B1B]"
                >
                  <TelegramLogo size={18} weight="fill" />
                  Telegram botga o'tish
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex whitespace-nowrap items-center gap-2 rounded-xl border border-[#D9DADA] bg-white px-4 py-3 text-sm font-semibold text-[#0E1E42] transition-colors hover:border-[#0E1E42]"
                >
                  {copied ? <Check size={16} weight="bold" /> : <Copy size={16} weight="bold" />}
                  {copied ? 'Nusxa olindi' : 'Matnni nusxalash'}
                </button>

                <button
                  type="button"
                  onClick={() => setSubmittedText('')}
                  className="text-sm font-medium text-[#0E1E42]/70 hover:text-[#0E1E42]"
                >
                  Yangi ariza yozish
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="lead-name" className="text-sm font-semibold text-[#0E1E42]">
                    Ismingiz
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masalan: Akmaljon"
                    className="w-full rounded-xl border border-[#D9DADA] bg-[#F5F6F8] px-4 py-3 text-sm text-[#0E1E42] placeholder:text-[#0E1E42]/50 focus:border-[#0E1E42] focus:outline-none focus:ring-2 focus:ring-[#0E1E42]/15"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="lead-phone" className="text-sm font-semibold text-[#0E1E42]">
                    Telefon raqamingiz
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 ..."
                    className="w-full rounded-xl border border-[#D9DADA] bg-[#F5F6F8] px-4 py-3 text-sm text-[#0E1E42] placeholder:text-[#0E1E42]/50 focus:border-[#0E1E42] focus:outline-none focus:ring-2 focus:ring-[#0E1E42]/15"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="lead-type" className="text-sm font-semibold text-[#0E1E42]">
                  Murojaat yo'nalishi
                </label>
                <select
                  id="lead-type"
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value)}
                  className="w-full rounded-xl border border-[#D9DADA] bg-[#F5F6F8] px-4 py-3 text-sm text-[#0E1E42] focus:border-[#0E1E42] focus:outline-none focus:ring-2 focus:ring-[#0E1E42]/15"
                >
                  {REQUEST_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="lead-note" className="text-sm font-semibold text-[#0E1E42]">
                  Hudud va qisqa izoh (ixtiyoriy)
                </label>
                <textarea
                  id="lead-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Masalan: Chortoq tumani, Wi-Fi yo'q, 4 ta kamera kerak"
                  className="w-full rounded-xl border border-[#D9DADA] bg-[#F5F6F8] px-4 py-3 text-sm text-[#0E1E42] placeholder:text-[#0E1E42]/50 focus:border-[#0E1E42] focus:outline-none focus:ring-2 focus:ring-[#0E1E42]/15"
                />
                <p className="text-xs text-[#0E1E42]/65">
                  Hudud va internet holatini yozsangiz, mutaxassis darhol aniq variant bilan javob beradi.
                </p>
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-[#9E1616]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full whitespace-nowrap items-center justify-center gap-2 rounded-xl bg-[#9E1616] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#B51B1B] active:scale-[0.98] disabled:opacity-60"
              >
                {submitting ? 'Tayyorlanmoqda...' : 'Maslahat olish'}
                {!submitting && <ArrowRight size={18} weight="bold" />}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
