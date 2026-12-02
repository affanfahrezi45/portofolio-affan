const PRINCIPLES = [
  {
    number: '01',
    title: 'Nyaman di Semua Layar',
    desc: 'Tata letak dirancang agar tetap proporsional dan mudah dijangkau, baik di ponsel maupun monitor lebar.',
  },
  {
    number: '02',
    title: 'Kode Semantik & Terstruktur',
    desc: 'Menggunakan HTML semantik, komponen React modular, dan utility CSS yang konsisten agar mudah dirawat.',
  },
  {
    number: '03',
    title: 'Terus Belajar',
    desc: 'Mengikuti perkembangan ekosistem frontend, optimasi performa muat halaman, dan standar aksesibilitas.',
  },
]

const PROFILE_ROWS = [
  { label: 'Nama', value: 'M. Affan Fahrezi' },
  { label: 'Peran', value: 'Frontend Web Developer' },
  { label: 'Pendidikan', value: 'Pend. Teknik Informatika & Komputer' },
  { label: 'Fokus', value: 'React, Next.js, Tailwind CSS' },
  { label: 'Status', value: 'Terbuka untuk Kolaborasi' },
]

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 border-t border-[#FAD7BD]/75"
      aria-label="Tentang Muhammad Affan Fahrezi"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-14">
          <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#3A1F1D]/60 mb-3">
            01 / About Me
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#3A1F1D] leading-[1.05] max-w-[20ch]">
            Menggabungkan kepekaan desain dan <span className="italic text-[#E06D44]">kode yang bersih.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6 text-[#3A1F1D]/75 text-base sm:text-lg leading-relaxed max-w-[60ch]">
            <p>
              Halo, saya <strong className="text-[#3A1F1D] font-semibold">Muhammad Affan Fahrezi</strong>, mahasiswa Pendidikan Teknik Informatika dan Komputer yang menekuni pengembangan antarmuka web (<em className="font-editorial text-xl text-[#3A1F1D]">Frontend Development</em>).
            </p>
            <p>
              Saya menikmati proses menerjemahkan rancangan visual menjadi halaman web yang benar-benar bisa dibuka, diklik, dan dirasakan langsung oleh pengguna.
            </p>
            <p>
              Sehari-hari saya bekerja dengan React.js, Next.js, Tailwind CSS, JavaScript (ES6+), Semantic HTML5, dan CSS3. Bagi saya, detail visual dan kerapian kode sama-sama menentukan nyaman tidaknya sebuah website saat dipakai.
            </p>
          </div>

          <aside className="lg:col-span-5 w-full border-t border-[#3A1F1D]">
            <h3 className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#3A1F1D] py-4 border-b border-[#FAD7BD]/75">
              Ringkasan Profil
            </h3>
            <dl className="divide-y divide-[#FAD7BD]/75">
              {PROFILE_ROWS.map((row) => (
                <div key={row.label} className="py-3.5 flex justify-between items-baseline gap-4 text-sm">
                  <dt className="font-mono-label text-xs uppercase tracking-wider text-[#3A1F1D]/60 shrink-0">
                    {row.label}
                  </dt>
                  <dd className="font-medium text-[#3A1F1D] text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="pt-6">
              <a
                href="#skills"
                className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-wider text-[#E06D44] hover:text-[#3A1F1D] transition-colors"
              >
                <span>Lihat Tech Stack</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </aside>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mt-20 pt-12 border-t border-[#FAD7BD]/75">
          {PRINCIPLES.map((item) => (
            <div key={item.number} className="flex flex-col gap-2.5">
              <span className="font-mono-label text-xs text-[#E06D44]">{item.number}</span>
              <h3 className="font-editorial text-2xl text-[#3A1F1D]">{item.title}</h3>
              <p className="text-sm text-[#3A1F1D]/75 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
