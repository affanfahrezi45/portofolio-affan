import Reveal from './Reveal'

const FOCUS_STACK = [
  {
    name: 'React',
    icon: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(30 16 16)" stroke="#0284C7" strokeWidth="1.8" />
        <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(90 16 16)" stroke="#0284C7" strokeWidth="1.8" />
        <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(150 16 16)" stroke="#0284C7" strokeWidth="1.8" />
        <circle cx="16" cy="16" r="2.2" fill="#0284C7" />
      </svg>
    ),
    desc: 'Membangun komponen UI yang modular dan mengelola state agar antarmuka tetap interaktif.',
  },
  {
    name: 'Vue.js',
    icon: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M2.667 4.667L16 27.733 29.333 4.667h-5.066L16 19.2 7.733 4.667H2.667z" fill="#42B883" />
        <path d="M7.733 4.667L16 19.2l8.267-14.533h-4.8L16 11.2l-3.467-6.533H7.733z" fill="#35495E" />
      </svg>
    ),
    desc: 'Menyusun komponen antarmuka reaktif dengan sintaks template dan Composition API yang ringkas.',
  },
  {
    name: 'Tailwind',
    icon: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M8 12.8c1.333-2.667 3.333-4 6-4 3.333 0 5.333 2 6 6 .667 4 2.667 6 6 6-1.333 2.667-3.333 4-6 4-3.333 0-5.333-2-6-6-.667-4-2.667-6-6-6zm-8 8c1.333-2.667 3.333-4 6-4 3.333 0 5.333 2 6 6 .667 4 2.667 6 6 6-1.333 2.667-3.333 4-6 4-3.333 0-5.333-2-6-6-.667-4-2.667-6-6-6z" fill="#06B6D4" />
      </svg>
    ),
    desc: 'Menata layout responsif langsung di markup menggunakan utility class yang konsisten.',
  },
]

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 py-20 md:py-28 lg:min-h-screen lg:flex lg:items-center relative"
      aria-label="Tentang Muhammad Affan Fahrezi"
    >
      <div className="w-full max-w-5xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-6 flex flex-col items-start">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2D1B69] mb-3 px-3.5 py-1 rounded-full bg-white/70 backdrop-blur-md border border-white/80 shadow-2xs">
              About Me
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight mb-6">
              Latar Belakang &amp; Fokus Pengerjaan
            </h2>
            <div className="flex flex-col gap-5 text-[#475569] text-base leading-relaxed max-w-[60ch]">
              <p>
                Saya <strong className="text-[#0F172A] font-semibold">Muhammad Affan Fahrezi</strong>, mahasiswa Pendidikan Teknik Informatika dan Komputer yang tertarik di bidang Frontend Development.
              </p>
              <p>
                Saya suka menerjemahkan rancangan antarmuka menjadi halaman web yang bisa langsung dibuka dan dicoba pengguna—mulai dari struktur HTML semantik, styling responsif dengan Tailwind CSS, hingga komponen interaktif di React.js dan Vue.js.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60} className="lg:col-span-6 flex flex-col items-start">
            <div className="w-full flex flex-col gap-3.5">
              {FOCUS_STACK.map((item) => (
                <div
                  key={item.name}
                  className="flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-white/30 hover:bg-white/50 backdrop-blur-md border border-white/70 shadow-2xs transition-all duration-200"
                >
                  {item.icon && <div className="mt-0.5 shrink-0">{item.icon}</div>}
                  <div className="flex flex-col gap-1">
                    <span className="text-base font-bold text-[#0F172A]">
                      {item.name}
                    </span>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
