import Reveal from './Reveal'

const CERTIFICATES = [
  {
    id: '01',
    title: 'Belajar Fundamental Front-End Web Development',
    desc: 'Membahas CSS Grid, Web Component (Custom Element & Shadow DOM), NPM package manager, module bundler, dan pengambilan data REST API dengan Fetch.',
    verifyUrl: 'https://www.dicoding.com/certificates/JLX1K718GP72',
  },
  {
    id: '02',
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    desc: 'Membahas manipulasi DOM & BOM dengan JavaScript, penanganan event interaktif, serta penyimpanan data di browser menggunakan Web Storage.',
    verifyUrl: 'https://www.dicoding.com/certificates/QLZ9N2LJDZ5D',
  },
  {
    id: '03',
    title: 'Belajar Dasar Pemrograman JavaScript',
    desc: 'Membahas sintaks JavaScript, struktur data, function, modularisasi ES Module, OOP, functional programming, dan proses asynchronous.',
    verifyUrl: 'https://www.dicoding.com/certificates/0LZ0JGVK0X65',
  },
  {
    id: '04',
    title: 'Belajar Dasar Pemrograman Web',
    desc: 'Membahas struktur HTML5 semantik, styling dengan CSS3, serta penyusunan layout responsif menggunakan Flexbox dan media query.',
    verifyUrl: 'https://www.dicoding.com/certificates/GRX50K0R2Z0M',
  },
  {
    id: '05',
    title: 'Belajar Strategi Pengembangan Diri',
    desc: 'Membahas pengelolaan pola pikir berkembang, manajemen waktu, dan adaptasi dalam pengembangan diri serta karier.',
    verifyUrl: 'https://www.dicoding.com/certificates/4EXGJ90W1XRL',
  },
]

export default function CertificatesSection() {
  return (
    <section
      id="certificates"
      className="scroll-mt-16 py-14 md:py-20 relative"
      aria-label="Sertifikat Kompetensi"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-12">
        <Reveal className="flex flex-col items-start mb-10">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2D1B69] mb-2 px-3.5 py-1 rounded-full bg-white/70 backdrop-blur-md border border-white/80 shadow-2xs">
            Certificates
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
            Sertifikat Kompetensi Dicoding
          </h2>
        </Reveal>

        <div className="flex flex-col gap-3.5">
          {CERTIFICATES.map((cert, index) => (
            <Reveal
              key={cert.id}
              delay={index * 70}
              className="p-5 sm:p-6 rounded-2xl bg-white/45 hover:bg-white/65 backdrop-blur-md border border-white/80 shadow-2xs transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex flex-col gap-1.5 max-w-[62ch]">
                <h3 className="text-base sm:text-lg font-bold text-[#0F172A] tracking-tight">
                  {cert.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {cert.desc}
                </p>
              </div>

              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#211640] to-[#3B1F66] hover:from-[#191032] hover:to-[#2F1853] transition-all shadow-xs"
                aria-label={`Buka sertifikat resmi ${cert.title}`}
              >
                <span>Lihat Sertifikat</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
