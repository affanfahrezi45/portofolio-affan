const CATEGORIES = [
  {
    number: '01',
    category: 'Core Web',
    techs: ['HTML5', 'CSS3'],
    headline: 'Markup semantik & tata letak presisi',
    description:
      'Struktur HTML yang ramah pembaca layar dan SEO, dipadukan CSS modern (Flexbox, Grid, Custom Properties) untuk tata letak responsif.',
    scope: 'Semantic HTML5 • Flexbox & Grid • Responsive Layout • WCAG AA',
  },
  {
    number: '02',
    category: 'Language',
    techs: ['JavaScript (ES6+)'],
    headline: 'Logika antarmuka & komunikasi API',
    description:
      'Pengolahan state, manipulasi DOM, komunikasi data asinkron (Fetch / Async-Await), serta struktur kode modular berbasis ES Modules.',
    scope: 'ES6+ • Async / Await • REST API • ES Modules',
  },
  {
    number: '03',
    category: 'Styling',
    techs: ['Tailwind CSS'],
    headline: 'Sistem desain cepat berbasis utilitas',
    description:
      'Membangun antarmuka kustom yang konsisten langsung di markup dengan bundle CSS yang tetap ringan di produksi.',
    scope: 'Tailwind v3 / v4 • Design Tokens • Responsive Breakpoints',
  },
  {
    number: '04',
    category: 'Frameworks',
    techs: ['React.js', 'Next.js', 'Vue.js'],
    headline: 'Arsitektur komponen reaktif & SSR',
    description:
      'Pengembangan aplikasi web modern dengan React dan Next.js (SSR/SSG) untuk muat halaman cepat, serta Vue.js untuk komponen modular.',
    scope: 'React 19 • Next.js SSR/SSG • Vue 3 • Custom Hooks',
  },
]

export default function TechCategories() {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16">
      <div className="divide-y divide-[#FAD7BD]/75 border-b border-[#FAD7BD]/75">
        {CATEGORIES.map((item) => (
          <article
            key={item.number}
            className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-baseline group"
          >
            <div className="lg:col-span-4 flex items-baseline gap-4">
              <span className="font-mono-label text-xs text-[#E06D44] shrink-0">
                {item.number}
              </span>
              <div>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#3A1F1D]">
                  {item.category}
                </h3>
                <p className="font-mono-label text-xs text-[#3A1F1D]/60 mt-1">
                  {item.techs.join(' · ')}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h4 className="text-base sm:text-lg font-semibold text-[#3A1F1D] mb-2">
                {item.headline}
              </h4>
              <p className="text-sm sm:text-base text-[#3A1F1D]/75 leading-relaxed max-w-[62ch] mb-3">
                {item.description}
              </p>
              <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#3A1F1D]/60">
                {item.scope}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
