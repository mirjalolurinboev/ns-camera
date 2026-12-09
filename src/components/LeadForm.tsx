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
  "4 talik aksiya komplekti ($219)",
  "Do'kon, ofis yoki kichik biznes",
  'Yirik obyekt (10+ kamera)',
  'Usta / do\'kon uchun optom hamkorlik',
  "Mavjud kamerani ta'mirlash / servis",
];

export function LeadForm({ selectedSummary, partnerPreset }: LeadFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [requestType, setRequestType] = useState(REQUEST_TYPES[1]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedText, setSubmittedText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (partnerPreset) {
      setRequestType(REQUEST_TYPES[4]);
      setNote("Optom narx-varaq (prays) va hamkorlik shartlari bo'yicha ma'lumot kerak.");
    }
  }, [partnerPreset]);

  useEffect(() => {
    if (!selectedSummary) return;
    if (selectedSummary.count.includes('10+')) {
      setRequestType(REQUEST_TYPES[3]);
    } else if (selectedSummary.count.includes('4 talik')) {
      setRequestType(REQUEST_TYPES[1]);
    } else if (selectedSummary.place.includes("Do'kon")) {
      setRequestType(REQUEST_TYPES[2]);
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
      'NS Camera - Yangi murojaat',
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
      className="border-t border-slate-200/80 bg-[#eef3f5]/70 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-[#10181d]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Obyektingiz uchun aniq hisob-kitob oling
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Ma'lumotingizni qoldiring yoki rasmiy Telegram botimiz orqali yozing. Mutaxassis joy sharoitini aniqlashtirib, mos komplekt va aniq narxni aytadi.
          </p>

          <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#131d24]">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Joylashuv
              </p>
              <p className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                {CONTACTS.location}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Mijozlar uchun rasmiy Telegram bot
              </p>
              <a
                href={CONTACTS.botUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-2 font-mono text-base font-bold text-[#0f766e] hover:underline dark:text-[#14b8a6]"
              >
                <TelegramLogo size={20} weight="fill" />
                {CONTACTS.botHandle}
              </a>
            </div>

            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Kafolat va servis
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Bajarilgan o'rnatish va servis ishlariga 3 oy servis kafolati. Uskuna kafolati model turiga qarab 1 oydan 1 yilgacha.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#131d24]">
          {submittedText ? (
            <div className="space-y-5 py-4">
              <div className="flex items-start gap-3">
                <CheckCircle
                  size={28}
                  weight="fill"
                  className="shrink-0 text-[#0f766e] dark:text-[#14b8a6]"
                />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                    Murojaatingiz tayyorlandi
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Quyidagi tayyor matnni nusxalab, rasmiy Telegram botimizga yuboring. Shunda so'rovingiz darhol mutaxassisga yetib boradi.
                  </p>
                </div>
              </div>

              <pre className="whitespace-pre-wrap rounded-xl border border-slate-200 bg-[#f8fafb] p-4 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-[#0c1317] dark:text-slate-200">
                {submittedText}
              </pre>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`${CONTACTS.botUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex whitespace-nowrap items-center gap-2 rounded-xl bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#115e59] dark:bg-[#14b8a6] dark:text-[#0c1317] dark:hover:bg-[#2dd4bf]"
                >
                  <TelegramLogo size={18} weight="fill" />
                  Telegram botga o'tish
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex whitespace-nowrap items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#0f766e] dark:border-slate-700 dark:bg-[#0c1317] dark:text-slate-100"
                >
                  {copied ? <Check size={16} weight="bold" /> : <Copy size={16} weight="bold" />}
                  {copied ? 'Nusxa olindi' : 'Matnni nusxalash'}
                </button>

                <button
                  type="button"
                  onClick={() => setSubmittedText('')}
                  className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                >
                  Yangi ariza yozish
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="lead-name" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Ismingiz
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masalan: Akmaljon"
                    className="w-full rounded-xl border border-slate-300 bg-[#f8fafb] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-[#0f766e]/20 dark:border-slate-700 dark:bg-[#0c1317] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-[#14b8a6] dark:focus:ring-[#14b8a6]/25"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="lead-phone" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Telefon raqamingiz
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 ..."
                    className="w-full rounded-xl border border-slate-300 bg-[#f8fafb] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-[#0f766e]/20 dark:border-slate-700 dark:bg-[#0c1317] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-[#14b8a6] dark:focus:ring-[#14b8a6]/25"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="lead-type" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Murojaat yo'nalishi
                </label>
                <select
                  id="lead-type"
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-[#f8fafb] px-4 py-3 text-sm text-slate-900 focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-[#0f766e]/20 dark:border-slate-700 dark:bg-[#0c1317] dark:text-slate-100 dark:focus:border-[#14b8a6] dark:focus:ring-[#14b8a6]/25"
                >
                  {REQUEST_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="lead-note" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Hudud va qisqa izoh (ixtiyoriy)
                </label>
                <textarea
                  id="lead-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Masalan: Chortoq tumani, Wi-Fi yo'q, 4 ta kamera kerak"
                  className="w-full rounded-xl border border-slate-300 bg-[#f8fafb] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-[#0f766e]/20 dark:border-slate-700 dark:bg-[#0c1317] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-[#14b8a6] dark:focus:ring-[#14b8a6]/25"
                />
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Hudud va internet holatini yozsangiz, mutaxassis darhol aniq variant bilan javob beradi.
                </p>
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full whitespace-nowrap items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#115e59] active:scale-[0.98] disabled:opacity-60 dark:bg-[#14b8a6] dark:text-[#0c1317] dark:hover:bg-[#2dd4bf]"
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
