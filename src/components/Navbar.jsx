import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  const handleLinkClick = () => {
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white/50 backdrop-blur-md border-b border-white/60 transition-all duration-300 animate-navbar-enter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand with Sky Blue Emblem */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group focus-visible:ring-2 focus-visible:ring-[#0EA5E9] rounded-xl p-1 transition-all"
            aria-label="Kembali ke Beranda Muhammad Affan Fahrezi"
          >
            <img
              src="/logo-sky.png"
              alt="Icon Website Affan"
              className="h-7 sm:h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-110 drop-shadow-xs"
            />
            <span className="font-extrabold text-2xl tracking-tight text-[#0F172A] group-hover:text-[#0EA5E9] transition-colors">
              Affan.
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Navigasi Utama">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 rounded-full text-sm font-semibold text-[#475569] hover:text-[#0F172A] hover:bg-white/60 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#211640] to-[#3B1F66] hover:from-[#191032] hover:to-[#2F1853] shadow-sm hover:shadow transition-all duration-200 active:scale-95"
            >
              <span>Kolaborasi</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl text-[#0F172A] hover:bg-white/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9]"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            >
              {isOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div id="mobile-menu" className="md:hidden border-b border-white/60 bg-white/80 backdrop-blur-xl px-4 pt-3 pb-6 shadow-xl">
          <nav className="flex flex-col gap-1.5" aria-label="Navigasi Mobile">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className="px-4 py-3 rounded-2xl text-base font-semibold text-[#0F172A] hover:bg-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-3 flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-full text-base font-semibold text-white bg-gradient-to-r from-[#211640] to-[#3B1F66] shadow-sm transition-colors"
            >
              <span>Kolaborasi</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
