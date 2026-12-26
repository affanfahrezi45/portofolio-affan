import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import TechMarquee from './components/TechMarquee'
import ProjectsSection from './components/ProjectsSection'
import CertificatesSection from './components/CertificatesSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import Reveal from './components/Reveal'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col text-[#0F172A]">
      <Navbar />

      <main className="flex-1">
        {/* 1. Hero: Perkenalan Utama */}
        <HeroSection />

        {/* 2. About */}
        <AboutSection />

        {/* 3. Skills / Tech Stack */}
        <section
          id="skills"
          className="scroll-mt-16 py-20 md:py-28 lg:min-h-[75vh] lg:flex lg:flex-col lg:justify-center relative"
          aria-label="Keahlian dan Tech Stack Frontend"
        >
          <div className="w-full max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 mb-4">
            <Reveal className="flex flex-col items-start">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2D1B69] mb-2 px-3.5 py-1 rounded-full bg-white/70 backdrop-blur-md border border-white/80 shadow-2xs">
                Tech Stack
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                Teknologi yang Digunakan
              </h2>
            </Reveal>
          </div>

          <Reveal delay={100} className="w-full">
            <TechMarquee />
          </Reveal>
        </section>

        {/* 4. Projects */}
        <ProjectsSection />

        {/* 5. Certificates */}
        <CertificatesSection />

        {/* 6. Contact */}
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
