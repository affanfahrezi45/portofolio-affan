export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      className="w-full py-8 border-t border-[#FAD7BD]/75 bg-[#FFF5EC]"
      role="contentinfo"
      aria-label="Footer Website"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono-label text-xs text-[#3A1F1D]/60">
          © 2026 Muhammad Affan Fahrezi
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono-label text-xs uppercase tracking-wider text-[#3A1F1D]/75">
          <a
            href="https://github.com/affanfahrezi45"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E06D44] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-affan-fahrezi-3b8857416"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E06D44] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://instagram.com/affanfahrezii"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E06D44] transition-colors"
          >
            Instagram
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-[#3A1F1D] hover:text-[#E06D44] transition-colors cursor-pointer"
            aria-label="Kembali ke paling atas"
          >
            Ke Atas ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
