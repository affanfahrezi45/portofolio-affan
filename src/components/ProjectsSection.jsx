import { useState } from 'react'

export default function ProjectsSection() {
  const [activeModalImage, setActiveModalImage] = useState(null)

  const projects = [
    {
      id: '01',
      title: 'FlorisaStoria',
      tagline: 'Romansa Botani • Ruang Persembahan Cerita',
      categoryBadge: 'Proyek Cerita Pasangan',
      categoryIcon: '🌹',
      statusBadge: 'Featured Project',
      browserUrl: 'florisastoria.web.app ~ Romansa Botani',
      browserIcon: '🌸',
      imageSrc: '/florisastoria.jpg',
      imageAlt: 'Tampilan Antarmuka Proyek FlorisaStoria - Romansa Botani',
      desc: 'Aplikasi web interaktif bertema romansa botani yang dirancang khusus sebagai ruang persembahan cerita hangat bersama pasangan. Menghadirkan visual kelopak bunga yang berjatuhan dinamis di udara, katalog makna filosofi bunga (Daftar Bunga), fitur Mode Teduh (Dark/Calm Theme) untuk kenyamanan membaca, serta untaian narasi puitis yang menyentuh hati.',
      features: [
        { icon: '🌸', title: 'Animasi Kelopak Melayang', desc: 'Partikel kelopak sakura dan bunga jatuh lembut secara dinamis.' },
        { icon: '🌙', title: 'Fitur Mode Teduh', desc: 'Pengalihan tema gelap yang teduh untuk suasana baca yang intim di malam hari.' },
        { icon: '📖', title: 'Katalog Filosofi Bunga', desc: 'Eksplorasi makna di balik mekarnya setiap kelopak dan warna semesta.' },
        { icon: '🤍', title: 'Arsitektur Komponen Reaktif', desc: 'Navigasi modular dengan transisi halus berbasis React.' },
      ],
      techStack: ['React.js', 'Tailwind CSS', 'Vite', 'CSS Animations', 'Theme Toggle', 'Responsive Layout'],
      githubUrl: 'https://github.com/affanfahrezi45',
    },
    {
      id: '02',
      title: 'Lokana Jepara',
      tagline: 'Direktori & Katalog UMKM Terkurasi Bumi Kartini',
      categoryBadge: 'Katalog UMKM & Wisata Jepara',
      categoryIcon: '🏛️',
      statusBadge: 'React + Next.js',
      browserUrl: 'lokanajepara.vercel.app ~ Direktori UMKM',
      browserIcon: '☕',
      imageSrc: '/lokanajepara.jpg',
      imageAlt: 'Tampilan Antarmuka Katalog UMKM Lokana Jepara',
      desc: 'Platform direktori web modern yang mengurasi berbagai potensi lokal Kabupaten Jepara (Bumi Kartini)—mulai dari kuliner pesisir khas (Pindang Serani), kedai kopi estetik, destinasi wisata alam, hingga sentra kerajinan ukir asli Jepara. Dibangun menggunakan Next.js dan React untuk performa pemuatan super cepat, optimasi SEO, pencarian instan, serta integrasi widget cuaca dan waktu lokal secara real-time.',
      features: [
        { icon: '📍', title: 'Direktori Terkurasi UMKM & Wisata', desc: 'Pilihan kuliner, kedai kopi, dan sentra kerajinan khas Jepara dalam satu direktori rapi.' },
        { icon: '🕒', title: 'Widget Waktu & Cuaca Real-Time', desc: 'Informasi waktu lokal (WIB) dan kondisi cuaca Jepara yang dinamis di bagian header.' },
        { icon: '🔍', title: 'Pencarian Cepat & Filter Rute', desc: 'Bilah pencarian instan untuk menemukan destinasi favorit dengan navigasi panduan rute.' },
        { icon: '⚡', title: 'Performa Kilat Next.js (SSR/SSG)', desc: 'Pemuatan halaman instan dengan tata letak minimalis bernuansa hangat (warm sand aesthetic).' },
      ],
      techStack: ['React.js', 'Next.js', 'Tailwind CSS', 'SSR / SSG', 'REST API', 'Dynamic Search', 'Responsive Design'],
      githubUrl: 'https://github.com/affanfahrezi45',
    },
  ]

  return (
    <section
      id="projects"
      className="py-16 md:py-24 relative"
      aria-label="Proyek dan Hasil Karya Frontend"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2D1B69] mb-2 px-3.5 py-1 rounded-full bg-white/70 backdrop-blur-md border border-white/80 shadow-2xs">
            Proyek & Hasil Karya
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Showcase Proyek Frontend Pilihan
          </h2>
          <p className="text-base sm:text-lg text-[#475569] mt-3 max-w-[65ch] leading-relaxed">
            Karya pengembangan antarmuka web interaktif yang saya bangun dengan React.js, Next.js, dan teknologi modern lainnya, mengutamakan estetika visual, kehalusan animasi, dan pengalaman pengguna yang berkesan.
          </p>
        </div>

        {/* Featured Projects List */}
        <div className="flex flex-col gap-10">
          {projects.map((project) => (
            <article
              key={project.id}
              className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white/65 backdrop-blur-md border border-white/85 shadow-md hover:shadow-lg transition-all duration-300 group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* Left Column: Interactive Project Preview / Browser Mockup */}
                <div className="lg:col-span-7">
                  <div className="rounded-2xl overflow-hidden border border-white/90 bg-white/90 shadow-sm transition-all duration-300 group-hover:shadow-md">
                    
                    {/* Browser Mockup Top Bar */}
                    <div className="px-4 py-2.5 bg-slate-100/90 border-b border-slate-200/80 flex items-center justify-between gap-3 select-none">
                      <div className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-[#FF5F56] inline-block shadow-2xs" />
                        <span className="w-3 h-3 rounded-full bg-[#FFBD2E] inline-block shadow-2xs" />
                        <span className="w-3 h-3 rounded-full bg-[#27C93F] inline-block shadow-2xs" />
                      </div>
                      <div className="flex-1 max-w-xs mx-auto px-3 py-1 rounded-md bg-white text-[11px] font-mono text-slate-500 text-center truncate border border-slate-200/60 shadow-2xs">
                        {project.browserUrl}
                      </div>
                      <div className="w-8 flex justify-end text-slate-400 text-xs">
                        <span>{project.browserIcon}</span>
                      </div>
                    </div>

                    {/* Project Screenshot Container with Hover Zoom */}
                    <div
                      className="relative overflow-hidden cursor-pointer aspect-video bg-slate-900 group/img"
                      onClick={() => setActiveModalImage(project)}
                      title={`Klik untuk memperbesar tampilan ${project.title}`}
                    >
                      <img
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
                        loading="lazy"
                      />

                      {/* Gradient Overlay & Hover Pill */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                        <span className="px-3 py-1.5 rounded-full bg-white/90 text-[#0F172A] text-xs font-semibold backdrop-blur-md shadow-xs flex items-center gap-1.5">
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-[#2D1B69]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                          </svg>
                          Perbesar Gambar
                        </span>
                        <span className="text-xs font-mono text-white/90 bg-black/40 px-2.5 py-1 rounded-md backdrop-blur-xs">
                          {project.techStack.slice(0, 2).join(' + ')}
                        </span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Right Column: Project Narrative & Details */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    
                    {/* Badge Category & Status */}
                    <div className="flex flex-wrap items-center gap-2 mb-3.5">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#2D1B69] text-white shadow-2xs">
                        {project.id}
                      </span>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#2D1B69] font-bold px-3 py-1 rounded-full bg-[#2D1B69]/10">
                        {project.categoryIcon} {project.categoryBadge}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {project.statusBadge}
                      </span>
                    </div>

                    {/* Project Title & Tagline */}
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight mb-1">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#2D1B69] mb-4">
                      {project.tagline}
                    </p>

                    {/* Description Narrative */}
                    <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-5 font-normal">
                      {project.desc}
                    </p>

                    {/* Key Features List */}
                    <div className="space-y-2 mb-6">
                      {project.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]">
                          <span className="text-base leading-none">{feat.icon}</span>
                          <span><strong>{feat.title}</strong>: {feat.desc}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="pt-4 border-t border-[#2D1B69]/10 mb-6">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#64748B] mb-2.5 font-semibold">
                        Teknologi yang Digunakan:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-2.5 py-1 rounded-lg bg-white/90 text-[#0F172A] border border-white/90 font-mono font-semibold shadow-2xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#211640] to-[#3B1F66] hover:from-[#191032] hover:to-[#2F1853] transition-all hover-lift shadow-xs cursor-pointer active:scale-95"
                      aria-label={`Lihat repositori kode proyek ${project.title} di GitHub`}
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      <span>Repositori GitHub</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setActiveModalImage(project)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#0F172A] bg-white/80 hover:bg-white border border-white/90 transition-all hover-lift shadow-2xs cursor-pointer active:scale-95"
                      aria-label={`Buka pratinjau gambar proyek ${project.title}`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#2D1B69]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      <span>Pratinjau Antarmuka</span>
                    </button>
                  </div>

                </div>

              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Lightbox / Modal for Image Preview */}
      {activeModalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveModalImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau Antarmuka ${activeModalImage.title}`}
        >
          <div
            className="relative max-w-5xl w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-4 py-3 bg-slate-950/90 border-b border-white/10 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <span className="text-sm">{activeModalImage.categoryIcon}</span>
                <span className="font-semibold text-sm">{activeModalImage.title} — {activeModalImage.tagline}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalImage(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Tutup pratinjau"
              >
                ✕
              </button>
            </div>

            {/* Modal Image */}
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
