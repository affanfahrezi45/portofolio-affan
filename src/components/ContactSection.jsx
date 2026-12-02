import { useState } from 'react'
import Reveal from './Reveal'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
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

    // Form submission simulation with feedback
    setIsSubmitted(true)
    setTimeout(() => {
      // Create mailto fallback link for user
      const subject = encodeURIComponent(`Pesan dari Portofolio - ${formData.name}`)
      const body = encodeURIComponent(
        `Halo Affan,\n\nNama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}`
      )
      window.open(`mailto:affanfahrezi31@gmail.com?subject=${subject}&body=${body}`, '_blank')
    }, 600)
  }

  return (
    <section
      id="contact"
      className="py-16 md:py-24 relative overflow-hidden"
      aria-label="Kontak dan Kolaborasi"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-Column Grid matching reference layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Heading, Intro & Social Pills */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Category Label */}
              <span className="font-mono text-xs font-bold tracking-widest text-[#2D1B69] uppercase mb-2 block">
                CONTACTS
              </span>

              {/* Big Heading */}
              <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight mb-4">
                Lets Connect
              </h2>

              {/* Description */}
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed mb-8 max-w-[50ch] font-normal">
                Tertarik untuk kolaborasi, magang, proyek, atau sekadar ngobrol soal teknologi dan web frontend? Jangan ragu untuk menghubungi saya.
              </p>
            </div>

            {/* Social / Contact Pills matching reference */}
            <div className="flex flex-col gap-3.5 w-full">
              
              {/* 1. GitHub Pill */}
              <a
                href="https://github.com/affanfahrezi45"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-2xl bg-white/75 backdrop-blur-md border border-white/85 shadow-2xs hover:bg-white hover:shadow-xs hover-lift transition-all flex items-center gap-3.5 text-[#0F172A] group cursor-pointer"
                aria-label="Kunjungi profil GitHub"
              >
                <div className="w-6 h-6 flex items-center justify-center text-[#475569] group-hover:text-[#0F172A] transition-colors">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </div>
                <span className="text-sm sm:text-base font-semibold group-hover:text-[#2D1B69] transition-colors truncate">
                  github.com/affanfahrezi45
                </span>
              </a>

              {/* 2. LinkedIn Pill */}
              <a
                href="https://www.linkedin.com/in/muhammad-affan-fahrezi-3b8857416"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-2xl bg-white/75 backdrop-blur-md border border-white/85 shadow-2xs hover:bg-white hover:shadow-xs hover-lift transition-all flex items-center gap-3.5 text-[#0F172A] group cursor-pointer"
                aria-label="Kunjungi profil LinkedIn"
              >
                <div className="w-6 h-6 flex items-center justify-center text-[#475569] group-hover:text-[#0A66C2] transition-colors">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.65 1.65 0 0 0 1.66-1.66 1.66 1.66 0 0 0-3.32 0 1.65 1.65 0 0 0 1.66 1.66m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                  </svg>
                </div>
                <span className="text-sm sm:text-base font-semibold group-hover:text-[#0A66C2] transition-colors truncate">
                  linkedin.com/in/muhammad-affan-fahrezi
                </span>
              </a>

              {/* 3. Instagram Pill */}
              <a
                href="https://instagram.com/affanfahrezii"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-2xl bg-white/75 backdrop-blur-md border border-white/85 shadow-2xs hover:bg-white hover:shadow-xs hover-lift transition-all flex items-center gap-3.5 text-[#0F172A] group cursor-pointer"
                aria-label="Kunjungi profil Instagram"
              >
                <div className="w-6 h-6 flex items-center justify-center text-[#475569] group-hover:text-[#E1306C] transition-colors">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
                <span className="text-sm sm:text-base font-semibold group-hover:text-[#E1306C] transition-colors truncate">
                  @affanfahrezii
                </span>
              </a>

            </div>
          </Reveal>

          {/* Right Column: Clean Interactive Contact Form */}
          <Reveal delay={120} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-3xl bg-white/60 backdrop-blur-md border border-white/80 shadow-sm flex flex-col gap-5"
            >
              {/* Form Input: Nama */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-name" className="text-sm font-semibold text-[#0F172A]">
                  Nama
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Nama kamu"
                  className="w-full px-4 py-3.5 rounded-2xl bg-white/85 backdrop-blur-md border border-white/90 text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2D1B69] focus:bg-white transition-all shadow-2xs text-sm sm:text-base"
                />
              </div>

              {/* Form Input: Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-email" className="text-sm font-semibold text-[#0F172A]">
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
                  className="w-full px-4 py-3.5 rounded-2xl bg-white/85 backdrop-blur-md border border-white/90 text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2D1B69] focus:bg-white transition-all shadow-2xs text-sm sm:text-base"
                />
              </div>

              {/* Form Input: Pesan */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="text-sm font-semibold text-[#0F172A]">
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Halo Affan, saya ingin..."
                  className="w-full px-4 py-3.5 rounded-2xl bg-white/85 backdrop-blur-md border border-white/90 text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2D1B69] focus:bg-white transition-all shadow-2xs text-sm sm:text-base resize-none"
                />
              </div>

              {/* Success Notification Alert */}
              {isSubmitted && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-center gap-2">
                  <span>✓</span>
                  <span>Terima kasih! Pesan Anda telah siap dikirim ke email Affan.</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-full text-base font-semibold text-white bg-gradient-to-r from-[#211640] to-[#3B1F66] hover:from-[#191032] hover:to-[#2F1853] shadow-md hover:shadow-lg transition-all duration-200 active:scale-98 flex items-center justify-center gap-2 cursor-pointer mt-1"
              >
                <span>Kirim Pesan →</span>
              </button>
            </form>
          </Reveal>

        </div>

      </div>
    </section>
  )
}
