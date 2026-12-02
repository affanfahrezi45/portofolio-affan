import { useState, useEffect } from 'react'

const ROLES = [
  'frontend developer',
  'react & next.js',
  'tailwind css',
  'antarmuka web bersih',
]

const FRAMEWORK_ICONS = [
  {
    name: 'React.js',
    svg: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(30 16 16)" stroke="#0284C7" strokeWidth="1.9" />
        <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(90 16 16)" stroke="#0284C7" strokeWidth="1.9" />
        <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(150 16 16)" stroke="#0284C7" strokeWidth="1.9" />
        <circle cx="16" cy="16" r="2.2" fill="#0284C7" />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    svg: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#06B6D4]" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
        <path d="M8 12.8c1.333-2.667 3.333-4 6-4 3.333 0 5.333 2 6 6 .667 4 2.667 6 6 6-1.333 2.667-3.333 4-6 4-3.333 0-5.333-2-6-6-.667-4-2.667-6-6-6zm-8 8c1.333-2.667 3.333-4 6-4 3.333 0 5.333 2 6 6 .667 4 2.667 6 6 6-1.333 2.667-3.333 4-6 4-3.333 0-5.333-2-6-6-.667-4-2.667-6-6-6z" />
      </svg>
    ),
  },
  {
    name: 'Vue.js',
    svg: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M2.667 4.667L16 27.733 29.333 4.667h-5.066L16 19.2 7.733 4.667H2.667z" fill="#42B883" />
        <path d="M7.733 4.667L16 19.2l8.267-14.533h-4.8L16 11.2l-3.467-6.533H7.733z" fill="#35495E" />
      </svg>
    ),
  },
  {
    name: 'Next.js',
    svg: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="14" fill="#3A1F1D" />
        <path d="M22 22.8L13.3 11.2H11.2V21.5H13.3V14.2L20.6 23.9C21.1 23.6 21.6 23.2 22 22.8ZM19.8 11.2H21.9V19.1L19.8 16.3V11.2Z" fill="#FFF5EC" />
      </svg>
    ),
  },
]

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const fullText = ROLES[roleIndex]
    const delay = !isDeleting
      ? typedText.length < fullText.length ? 75 : 2000
      : typedText.length > 0 ? 35 : 0

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < fullText.length) {
          setTypedText(fullText.slice(0, typedText.length + 1))
        } else {
          setIsDeleting(true)
        }
      } else if (typedText.length > 0) {
        setTypedText(fullText.slice(0, typedText.length - 1))
      } else {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % ROLES.length)
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [typedText, isDeleting, roleIndex])

  return (
    <section
      id="home"
      className="pt-10 pb-20 sm:pt-16 sm:pb-24 md:pt-24 md:pb-32"
      aria-label="Perkenalan Utama"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start">
            <div className="flex flex-wrap items-center gap-2.5 font-mono-label text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#3A1F1D]/60 mb-5">
              <span className="inline-block w-2 h-2 rounded-full bg-[#E06D44]" />
              <span>Frontend Developer</span>
              <span>•</span>
              <span>Open to Work</span>
            </div>

            <h1 className="font-editorial text-[2.6rem] sm:text-6xl lg:text-[4.85rem] text-[#3A1F1D] leading-[1.02] tracking-tight mb-5 sm:mb-6">
              Halo, saya <br />
              <span className="italic text-[#E06D44]">Muhammad Affan</span> Fahrezi.
            </h1>

            <p className="font-mono-label text-xs sm:text-sm text-[#3A1F1D]/75 mb-5 sm:mb-6 pb-4 sm:pb-5 border-b border-[#3A1F1D]/12 w-full max-w-md">
              fokus saat ini — <span className="text-[#3A1F1D] font-medium">{typedText}</span>
              <span className="inline-block w-0.5 h-3.5 bg-[#E06D44] ml-1 align-middle animate-pulse" />
            </p>

            <p className="text-sm sm:text-base lg:text-lg text-[#3A1F1D]/75 leading-relaxed max-w-[52ch] mb-8 sm:mb-10">
              Saya merancang dan menulis kode antarmuka web yang cepat, rapi, dan nyaman dipakai—mengubah ide desain menjadi halaman yang langsung bekerja baik di desktop maupun layar ponsel.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-medium text-[#FFF5EC] bg-[#E06D44] hover:bg-[#3A1F1D] transition-colors"
              >
                <span>Ajak Kolaborasi</span>
                <span aria-hidden="true">→</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium text-[#3A1F1D] border border-[#3A1F1D]/25 hover:border-[#3A1F1D] transition-colors"
              >
                <span>Lihat Project</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5 flex items-center justify-center lg:justify-end gap-5 sm:gap-7">
            <div className="w-[210px] sm:w-[270px] lg:w-[310px] aspect-square overflow-hidden border border-[#FAD7BD] bg-[#FAD7BD]/30 p-2 shrink-0">
              <img
                src="/profile.jpg"
                alt="Foto Profil Muhammad Affan Fahrezi"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                loading="eager"
              />
            </div>

            <div
              className="flex flex-col items-center gap-5 sm:gap-6 shrink-0 select-none"
              aria-label="Framework Frontend"
            >
              {FRAMEWORK_ICONS.map((item) => (
                <div
                  key={item.name}
                  className="animate-spin-smooth"
                  title={item.name}
                >
                  {item.svg}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
