export function BrandStrip() {
  const brands = [
    {
      name: 'Hikvision',
      svg: (
        <svg viewBox="0 0 150 28" className="h-5 w-auto" role="img" aria-label="Hikvision">
          <text
            x="0"
            y="21"
            fill="currentColor"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="18"
            letterSpacing="0.06em"
          >
            HIKVISION
          </text>
        </svg>
      ),
    },
    {
      name: 'Dahua',
      svg: (
        <svg viewBox="0 0 120 28" className="h-5 w-auto" role="img" aria-label="Dahua">
          <text
            x="0"
            y="21"
            fill="currentColor"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="19"
            letterSpacing="0.04em"
          >
            dahua
          </text>
        </svg>
      ),
    },
    {
      name: 'TP-Link VIGI',
      svg: (
        <svg viewBox="0 0 165 28" className="h-5 w-auto" role="img" aria-label="TP-Link VIGI">
          <text
            x="0"
            y="21"
            fill="currentColor"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="17"
            letterSpacing="0.04em"
          >
            TP-LINK VIGI
          </text>
        </svg>
      ),
    },
    {
      name: 'Ezviz',
      svg: (
        <svg viewBox="0 0 105 28" className="h-5 w-auto" role="img" aria-label="Ezviz">
          <text
            x="0"
            y="21"
            fill="currentColor"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="19"
            letterSpacing="0.08em"
          >
            EZVIZ
          </text>
        </svg>
      ),
    },
    {
      name: 'Seetong',
      svg: (
        <svg viewBox="0 0 125 28" className="h-5 w-auto" role="img" aria-label="Seetong">
          <text
            x="0"
            y="21"
            fill="currentColor"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="18"
            letterSpacing="0.04em"
          >
            Seetong
          </text>
        </svg>
      ),
    },
  ];

  return (
    <section
      aria-label="Mavjud brendlar"
      className="border-y border-slate-200/80 bg-[#eef3f5]/70 py-8 dark:border-slate-800/80 dark:bg-[#111a20]"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {brands.map((brand) => (
          <div
            key={brand.name}
            className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            {brand.svg}
          </div>
        ))}
      </div>
    </section>
  );
}
