import { useState } from 'react'

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    handle: 'github.com/affanfahrezi45',
    href: 'https://github.com/affanfahrezi45',
  },
  {
    label: 'LinkedIn',
    handle: 'linkedin.com/in/muhammad-affan-fahrezi',
    href: 'https://www.linkedin.com/in/muhammad-affan-fahrezi-3b8857416',
  },
  {
    label: 'Instagram',
    handle: '@affanfahrezii',
    href: 'https://instagram.com/affanfahrezii',
  },
]

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return
    }

    setIsSubmitted(true)
    setTimeout(() => {
      const subject = encodeURIComponent(`Pesan dari Portofolio - ${formData.name}`)
      const body = encodeURIComponent(
        `Halo Affan,\n\nNama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}`
      )
      window.open(`mailto:affanfahrezi31@gmail.com?subject=${subject}&body=${body}`, '_blank')
    }, 500)
  }

  return (
    <section
      id="contact"
      className="py-20 md:py-28 border-t border-[#FAD7BD]/75"
      aria-label="Kontak dan Kolaborasi"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#3A1F1D]/60 mb-3">
              04 / Contact
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#3A1F1D] leading-[1.05] mb-5">
              Mari terhubung & <span className="italic text-[#E06D44]">berkolaborasi.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#3A1F1D]/75 leading-relaxed mb-10 max-w-[44ch]">
              Terbuka untuk diskusi proyek web, peluang magang, atau sekadar bertukar pikiran soal frontend development.
            </p>

            <div className="divide-y divide-[#FAD7BD]/75 border-y border-[#FAD7BD]/75">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <span className="font-mono-label text-xs uppercase tracking-wider text-[#3A1F1D]/60">
                    {item.label}
                  </span>
                  <span className="text-sm font-medium text-[#3A1F1D] group-hover:text-[#E06D44] transition-colors truncate">
                    {item.handle} <span aria-hidden="true">↗</span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-name" className="font-mono-label text-xs uppercase tracking-wider text-[#3A1F1D]/75">
                Nama
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Nama lengkap kamu"
                className="w-full px-4 py-3.5 bg-[#FAD7BD]/45 border border-[#FAD7BD]/75 text-[#3A1F1D] placeholder:text-[#3A1F1D]/45 focus:outline-none focus:border-[#E06D44] focus:bg-[#FFF5EC] transition-colors text-sm sm:text-base"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="contact-email" className="font-mono-label text-xs uppercase tracking-wider text-[#3A1F1D]/75">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="email@contoh.com"
                className="w-full px-4 py-3.5 bg-[#FAD7BD]/45 border border-[#FAD7BD]/75 text-[#3A1F1D] placeholder:text-[#3A1F1D]/45 focus:outline-none focus:border-[#E06D44] focus:bg-[#FFF5EC] transition-colors text-sm sm:text-base"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="contact-message" className="font-mono-label text-xs uppercase tracking-wider text-[#3A1F1D]/75">
                Pesan
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Ceritakan singkat kebutuhan atau hal yang ingin didiskusikan..."
                className="w-full px-4 py-3.5 bg-[#FAD7BD]/45 border border-[#FAD7BD]/75 text-[#3A1F1D] placeholder:text-[#3A1F1D]/45 focus:outline-none focus:border-[#E06D44] focus:bg-[#FFF5EC] transition-colors text-sm sm:text-base resize-none"
              />
            </div>

            {isSubmitted && (
              <p className="px-4 py-3 border border-[#E06D44]/30 bg-[#E06D44]/5 text-[#E06D44] text-xs sm:text-sm font-medium">
                ✓ Terima kasih, aplikasi email kamu akan terbuka untuk mengirim pesan ini.
              </p>
            )}

            <button
              type="submit"
              className="w-full sm:w-auto sm:self-start px-8 py-3.5 rounded-full text-sm font-medium text-[#FFF5EC] bg-[#E06D44] hover:bg-[#3A1F1D] transition-colors cursor-pointer"
            >
              Kirim Pesan →
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
