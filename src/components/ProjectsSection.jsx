import { useState } from 'react'

const PROJECTS = [
  {
    id: '01',
    title: 'FlorisaStoria',
    tagline: 'Romansa Botani • Ruang Persembahan Cerita',
    category: 'Proyek Cerita Pasangan',
    status: 'Featured',
    browserUrl: 'florisastoria.web.app',
    imageSrc: '/florisastoria.jpg',
    imageAlt: 'Tampilan Antarmuka Proyek FlorisaStoria',
    desc: 'Aplikasi web interaktif bertema botani sebagai ruang persembahan cerita untuk pasangan. Dilengkapi animasi kelopak bunga jatuh, katalog filosofi bunga, serta Mode Teduh (tema gelap) agar nyaman dibaca di malam hari.',
    highlights: [
      'Animasi kelopak bunga dinamis berbasis CSS & React',
      'Mode Teduh (Dark/Calm Theme) untuk kenyamanan membaca',
      'Katalog makna filosofi bunga dengan navigasi komponen modular',
    ],
    techStack: ['React.js', 'Tailwind CSS', 'Vite', 'CSS Animations'],
    githubUrl: 'https://github.com/affanfahrezi45/florisastoria',
  },
  {
    id: '02',
    title: 'Lokana Jepara',
    tagline: 'Direktori & Katalog UMKM Bumi Kartini',
    category: 'Direktori UMKM & Wisata',
    status: 'React + Next.js',
    browserUrl: 'lokanajepara.vercel.app',
    imageSrc: '/lokanajepara.jpg',
    imageAlt: 'Tampilan Antarmuka Katalog UMKM Lokana Jepara',
    desc: 'Direktori web yang mengurasi kuliner pesisir, kedai kopi, destinasi wisata, hingga sentra ukir di Kabupaten Jepara. Dibangun dengan Next.js untuk pemuatan cepat, pencarian instan, serta widget waktu dan cuaca lokal.',
    highlights: [
      'Direktori terkurasi kuliner, wisata, dan kerajinan khas Jepara',
      'Widget waktu (WIB) dan kondisi cuaca lokal di header',
      'Pencarian instan & arsitektur Next.js (SSR/SSG) ramah SEO',
    ],
    techStack: ['React.js', 'Next.js', 'Tailwind CSS', 'SSR / SSG', 'REST API'],
    githubUrl: 'https://github.com/affanfahrezi45/katalog-umkm',
  },
]

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <section
      id="projects"
      className="py-20 md:py-28 border-t border-[#FAD7BD]/75"
      aria-label="Proyek dan Hasil Karya Frontend"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16">
          <div className="lg:col-span-7">
            <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#3A1F1D]/60 mb-3">
              03 / Featured Projects
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#3A1F1D] leading-[1.05]">
              Proyek yang baru <span className="italic text-[#E06D44]">saya bangun.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#3A1F1D]/75 leading-relaxed">
            Beberapa karya frontend yang memadukan interaksi halus, tata letak responsif, dan struktur kode yang rapi.
          </p>
        </div>

        <div className="divide-y divide-[#FAD7BD]/75 border-y border-[#FAD7BD]/75">
          {PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1

            return (
              <article
                key={project.id}
                className="py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="border border-[#FAD7BD]/75 bg-[#FAD7BD]/30 overflow-hidden group">
                    <div className="px-4 py-2.5 border-b border-[#FAD7BD]/75 bg-[#FFF5EC] flex items-center justify-between text-[11px] font-mono-label text-[#3A1F1D]/60">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#FAD7BD]" />
                        <span className="w-2 h-2 rounded-full bg-[#FAD7BD]" />
                        <span className="w-2 h-2 rounded-full bg-[#FAD7BD]" />
                      </div>
                      <span className="truncate">{project.browserUrl}</span>
                      <span>{project.id}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="relative block w-full aspect-video overflow-hidden bg-[#3A1F1D] cursor-pointer text-left"
                      title={`Perbesar pratinjau ${project.title}`}
                    >
                      <img
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                      <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#FFF5EC]/95 text-[#3A1F1D] font-mono-label text-[11px] uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Perbesar ↗
                      </span>
                    </button>
                  </div>
                </div>

                <div className={`lg:col-span-5 flex flex-col ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex items-center gap-3 font-mono-label text-[11px] uppercase tracking-wider text-[#3A1F1D]/60 mb-3">
                    <span className="text-[#E06D44] font-medium">{project.id}</span>
                    <span>/</span>
                    <span>{project.category}</span>
                    <span>•</span>
                    <span>{project.status}</span>
                  </div>

                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#3A1F1D] leading-tight mb-1">
                    {project.title}
                  </h3>
                  <p className="font-mono-label text-xs text-[#E06D44] mb-5">
                    {project.tagline}
                  </p>

                  <p className="text-sm sm:text-base text-[#3A1F1D]/75 leading-relaxed mb-5">
                    {project.desc}
                  </p>

                  <ul className="space-y-2 mb-6 text-xs sm:text-sm text-[#3A1F1D]/75 border-l border-[#FAD7BD]/75 pl-4">
                    {project.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#3A1F1D]/60 mb-7">
                    {project.techStack.join(' · ')}
                  </p>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full text-xs font-mono-label uppercase tracking-wider text-[#FFF5EC] bg-[#E06D44] hover:bg-[#3A1F1D] transition-colors"
                      aria-label={`Lihat repositori GitHub ${project.title}`}
                    >
                      <span>Repositori GitHub</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full text-xs font-mono-label uppercase tracking-wider text-[#3A1F1D] border border-[#3A1F1D]/25 hover:border-[#3A1F1D] transition-colors cursor-pointer"
                    >
                      Pratinjau
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-[#3A1F1D]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau Antarmuka ${activeProject.title}`}
        >
          <div
            className="relative max-w-5xl w-full bg-[#FFF5EC] border border-[#FAD7BD]/75 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#FAD7BD]/75 flex items-center justify-between">
              <p className="font-mono-label text-xs uppercase tracking-wider text-[#3A1F1D]">
                {activeProject.title} — {activeProject.tagline}
              </p>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="font-mono-label text-xs uppercase tracking-wider text-[#3A1F1D]/75 hover:text-[#3A1F1D] cursor-pointer px-2 py-1"
                aria-label="Tutup pratinjau"
              >
                Tutup [✕]
              </button>
            </div>

            <div className="max-h-[80vh] overflow-auto bg-[#3A1F1D]">
              <img
                src={activeProject.imageSrc}
                alt={activeProject.imageAlt}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
