import Reveal from './Reveal'

export default function TechCategories() {
  const categories = [
    {
      id: 'core-web',
      number: '01',
      category: 'Core Web Technologies',
      techs: ['HTML5', 'CSS3'],
      headline: 'Fondasi Semantik & Styling Terstandarisasi',
      description:
        'Pondasi utama dalam penyusunan markup semantik yang aksesibel bagi mesin pencari (SEO) dan teknologi bantu, dipadukan dengan arsitektur CSS modern (Flexbox, Grid, CSS Variables) untuk tata letak yang presisi.',
      badges: ['Semantic HTML5', 'CSS3 Modern', 'Flexbox & Grid', 'Responsive Layout', 'WCAG AA Standards'],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#2D1B69]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
    },
    {
      id: 'language',
      number: '02',
      category: 'Language',
      techs: ['JavaScript (ES6+)'],
      headline: 'Logika Pemrograman Dinamis & Interaktif Modern',
      description:
        'Bahasa pemrograman inti untuk mengolah logika antarmuka, komunikasi API asinkron (Async/Await, Fetch API), manipulasi DOM secara efisien, serta arsitektur kode modular berbasis ES Modules.',
      badges: ['JavaScript ES6+', 'Async / Await', 'REST API Fetch', 'DOM Manipulation', 'ES Modules'],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#2D1B69]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
    },
    {
      id: 'css-framework',
      number: '03',
      category: 'CSS Framework',
      techs: ['Tailwind CSS'],
      headline: 'Pengembangan Antarmuka Kilat Berbasis Utilitas',
      description:
        'Pemanfaatan Utility-First CSS untuk membangun desain kustom yang konsisten dan responsif langsung pada file markup. Mengoptimalkan performa bundel melalui purge CSS dan integrasi CSS Custom Properties yang rapi.',
      badges: ['Tailwind v4 / v3', 'Utility-First', 'Custom Design System', 'Responsive Breakpoints', 'Zero Runtime Overhead'],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#2D1B69]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
    },
    {
      id: 'framework',
      number: '04',
      category: 'Framework & Library',
      techs: ['React.js', 'Next.js', 'Vue.js'],
      headline: 'Arsitektur Komponen Reaktif & Server Rendering',
      description:
        'Pengembangan aplikasi web modern menggunakan React.js dan Next.js (SSR/SSG) untuk performa muat kilat dan SEO-friendly, dipadukan dengan Vue.js untuk efisiensi komponen modular.',
      badges: ['React.js (v18/19)', 'Next.js (SSR / SSG)', 'Vue.js (v3)', 'Custom Hooks', 'Modular Architecture'],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#2D1B69]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
  ]

  return (
    <div className="w-full pt-6 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal className="flex flex-col items-start mb-8">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2D1B69] mb-2 px-3.5 py-1 rounded-full bg-white/70 backdrop-blur-md border border-white/80 shadow-2xs">
            Pengelompokan Keahlian
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
            Kategori Tech Stack & Spesialisasi
          </h3>
          <p className="text-sm sm:text-base text-[#475569] mt-2 max-w-[65ch]">
            Peta kapabilitas teknis yang dikelompokkan secara terstruktur berdasarkan peran dan fungsinya dalam pengembangan antarmuka web modern.
          </p>
        </Reveal>

        {/* Categorized Grid - Frosted Glass Aesthetics matching reference */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((item, index) => (
            <Reveal
              as="article"
              key={item.id}
              delay={index * 90}
              className="p-7 rounded-3xl bg-white/60 backdrop-blur-md border border-white/80 hover-lift flex flex-col justify-between shadow-xs hover:bg-white/80 transition-all duration-200"
            >
              <div>
                {/* Header row: Number, Category Title & Icon */}
                <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-[#2D1B69]/10">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-white text-[#2D1B69] border border-white/90 shadow-2xs">
                      {item.number}
                    </span>
                    <h4 className="text-lg font-bold text-[#0F172A] tracking-tight">
                      {item.category}
                    </h4>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-white/80 border border-white/90 flex items-center justify-center shadow-2xs">
                    {item.icon}
                  </div>
                </div>

                {/* Main Tech Highlights */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {item.techs.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-[#2D1B69]/8 text-[#2D1B69] border border-[#2D1B69]/15"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Headline & Description */}
                <h5 className="text-base font-bold text-[#0F172A] mb-2">
                  {item.headline}
                </h5>
                <p className="text-sm text-[#475569] leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Feature Badges */}
              <div className="pt-4 border-t border-[#2D1B69]/10">
                <p className="text-xs font-mono uppercase tracking-wider text-[#64748B] mb-2 font-semibold">
                  Ruang Lingkup Keahlian:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.badges.map((badge, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded-md bg-white/80 text-[#2D1B69] border border-white/90 font-mono shadow-2xs"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </div>
  )
}
