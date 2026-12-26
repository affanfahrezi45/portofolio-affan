const SNOWFLAKES = [
  { left: '6%', size: 'w-1.5 h-1.5', anim: 'animate-snow-1', delay: '0s' },
  { left: '14%', size: 'w-2 h-2', anim: 'animate-snow-2', delay: '3.2s' },
  { left: '23%', size: 'w-1 h-1', anim: 'animate-snow-1', delay: '6.5s' },
  { left: '34%', size: 'w-1.5 h-1.5', anim: 'animate-snow-2', delay: '1.4s' },
  { left: '43%', size: 'w-2 h-2', anim: 'animate-snow-1', delay: '8.1s' },
  { left: '52%', size: 'w-1.5 h-1.5', anim: 'animate-snow-2', delay: '4.6s' },
  { left: '61%', size: 'w-1 h-1', anim: 'animate-snow-1', delay: '2.1s' },
  { left: '70%', size: 'w-2 h-2', anim: 'animate-snow-2', delay: '9.4s' },
  { left: '79%', size: 'w-1.5 h-1.5', anim: 'animate-snow-1', delay: '5.3s' },
  { left: '88%', size: 'w-1.5 h-1.5', anim: 'animate-snow-2', delay: '7.2s' },
  { left: '94%', size: 'w-1 h-1', anim: 'animate-snow-1', delay: '10.8s' },
]

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative pt-24 pb-12 md:pt-28 md:pb-20 lg:min-h-screen lg:flex lg:items-center overflow-hidden"
      aria-label="Perkenalan Utama"
    >
      {/* Subtle Falling Snow (Home Section Only) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
        {SNOWFLAKES.map((flake, index) => (
          <span
            key={index}
            className={`absolute -top-4 rounded-full bg-white/75 shadow-[0_0_6px_rgba(255,255,255,0.7)] ${flake.size} ${flake.anim}`}
            style={{ left: flake.left, animationDelay: flake.delay }}
          />
        ))}
      </div>

      <div className="w-full max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* Left Column: Staggered Mask Reveal Entrance */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start text-left">

            {/* 1. Role Badge */}
            <div className="animate-mask-reveal inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white/85 text-xs sm:text-sm font-semibold text-[#2D1B69] mb-4 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#2D1B69] animate-pulse" />
              <span>Frontend Developer</span>
              <span className="text-[#2D1B69]/30">•</span>
              <span className="font-mono text-[#524B70] text-xs">Open to Work</span>
            </div>

            {/* 2. Headline H1 (Sized proportionally to profile photo) */}
            <h1 className="animate-mask-reveal-delay-1 text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#0F172A] leading-[1.16] mb-4">
              Halo, Saya <br className="hidden sm:inline" />
              <span className="text-[#2D1B69]">Muhammad Affan Fahrezi</span>
            </h1>

            {/* 3. Sub-headline Narrative */}
            <p className="animate-mask-reveal-delay-2 text-sm sm:text-base text-[#475569] leading-relaxed max-w-[54ch] mb-7 font-normal">
              Mahasiswa Fakultas Teknik di Universitas Negeri Semarang jurusan Pendidikan Teknik Informatika dan Komputer.
            </p>

            {/* 4. Action Buttons */}
            <div className="animate-mask-reveal-delay-3 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-base font-semibold text-white bg-gradient-to-r from-[#211640] to-[#3B1F66] hover:from-[#191032] hover:to-[#2F1853] shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
              >
                <span>Lihat Proyek</span>
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-semibold text-[#0F172A] bg-white/70 hover:bg-white border border-white/80 transition-all duration-200 hover-lift active:scale-95 shadow-xs"
              >
                <span>Hubungi Saya</span>
              </a>
            </div>
          </div>

          {/* Right Column: Image Mask Reveal Entrance */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex items-center justify-center lg:justify-end">

            {/* Flex Container: Profile Photo with Framework Icons Flanking the RIGHT SIDE */}
            <div className="flex items-center gap-5 sm:gap-7">

              {/* Profile Photo Card */}
              <div className="animate-mask-reveal-image w-[210px] sm:w-[250px] lg:w-[265px] aspect-square rounded-3xl overflow-hidden shadow-xl border-2 border-white/85 bg-white/40 shrink-0 transition-transform duration-300 hover:scale-[1.01]">
                <img
                  src="/profile.jpg"
                  alt="Foto Profil Muhammad Affan Fahrezi"
                  className="w-full h-full object-cover object-[center_28%]"
                  loading="eager"
                />
              </div>

              {/* 4 Framework Icons Placed to the RIGHT SIDE */}
              <div
                className="animate-mask-reveal-delay-2 flex flex-col gap-6 sm:gap-7 shrink-0 select-none items-center"
                aria-label="Framework Frontend Favorit"
              >
                <div
                  className="animate-spin-slow hover:scale-125 transition-transform duration-200 cursor-pointer"
                  title="React.js (Memutar)"
                >
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-md" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(30 16 16)" stroke="#0284C7" strokeWidth="2.2" />
                    <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(90 16 16)" stroke="#0284C7" strokeWidth="2.2" />
                    <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(150 16 16)" stroke="#0284C7" strokeWidth="2.2" />
                    <circle cx="16" cy="16" r="2.5" fill="#0284C7" />
                  </svg>
                </div>

                <div
                  className="animate-sway-x-1 hover:scale-125 transition-transform duration-200 cursor-pointer"
                  title="Tailwind CSS (Gerak Kanan-Kiri)"
                >
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-[#06B6D4] drop-shadow-md" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                    <path d="M8 12.8c1.333-2.667 3.333-4 6-4 3.333 0 5.333 2 6 6 .667 4 2.667 6 6 6-1.333 2.667-3.333 4-6 4-3.333 0-5.333-2-6-6-.667-4-2.667-6-6-6zm-8 8c1.333-2.667 3.333-4 6-4 3.333 0 5.333 2 6 6 .667 4 2.667 6 6 6-1.333 2.667-3.333 4-6 4-3.333 0-5.333-2-6-6-.667-4-2.667-6-6-6z" />
                  </svg>
                </div>

                <div
                  className="animate-spin-reverse hover:scale-125 transition-transform duration-200 cursor-pointer"
                  title="Vue.js (Memutar)"
                >
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-md" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <path d="M2.667 4.667L16 27.733 29.333 4.667h-5.066L16 19.2 7.733 4.667H2.667z" fill="#42B883" />
                    <path d="M7.733 4.667L16 19.2l8.267-14.533h-4.8L16 11.2l-3.467-6.533H7.733z" fill="#35495E" />
                  </svg>
                </div>

                <div
                  className="animate-sway-x-2 hover:scale-125 transition-transform duration-200 cursor-pointer"
                  title="JavaScript (Gerak Kanan-Kiri)"
                >
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-md" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <rect width="32" height="32" rx="7" fill="#F7DF1E" />
                    <path d="M18.667 25.067c.933.533 2.133.933 3.466.933 3.067 0 5.067-1.6 5.067-4.4 0-2.533-1.467-3.733-3.867-4.8l-.8-.333c-1.467-.667-2.133-1.2-2.133-2.267 0-1.067.8-1.867 2.267-1.867 1.066 0 2 .4 2.666.8l.8-2.533c-.8-.533-1.866-.8-3.333-.8-3.2 0-5.067 1.867-5.067 4.267 0 2.266 1.334 3.6 3.6 4.533l.8.333c1.467.667 2.4 1.2 2.4 2.534 0 1.2-.933 2.133-2.533 2.133-1.467 0-2.667-.533-3.467-1.2l-.867 2.667zm-10.4 1.066h3.466v-10h3.2v-2.8H8.267v12.8z" fill="#0F172A" />
                  </svg>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
