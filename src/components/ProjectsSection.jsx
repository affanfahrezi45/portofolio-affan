import { useState } from 'react'
import Reveal from './Reveal'

export default function ProjectsSection() {
  const [activeModalImage, setActiveModalImage] = useState(null)

  const projects = [
    {
      id: '01',
      title: 'FlorisaStoria',
      category: 'Landing Page · React + Vite',
      imageSrc: '/florisastoria.jpg',
      imageAlt: 'Tampilan Antarmuka Proyek FlorisaStoria',
      desc: 'Landing page bertema botani dengan animasi kelopak jatuh berbasis CSS, katalog makna bunga, serta pengalihan tema gelap (Mode Teduh).',
      techStack: ['React.js', 'Tailwind CSS', 'Vite', 'CSS Animations'],
      githubUrl: 'https://github.com/affanfahrezi45/florisastoria',
    },
    {
      id: '02',
      title: 'Lokana Jepara',
      category: 'Direktori UMKM · Next.js',
      imageSrc: '/lokanajepara.jpg',
      imageAlt: 'Tampilan Antarmuka Katalog UMKM Lokana Jepara',
      desc: 'Direktori web kurasi kuliner pesisir, kedai kopi, wisata, dan sentra ukir Jepara dengan pencarian instan serta widget waktu WIB dan cuaca lokal.',
      techStack: ['React.js', 'Next.js', 'Tailwind CSS', 'SSR / SSG'],
      githubUrl: 'https://github.com/affanfahrezi45/katalog-umkm',
    },
    {
      id: '03',
      title: 'Bakery Citra Rasa',
      category: 'Landing Page · React + Vite',
      imageSrc: '/bakerycitrarasa.jpg',
      imageAlt: 'Tampilan Antarmuka Proyek Bakery Citra Rasa',
      desc: 'Landing page toko roti sourdough dan pastry dengan etalase enam menu pagi, peta lokasi di Pengkol Jepara, FAQ akordeon, serta smooth scroll Lenis.',
      techStack: ['React.js', 'Tailwind CSS', 'Vite', 'Lenis'],
      githubUrl: 'https://github.com/affanfahrezi45/bakery-citra-rasa',
    },
  ]

  return (
    <section
      id="projects"
      className="scroll-mt-16 py-20 md:py-24 relative"
      aria-label="Proyek dan Hasil Karya Frontend"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12">
        <Reveal className="flex flex-col items-start mb-10">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2D1B69] mb-2 px-3.5 py-1 rounded-full bg-white/75 backdrop-blur-md border border-white/90 shadow-2xs">
            Proyek Utama
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Tiga Aplikasi Web React &amp; Next.js
          </h2>
          <p className="text-base text-[#475569] mt-2 max-w-[60ch]">
            Kode sumber tersedia di GitHub dan bisa dilihat langsung lewat pratinjau antarmuka.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Reveal
              as="article"
              key={project.id}
              delay={index * 100}
              className="rounded-3xl bg-white/80 hover:bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="p-3 pb-0">
                  <button
                    type="button"
                    onClick={() => setActiveModalImage(project)}
                    className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 cursor-pointer block"
                    title={`Klik untuk memperbesar ${project.title}`}
                  >
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </button>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-[11px] font-mono font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                    <span className="text-[#2D1B69] font-bold">{project.id}</span> · {project.category}
                  </p>

                  <h3 className="text-xl font-bold text-[#0F172A] tracking-tight mb-2">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#475569] leading-relaxed mb-4">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100/90 text-slate-700 border border-slate-200/80 font-mono font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 flex items-center gap-2.5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] transition-colors shadow-2xs"
                  aria-label={`Lihat repositori GitHub ${project.title}`}
                >
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>GitHub</span>
                </a>

                <button
                  type="button"
                  onClick={() => setActiveModalImage(project)}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#0F172A] bg-slate-100/90 hover:bg-slate-200/80 border border-slate-200/80 transition-colors cursor-pointer"
                >
                  <span>Pratinjau</span>
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {activeModalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveModalImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau Antarmuka ${activeModalImage.title}`}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 bg-slate-950/90 border-b border-white/10 flex items-center justify-between text-white">
              <span className="font-semibold text-sm">{activeModalImage.title}</span>
              <button
                type="button"
                onClick={() => setActiveModalImage(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Tutup pratinjau"
              >
                ✕
              </button>
            </div>
            <div className="max-h-[80vh] overflow-auto">
              <img
                src={activeModalImage.imageSrc}
                alt={activeModalImage.imageAlt}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
