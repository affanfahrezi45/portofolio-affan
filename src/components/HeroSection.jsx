import { useState, useEffect } from 'react'

export default function HeroSection() {
  // Typing effect state for hero role description
  const roles = [
    'frontend developer',
    'react & next.js developer',
    'tailwind css specialist',
    'ui/ux & clean code lover',
  ]
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const fullText = roles[currentRoleIndex]
    let timer

    if (!isDeleting) {
      if (currentText.length < fullText.length) {
        timer = setTimeout(() => {
          setCurrentText(fullText.slice(0, currentText.length + 1))
        }, 80)
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true)
        }, 2000)
      }
    } else {
      if (currentText.length > 0) {
        timer = setTimeout(() => {
          setCurrentText(fullText.slice(0, currentText.length - 1))
        }, 40)
      } else {
        setIsDeleting(false)
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
      }
    }

    return () => clearTimeout(timer)
  }, [currentText, isDeleting, currentRoleIndex])

  return (
    <section
      id="home"
      className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden"
      aria-label="Perkenalan Utama"
    >
      {/* Detailed Small Blue Nature Elements Falling From Top to Bottom (Home Section Only) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
        
        {/* Falling Particle 1: Detailed Blue Leaf (Left) */}
        <div className="absolute top-0 left-[6%] animate-nature-fall-1" style={{ animationDelay: '0s' }}>
          <svg className="w-4 h-4 text-sky-400 drop-shadow-xs" viewBox="0 0 24 24" fill="none">
            <path d="M21 3C11.5 3 4 10.5 4 20c3.5 0 7-1.5 9.5-4 3.5-3.5 4.5-8.5 7.5-13z" fill="currentColor" fillOpacity="0.75" />
            <path d="M13.5 16C8.5 13 6 8.5 4 5" stroke="#BAE6FD" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M9 11.5l2.5-1m-4 3.5l3-1.2" stroke="#BAE6FD" strokeWidth="1" strokeLinecap="round" />
          </svg>
        </div>

        {/* Falling Particle 2: Small Blue Crystal Spore (Left-Center) */}
        <div className="absolute top-0 left-[18%] animate-nature-fall-2" style={{ animationDelay: '2.5s' }}>
          <div className="w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.95)]" />
        </div>

        {/* Falling Particle 3: Detailed Blue Leaf (Center-Left) */}
        <div className="absolute top-0 left-[30%] animate-nature-fall-3" style={{ animationDelay: '5s' }}>
          <svg className="w-3.5 h-3.5 text-blue-400 drop-shadow-xs" viewBox="0 0 24 24" fill="none">
            <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" fill="currentColor" fillOpacity="0.8" />
            <path d="M5.5 17c3.5-5 8-8 14-12" stroke="#BFDBFE" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
        </div>

        {/* Falling Particle 4: Small Dewdrop Particle (Center) */}
        <div className="absolute top-0 left-[44%] animate-nature-fall-4" style={{ animationDelay: '1.2s' }}>
          <div className="w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]" />
        </div>

        {/* Falling Particle 5: Detailed Blue Petal / Leaf (Center-Right) */}
        <div className="absolute top-0 left-[56%] animate-nature-fall-1" style={{ animationDelay: '4.2s' }}>
          <svg className="w-4 h-4 text-sky-400 drop-shadow-xs" viewBox="0 0 24 24" fill="none">
            <path d="M21 3C11.5 3 4 10.5 4 20c3.5 0 7-1.5 9.5-4 3.5-3.5 4.5-8.5 7.5-13z" fill="currentColor" fillOpacity="0.75" />
            <path d="M13.5 16C8.5 13 6 8.5 4 5" stroke="#BAE6FD" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>

        {/* Falling Particle 6: Glowing Blue Dewdrop (Near Profile Left) */}
        <div className="absolute top-0 left-[68%] animate-nature-fall-2" style={{ animationDelay: '6.8s' }}>
          <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.95)]" />
        </div>

        {/* Falling Particle 7: Detailed Blue Leaf (Right-Center) */}
        <div className="absolute top-0 left-[79%] animate-nature-fall-3" style={{ animationDelay: '1.8s' }}>
          <svg className="w-3.5 h-3.5 text-sky-500 drop-shadow-xs" viewBox="0 0 24 24" fill="none">
            <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" fill="currentColor" fillOpacity="0.8" />
            <path d="M5.5 17c3.5-5 8-8 14-12" stroke="#BAE6FD" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
        </div>

        {/* Falling Particle 8: Small Blue Spore (Far Right) */}
        <div className="absolute top-0 left-[92%] animate-nature-fall-4" style={{ animationDelay: '3.6s' }}>
          <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.9)]" />
        </div>

        {/* Falling Particle 9: Mini Nature Leaf Extra */}
        <div className="absolute top-0 left-[24%] animate-nature-fall-1" style={{ animationDelay: '7.5s' }}>
          <svg className="w-3 h-3 text-cyan-400" viewBox="0 0 24 24" fill="currentColor" fillOpacity="0.7">
            <path d="M21 3C11.5 3 4 10.5 4 20c3.5 0 7-1.5 9.5-4 3.5-3.5 4.5-8.5 7.5-13z" />
          </svg>
        </div>

        {/* Falling Particle 10: Mini Nature Leaf Extra */}
        <div className="absolute top-0 left-[84%] animate-nature-fall-2" style={{ animationDelay: '8.5s' }}>
          <svg className="w-3 h-3 text-sky-400" viewBox="0 0 24 24" fill="currentColor" fillOpacity="0.75">
            <path d="M21 3C11.5 3 4 10.5 4 20c3.5 0 7-1.5 9.5-4 3.5-3.5 4.5-8.5 7.5-13z" />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Enters From LEFT (Simultaneous Entrance) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left animate-slide-in-left">
            
            {/* 1. Role Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white/85 text-xs sm:text-sm font-semibold text-[#2D1B69] mb-5 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#2D1B69] animate-pulse" />
              <span>Frontend Developer</span>
              <span className="text-[#2D1B69]/30">•</span>
              <span className="font-mono text-[#524B70] text-xs">Open to Work</span>
            </div>

            {/* 2. Headline H1 */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0F172A] leading-[1.18] mb-4">
              Halo, Saya <br className="hidden sm:inline" />
              <span className="text-[#2D1B69]">Muhammad Affan Fahrezi</span>
            </h1>

            {/* 3. Casual/Relaxed Typing Note (Ukuran Font Kecil & Gaya Santai) */}
            <div className="mb-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2D1B69] animate-pulse" />
                <span className="text-[11px] font-medium text-[#64748B] tracking-wide">fokus saat ini ~</span>
                <span className="font-['Caveat',_cursive] text-base sm:text-lg text-[#2D1B69] font-semibold tracking-wide">
                  {currentText}
                </span>
                <span className="w-0.5 h-3.5 bg-[#2D1B69] animate-pulse inline-block" />
              </div>
            </div>

            {/* 4. Sub-headline Narrative */}
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-[62ch] mb-9 font-normal">
              Pengembang antarmuka web modern yang berdedikasi menciptakan pengalaman pengguna yang cepat,
              estetis, dan responsif melalui kode yang bersih serta arsitektur komponen yang terstruktur.
            </p>

            {/* 5. Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-base font-semibold text-white bg-gradient-to-r from-[#211640] to-[#3B1F66] hover:from-[#191032] hover:to-[#2F1853] shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
              >
                <span>Ajak Kolaborasi</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-semibold text-[#0F172A] bg-white/70 hover:bg-white border border-white/80 transition-all duration-200 hover-lift active:scale-95 shadow-xs"
              >
                <span>Lihat Proyek</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-[#475569]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Enters From RIGHT (Simultaneous Entrance with Left Side) */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end animate-slide-in-right">
            
            {/* Flex Container: Profile Photo with Framework Icons Flanking the RIGHT SIDE with Generous Spacing */}
            <div className="flex items-center gap-6 sm:gap-8 lg:gap-9">
              
              {/* Profile Photo Card (Plain, Clean, Detached from Icons) */}
              <div className="w-[240px] sm:w-[280px] md:w-[310px] aspect-square rounded-3xl overflow-hidden shadow-xl border-2 border-white/85 bg-white/40 shrink-0 transition-transform duration-300 hover:scale-[1.01]">
                <img
                  src="/profile.jpg"
                  alt="Foto Profil Muhammad Affan Fahrezi"
                  className="w-full h-full object-cover object-[center_28%]"
                  loading="eager"
                />
              </div>

              {/* ALL 4 Framework Icons Placed to the RIGHT SIDE (No White Box, Generous Spacing, Rotating & Swaying) */}
              <div
                className="flex flex-col gap-6 sm:gap-7 shrink-0 select-none items-center"
                aria-label="Framework Frontend Favorit"
              >
                
                {/* 1. React.js: Memutar (Spinning 360°, Tanpa Box Putih) */}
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

                {/* 2. Tailwind CSS: Gerak Kanan-Kiri Saja (Horizontal Sway, Tanpa Box Putih) */}
                <div
                  className="animate-sway-x-1 hover:scale-125 transition-transform duration-200 cursor-pointer"
                  title="Tailwind CSS (Gerak Kanan-Kiri)"
                >
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-[#06B6D4] drop-shadow-md" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                    <path d="M8 12.8c1.333-2.667 3.333-4 6-4 3.333 0 5.333 2 6 6 .667 4 2.667 6 6 6-1.333 2.667-3.333 4-6 4-3.333 0-5.333-2-6-6-.667-4-2.667-6-6-6zm-8 8c1.333-2.667 3.333-4 6-4 3.333 0 5.333 2 6 6 .667 4 2.667 6 6 6-1.333 2.667-3.333 4-6 4-3.333 0-5.333-2-6-6-.667-4-2.667-6-6-6z" />
                  </svg>
                </div>

                {/* 3. Vue.js: Memutar Berlawanan Arah (Reverse Spin, Tanpa Box Putih) */}
                <div
                  className="animate-spin-reverse hover:scale-125 transition-transform duration-200 cursor-pointer"
                  title="Vue.js (Memutar)"
                >
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-md" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <path d="M2.667 4.667L16 27.733 29.333 4.667h-5.066L16 19.2 7.733 4.667H2.667z" fill="#42B883" />
                    <path d="M7.733 4.667L16 19.2l8.267-14.533h-4.8L16 11.2l-3.467-6.533H7.733z" fill="#35495E" />
                  </svg>
                </div>

                {/* 4. JavaScript: Gerak Kanan-Kiri Saja (Horizontal Sway, Tanpa Box Putih) */}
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
