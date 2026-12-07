import Reveal from './Reveal'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <footer
      className="w-full py-7 sm:py-8 border-t border-[#2D1B69]/10 relative bg-white/35 backdrop-blur-md"
      role="contentinfo"
      aria-label="Footer Website"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Single Unified Industry-Standard Bar */}
        <Reveal className="flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Left: Copyright (Bersih Tanpa Logo Sesuai Standar Industri) */}
          <div>
            <p className="text-xs sm:text-sm text-[#475569] font-medium">
              © 2026 Muhammad Affan Fahrezi
            </p>
          </div>

          {/* Right: Social Media Icons & Back to Top */}
          <div className="flex items-center gap-3">
            
            {/* 1. LinkedIn */}
            <a
              href="https://www.linkedin.com/in/muhammad-affan-fahrezi-3b8857416"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              aria-label="Profil LinkedIn"
              className="w-9 h-9 rounded-xl bg-white/75 backdrop-blur-md border border-white/85 shadow-2xs hover:shadow-xs flex items-center justify-center text-[#475569] hover:text-[#0A66C2] hover:bg-white hover-lift hover:scale-110 transition-all cursor-pointer"
            >
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.65 1.65 0 0 0 1.66-1.66 1.66 1.66 0 0 0-3.32 0 1.65 1.65 0 0 0 1.66 1.66m1.39 9.74v-8.37H5.07v8.37h2.78z" />
              </svg>
            </a>

            {/* 2. GitHub */}
            <a
              href="https://github.com/affanfahrezi45"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              aria-label="Profil GitHub"
              className="w-9 h-9 rounded-xl bg-white/75 backdrop-blur-md border border-white/85 shadow-2xs hover:shadow-xs flex items-center justify-center text-[#475569] hover:text-[#0F172A] hover:bg-white hover-lift hover:scale-110 transition-all cursor-pointer"
            >
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>

            {/* 3. Instagram */}
            <a
              href="https://instagram.com/affanfahrezii"
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
              aria-label="Profil Instagram"
              className="w-9 h-9 rounded-xl bg-white/75 backdrop-blur-md border border-white/85 shadow-2xs hover:shadow-xs flex items-center justify-center text-[#475569] hover:text-[#E1306C] hover:bg-white hover-lift hover:scale-110 transition-all cursor-pointer"
            >
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            {/* Divider */}
            <span className="w-px h-5 bg-slate-200/80 mx-1" aria-hidden="true" />

            {/* Back to Top Pill Button */}
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#0F172A] bg-white/75 hover:bg-white border border-white/85 transition-all cursor-pointer shadow-2xs hover-lift"
              aria-label="Kembali ke bagian paling atas halaman"
            >
              <span>Kembali ke Atas</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-3.5 h-3.5 text-[#2D1B69]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>

        </Reveal>
      </div>
    </footer>
  )
}
