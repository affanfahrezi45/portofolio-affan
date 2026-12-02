import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import TechMarquee from './components/TechMarquee'
import TechCategories from './components/TechCategories'
import ProjectsSection from './components/ProjectsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF5EC] text-[#3A1F1D]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />

        <section
          id="skills"
          className="py-20 md:py-28 border-t border-[#FAD7BD]/75"
          aria-label="Keahlian dan Tech Stack Frontend"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
              <div className="lg:col-span-7">
                <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#3A1F1D]/60 mb-3">
                  02 / Tech Stack
                </p>
                <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#3A1F1D] leading-[1.05]">
                  Alat yang saya pakai <span className="italic text-[#E06D44]">sehari-hari.</span>
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-[#3A1F1D]/75 leading-relaxed">
                Fokus di ekosistem React dan CSS modern untuk menjaga antarmuka tetap cepat, rapi, dan mudah dirawat.
              </p>
            </div>
          </div>

          <TechMarquee />
          <TechCategories />
        </section>

        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
