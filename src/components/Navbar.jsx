import { useEffect, useState } from 'react'

const NAV_LINKS = [
  {
    id: 'about',
    name: 'About',
    href: '#about',
    icon: (
      <svg className="w-4 h-4 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    id: 'skills',
    name: 'Skills',
    href: '#skills',
    icon: (
      <svg className="w-4 h-4 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    id: 'projects',
    name: 'Projects',
    href: '#projects',
    icon: (
      <svg className="w-4 h-4 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7a2 2 0 012-2h5l2 2h7a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
      </svg>
    ),
  },
  {
    id: 'certificates',
    name: 'Certificates',
    href: '#certificates',
    icon: (
      <svg className="w-4 h-4 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    id: 'contact',
    name: 'Contact',
    href: '#contact',
    icon: (
      <svg className="w-4 h-4 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
]

function smoothScrollTo(targetId) {
  const target = document.getElementById(targetId)
  if (!target) return

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const offset = targetId === 'home' ? 0 : 64
  const destinationY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset)

  if (prefersReduced) {
    window.scrollTo(0, destinationY)
    return
  }

  const startY = window.scrollY
  const distance = destinationY - startY
  const duration = Math.min(420, Math.max(220, Math.abs(distance) * 0.2))
  let startTime = null

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

  const step = (timestamp) => {
    if (startTime === null) startTime = timestamp
    const elapsed = timestamp - startTime
    const progress = Math.min(elapsed / duration, 1)
    window.scrollTo({ top: startY + distance * easeOutCubic(progress), behavior: 'instant' })
    if (progress < 1) {
      window.requestAnimationFrame(step)
    }
  }

  window.requestAnimationFrame(step)
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    let ticking = false

    const updateNavState = () => {
      const y = window.scrollY
      setIsScrolled(y > 40)

      const marker = y + 200
      let current = 'home'
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id)
        if (el && el.offsetTop <= marker) {
          current = link.id
        }
      }
      setActiveId(current)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavState)
        ticking = true
      }
    }

    updateNavState()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (e, id) => {
    e.preventDefault()
    smoothScrollTo(id)
    if (id !== 'home') {
      setActiveId(id)
    }
  }

  return (
    <>
      {/* Top Navbar: Blends Seamlessly at Top, Morphs Smoothly into Floating Rounded-Rectangle on Scroll */}
      <header className="fixed top-0 inset-x-0 z-50 pointer-events-none animate-navbar-enter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex items-center justify-between md:justify-center h-20">
            {/* Brand: Smoothly fades & lifts out when scrolled */}
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, 'home')}
              aria-hidden={isScrolled}
              tabIndex={isScrolled ? -1 : 0}
              className={`md:absolute md:left-0 flex items-center group focus-visible:ring-2 focus-visible:ring-[#0EA5E9] rounded-xl p-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isScrolled
                  ? 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
                  : 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
              }`}
              aria-label="Kembali ke Beranda Muhammad Affan Fahrezi"
            >
              <span className="font-extrabold text-2xl tracking-tight text-[#0F172A] group-hover:text-[#2D1B69] transition-colors duration-300">
                Affan.
              </span>
            </a>

            {/* Desktop Navigation Links: Always centered so morphing has zero layout jump */}
            <nav
              aria-label="Navigasi Utama"
              className={`hidden md:flex items-center gap-1 lg:gap-1.5 rounded-2xl border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isScrolled
                  ? 'pointer-events-auto translate-y-1 px-2.5 py-1.5 bg-white/80 backdrop-blur-xl border-white/90 shadow-[0_12px_32px_-8px_rgba(45,27,105,0.14)]'
                  : 'pointer-events-auto translate-y-0 px-1 py-1 bg-transparent border-transparent shadow-none'
              }`}
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 ${
                      isActive
                        ? 'text-[#2D1B69] bg-[#2D1B69]/10 shadow-2xs'
                        : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/65'
                    }`}
                  >
                    {link.name}
                  </a>
                )
              })}
            </nav>

            {/* Collaborate CTA: Smoothly fades & lifts out when scrolled */}
            <div
              aria-hidden={isScrolled}
              className={`md:absolute md:right-0 flex items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isScrolled
                  ? 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
                  : 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
              }`}
            >
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, 'contact')}
                tabIndex={isScrolled ? -1 : 0}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#211640] to-[#3B1F66] hover:from-[#191032] hover:to-[#2F1853] shadow-sm hover:shadow transition-all duration-300 active:scale-95"
              >
                <span>Collaborate</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar: Smooth Always-Visible Direct Section Bar */}
      <nav
        aria-label="Navigasi Mobile"
        className="md:hidden fixed bottom-3 inset-x-3 z-50 rounded-2xl bg-white/85 backdrop-blur-xl border border-white/90 shadow-[0_12px_32px_-8px_rgba(45,27,105,0.16)] px-1.5 py-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      >
        <div className="flex items-center justify-between gap-0.5">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`flex-1 flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-xl text-[10px] font-semibold leading-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-92 ${
                  isActive
                    ? 'bg-[#2D1B69]/12 text-[#2D1B69] -translate-y-0.5 shadow-2xs'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <span className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'scale-100'}`}>
                  {link.icon}
                </span>
                <span className="truncate max-w-full">{link.name}</span>
              </a>
            )
          })}
        </div>
      </nav>
    </>
  )
}
