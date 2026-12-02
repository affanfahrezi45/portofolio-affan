import Reveal from './Reveal'

export default function AboutSection() {
  const highlights = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-[#2D1B69]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      title: 'Desain Responsif & UI/UX Nyaman',
      desc: 'Memastikan setiap elemen visual beradaptasi sempurna di layar ponsel, tablet, hingga desktop dengan fokus pada kenyamanan interaksi pengguna.',
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-[#2D1B69]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
      ),
      title: 'Kode Semantik & Bersih',
      desc: 'Menerapkan standar Semantic HTML5, arsitektur komponen React yang modular, serta utility Tailwind CSS yang terstruktur dan mudah dirawat.',
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-[#2D1B69]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      title: 'Continuous Learning',
      desc: 'Aktif mengasah pemahaman seputar ekosistem frontend modern, optimasi performa web, dan aksesibilitas standar WCAG secara berkesinambungan.',
    },
  ]

  return (
    <section
      id="about"
      className="py-16 md:py-24 relative"
      aria-label="Tentang Muhammad Affan Fahrezi"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="flex flex-col items-start mb-12">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2D1B69] mb-2 px-3.5 py-1 rounded-full bg-white/70 backdrop-blur-md border border-white/80 shadow-2xs">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Dedikasi Menghadirkan Solusi Digital Lewat Kode Berkualitas
          </h2>
        </Reveal>

        {/* Narrative Section - Constrained to 65ch as required by PRD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-8 flex flex-col gap-6 text-[#475569] text-base sm:text-lg leading-relaxed max-w-[65ch]">
            <p>
              Halo! Saya <strong className="text-[#0F172A] font-semibold">Muhammad Affan Fahrezi</strong>, saya mahasiswa Pendidikan Teknik Informatika dan Komputer. Saya tertarii menjadi seorang pengembang web antarmuka (<em className="italic text-[#2D1B69] font-medium">Frontend Developer</em>) yang memiliki minat mendalam dalam merancang dan membangun pengalaman web interaktif, aesthetic, dan fungsional.
            </p>
            <p>
              Saya tertarik menjadi seorang <strong className="text-[#0F172A] font-semibold">Frontend Developer</strong> karena pekerjaan ini menggabungkan desain dan kode. Saya membangun tampilan website yang rapi, responsif, dan mudah dipakai. Bagian yang paling saya nikmati adalah mengubah file desain menjadi halaman web yang bisa langsung dibuka dan dicoba pengguna. Teknologi web berubah dari tahun ke tahun, dan saya ingin mengikutinya dengan mempelajari framework serta alat baru.
            </p>
            <p>
              Saya belajar React.js, Next.js, Tailwind CSS, JavaScript (ES6+), Semantic HTML5, dan CSS3. Di React dan Next.js, saya menyusun antarmuka dari komponen yang modular, reaktif, dan berkinerja tinggi. Tailwind membuat saya menata tampilan langsung di markup dengan rapi dan konsisten, sementara JavaScript menggerakkan logika interaktif yang responsif. Saya menulis kode yang bersih dan memperhatikan detail visual, karena keduanya menentukan apakah website nyaman dipakai.
            </p>
          </Reveal>

          {/* Quick Info Sidebar */}
          <Reveal delay={120} className="lg:col-span-4 w-full p-6 sm:p-7 rounded-3xl bg-white/65 backdrop-blur-md border border-white/80 shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-lg text-[#0F172A] pb-3 border-b border-[#2D1B69]/10">
              Profil Singkat
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-[#475569]">
              <li className="flex justify-between items-center">
                <span className="font-mono text-xs uppercase text-[#64748B]">Nama:</span>
                <span className="font-semibold text-[#0F172A]">M. Affan Fahrezi</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="font-mono text-xs uppercase text-[#64748B]">Spesialisasi:</span>
                <span className="font-semibold text-[#2D1B69]">Frontend Web Dev</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="font-mono text-xs uppercase text-[#64748B]">Status:</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white text-[#2D1B69] border border-white/80 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2D1B69]" />
                  Terbuka untuk Kolaborasi
                </span>
              </li>
              <li className="flex justify-between items-center">
                <span className="font-mono text-xs uppercase text-[#64748B]">Fokus Utama:</span>
                <span className="font-semibold text-[#0F172A]">React, Next.js, Tailwind</span>
              </li>
            </ul>
            <div className="pt-2">
              <a
                href="#skills"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#211640] to-[#3B1F66] hover:from-[#191032] hover:to-[#2F1853] transition-colors shadow-xs"
              >
                <span>Lihat Tech Stack</span>
                <span>↓</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* 3 Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
          {highlights.map((item, index) => (
            <Reveal
              key={index}
              delay={index * 100}
              className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-white/80 hover-lift flex flex-col gap-3 shadow-xs hover:bg-white/80"
            >
              <div className="w-10 h-10 rounded-2xl bg-white/80 border border-white/90 flex items-center justify-center shadow-2xs">
                {item.icon}
              </div>
              <h3 className="font-bold text-base sm:text-lg text-[#0F172A] mt-1">{item.title}</h3>
              <p className="text-sm text-[#475569] leading-relaxed">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
