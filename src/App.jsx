import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import TechMarquee from './components/TechMarquee'
import TechCategories from './components/TechCategories'
import ProjectsSection from './components/ProjectsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import Reveal from './components/Reveal'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col text-[#0F172A]">
      {/* Header & Sticky Navigation (Direct Entrance Animation) */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Section 1: Hero Section with Direct Staggered Entrance, Casual Typing & Right-Side Icons */}
        <HeroSection />

        {/* Section 2: About Me Narrative */}
        <AboutSection />

        {/* Section 3: Tech Stack & Keahlian */}
        <section
          id="skills"
          className="py-16 md:py-24 relative"
          aria-label="Keahlian dan Tech Stack Frontend"
        >
          {/* Section Main Header */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2">
            <Reveal className="flex flex-col items-start">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2D1B69] mb-2 px-3.5 py-1 rounded-full bg-white/70 backdrop-blur-md border border-white/80 shadow-2xs">
                Keahlian & Penguasaan Teknologi
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                Tech Stack Frontend
              </h2>
              <p className="text-base sm:text-lg text-[#475569] mt-2 max-w-[65ch]">
                Kumpulan teknologi, framework, dan pustaka frontend yang saya gunakan dalam membangun antarmuka web yang interaktif, aksesibel, dan berkinerja tinggi.
              </p>
            </Reveal>
          </div>

          {/* Infinite Marquee */}
          <Reveal delay={100}>
            <TechMarquee />
          </Reveal>

          {/* Categorized Tech Stack Grid */}
          <TechCategories />
        </section>

        {/* Section 4: Portofolio & Proyek Pilihan (Showcase Hasil Karya) */}
        <ProjectsSection />

        {/* Section 5: Contact Section (Lets Connect & Interactive Message Form) */}
        <ContactSection />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  )
}
