import { useState } from 'react'

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Project', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FFF5EC]/90 backdrop-blur-md border-b border-[#FAD7BD]/75">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between">
        <a
          href="#home"
          className="inline-flex items-center p-1 group rounded-sm"
          aria-label="Kembali ke Beranda"
        >
          <img
            src="/logo-sky.png"
            alt="Logo Website"
            className="h-7 sm:h-8 w-auto object-contain grayscale contrast-125 brightness-75 opacity-85 group-hover:opacity-100 group-hover:brightness-50 transition-all duration-300"
          />
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Navigasi Utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#3A1F1D]/75 hover:text-[#3A1F1D] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono-label uppercase tracking-wider text-[#FFF5EC] bg-[#E06D44] hover:bg-[#3A1F1D] transition-colors"
          >
            Mulai Diskusi
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden p-2 -mr-2 text-[#3A1F1D] hover:text-[#E06D44] transition-colors"
          aria-controls="mobile-menu"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <nav
          id="mobile-menu"
          className="md:hidden border-t border-[#FAD7BD]/75 bg-[#FFF5EC] px-4 sm:px-6 py-5 flex flex-col gap-3"
          aria-label="Navigasi Mobile"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-editorial text-[#3A1F1D] py-1.5 border-b border-[#FAD7BD]/45"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-2 inline-flex items-center justify-center py-3 px-5 rounded-full text-xs font-mono-label uppercase tracking-wider text-[#FFF5EC] bg-[#E06D44]"
          >
            Mulai Diskusi
          </a>
        </nav>
      )}
    </header>
  )
}
