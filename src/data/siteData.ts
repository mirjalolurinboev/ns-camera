export const CONTACTS = {
  brand: 'NS Camera',
  location: "Namangan shahri (do'kon va ombor)",
  botHandle: '@nscamera_uz_bot',
  botUrl: 'https://t.me/nscamera_uz_bot',
  instagramHandle: '@ns.camera.namangan',
  instagramUrl: 'https://instagram.com/ns.camera.namangan',
  telegramChannelUrl: 'https://t.me/nskamera',
  telegramChannelLabel: 'NS Camera Namangan',
} as const;

export const NAV_LINKS = [
  { label: 'Yechimlar', href: '#yechimlar' },
  { label: '4 talik aksiya', href: '#aksiya' },
  { label: 'Yirik obyektlar', href: '#yirik-obyektlar' },
  { label: 'Ustalarga', href: '#ustalarga' },
  { label: 'Savollar', href: '#savollar' },
] as const;

export interface ComplianceTab {
  id: string;
  label: string;
  document: string;
  effectiveDate: string;
  requirement: string;
  nsSolution: string;
}

export const COMPLIANCE_TABS: ComplianceTab[] = [
  {
    id: 'talim',
    label: "Bog'cha va maktablar",
    document: 'VM No.271, 21.05.2026',
    effectiveDate: '01.07.2026 dan amalda',
    requirement:
      "Ichki va tashqi ovoz yozuvchi kameralar, ota-onalarga onlayn ko'rsatish imkoniyati va kamida 6 oylik video arxiv talab qilinadi.",
    nsSolution:
      "Ovoz yozuvchi IP kameralar, 6 oylik arxivga mos sig'imli NVR va HDD disklari hamda uzoqdan ulanish sozlamasi bitta loyihada tayyorlanadi.",
  },
  {
    id: 'turarjoy',
    label: "Ko'p qavatli uylar",
    document: 'PQ-48, 05.02.2026, 11-band',
    effectiveDate: '01.05.2026 dan amalda',
    requirement:
      'Podyezd, lift va tutash hududga kuzatuv kamerasi, kirish eshigiga esa domofon tizimi loyihaga kiritilishi shart.',
    nsSolution:
      "Quruvchi va pudratchilar uchun podyezd, perimetr kameralari, IP domofon va tarmoq kommutatorlari yagona smetada jamlanadi.",
  },
  {
    id: 'lift',
    label: 'Lift va boshqaruv',
    document: 'Qurilish vazirligi, 14.08.2026 / No.3824',
    effectiveDate: '16.11.2026 dan va amalda',
    requirement:
      'Lift kabinasida kuzatuv kamerasi va ikki tomonlama aloqa bo\'lishi, uy boshqaruvchilari esa kamera va domofonni doim soz saqlashi lozim.',
    nsSolution:
      "Lift uchun maxsus kabel va aloqa yechimlari, mavjud domofon hamda kameralarga servis xizmati ko'rsatiladi.",
  },
  {
    id: 'bozor',
    label: 'Bozor va mehmonxona',
    document: 'VM No.791 (2024-11) / Turizm 2022',
    effectiveDate: 'Amaldagi talab',
    requirement:
      "300 dan ortiq savdo nuqtali bozorlarda kamera, signalizatsiya va xavotir tugmasi, mehmonxonalarda esa 'Xavfsiz turizm' tizimiga mos ulanish talab etiladi.",
    nsSolution:
      "Keng hududli optik tolali va PoE tarmoqlar, yuqori aniqlikdagi kameralar va kirish nazorati uskunalari yetkazib beriladi.",
  },
];

export interface ConfigOption {
  id: string;
  label: string;
}

export const PLACE_TYPES: ConfigOption[] = [
  { id: 'home', label: 'Uy va hovli' },
  { id: 'shop', label: "Do'kon va ofis" },
  { id: 'farm', label: 'Dala, ferma va uchastka' },
];

export const CAMERA_COUNTS: ConfigOption[] = [
  { id: 'small', label: '1-2 ta kamera' },
  { id: 'promo4', label: '4 talik aksiya ($219)' },
  { id: 'mid', label: '5-9 ta kamera' },
  { id: 'large', label: '10+ yirik obyekt' },
];

export const INTERNET_OPTIONS: ConfigOption[] = [
  { id: 'wifi', label: 'Wi-Fi / kabel bor' },
  { id: 'no-wifi', label: "Wi-Fi yo'q (4G SIM-karta)" },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Uyda yoki dalada Wi-Fi yo'q bo'lsa ham kamera ishlaydimi?",
    answer:
      "Ha. Internet yoki kabel yetib bormagan hovli, qurilish maydoni, molxona va dalalar uchun SIM-kartali (4G) modellarimiz bor. Ular mobil aloqa orqali telefoningizga tasvir uzatadi va xotira kartasiga yozib boradi.",
  },
  {
    question: "Elektr toki o'chib qolsa kamera yozishdan to'xtab qolmaydimi?",
    answer:
      "Elektr uzilishi tez-tez uchraydigan joylar uchun quyosh panelli va ichki akkumulyatorli kameralar, shuningdek registratorli tizimlar uchun zaxira quvvat (UPS) yechimlarini taklif qilamiz.",
  },
  {
    question: "$219 lik 4 talik aksiya narxi usta borgandan keyin o'zgarib ketmaydimi?",
    answer:
      "Yo'q, standart 4 talik aksiya narxi o'rnatish xizmati bilan $219 etib belgilangan. Obyektingizda qo'shimcha uzunlikdagi kabel, maxsus quti yoki boshqa talablar chiqsa, bu ish boshlanishidan oldin kelishiladi va yozma tarzda aytiladi.",
  },
  {
    question: "Kafolat necha oy va kamera buzilsa kim kelib tuzatadi?",
    answer:
      "Bajarilgan o'rnatish va servis ishlariga 3 oy servis kafolati beriladi. Uskunalarning mahsulot kafolati esa model va tovar turiga qarab 1 oydan 1 yilgacha bo'ladi. Namanganda o'z do'konimiz, omborimiz va servis ustalarimiz bor.",
  },
  {
    question: "Namangan shahridan tashqari tumanlarga ham borib o'rnatasizlarmi?",
    answer:
      "Ha. Namangan shahri va barcha tumanlarda o'rnatish hamda servis xizmati ko'rsatiladi. Arizangizda hududingizni yozsangiz, mutaxassis borish vaqtini kelishib beradi.",
  },
  {
    question: "Video yozuvlar xotirada necha kun saqlanadi?",
    answer:
      "Arxiv muddati kameralar soni va o'rnatilgan xotira diski (HDD yoki SD karta) sig'imiga bog'liq. Oddiy uy uchun bir necha haftalik yozuvdan tortib, bog'cha va maktablar uchun talab qilinadigan 6 oylik arxivgacha hisoblab beriladi.",
  },
];
