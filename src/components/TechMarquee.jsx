export default function TechMarquee() {
  const technologies = [
    {
      name: 'HTML5',
      badge: 'Markup',
      color: '#E34F26',
      bgColor: 'rgba(227, 79, 38, 0.08)',
      icon: (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M5.333 4l2.134 24 8.533 2.667 8.533-2.667 2.134-24H5.333z" fill="#E34F26" />
          <path d="M16 28.267l6.8-2.134 1.733-19.466H16V28.267z" fill="#EF652A" />
          <path d="M16 11.2h4.533l-.266 3.2H16v2.667h3.733l-.8 8-2.933.8V28.8l5.2-1.6 1.067-12.8H16v-3.2zm-4.8 0H16V8H8.267l.533 6.4H16v-3.2z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      name: 'CSS3',
      badge: 'Styling',
      color: '#1572B6',
      bgColor: 'rgba(21, 114, 182, 0.08)',
      icon: (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M5.333 4l2.134 24 8.533 2.667 8.533-2.667 2.134-24H5.333z" fill="#1572B6" />
          <path d="M16 28.267l6.8-2.134 1.733-19.466H16V28.267z" fill="#33A9DC" />
          <path d="M16 11.2h4.533l-.266 3.2H16v2.667h3.733l-.8 8-2.933.8V28.8l5.2-1.6 1.067-12.8H16v-3.2zm-4.8 0H16V8H8.267l.533 6.4H16v-3.2z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      name: 'JavaScript',
      badge: 'Language',
      color: '#F7DF1E',
      bgColor: 'rgba(247, 223, 30, 0.12)',
      icon: (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#F7DF1E" />
          <path d="M18.667 25.067c.933.533 2.133.933 3.466.933 3.067 0 5.067-1.6 5.067-4.4 0-2.533-1.467-3.733-3.867-4.8l-.8-.333c-1.467-.667-2.133-1.2-2.133-2.267 0-1.067.8-1.867 2.267-1.867 1.066 0 2 .4 2.666.8l.8-2.533c-.8-.533-1.866-.8-3.333-.8-3.2 0-5.067 1.867-5.067 4.267 0 2.266 1.334 3.6 3.6 4.533l.8.333c1.467.667 2.4 1.2 2.4 2.534 0 1.2-.933 2.133-2.533 2.133-1.467 0-2.667-.533-3.467-1.2l-.867 2.667zm-10.4 1.066h3.466v-10h3.2v-2.8H8.267v12.8z" fill="#0F172A" />
        </svg>
      ),
    },
    {
      name: 'Tailwind CSS',
      badge: 'Framework',
      color: '#06B6D4',
      bgColor: 'rgba(6, 182, 212, 0.08)',
      icon: (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M8 12.8c1.333-2.667 3.333-4 6-4 3.333 0 5.333 2 6 6 .667 4 2.667 6 6 6-1.333 2.667-3.333 4-6 4-3.333 0-5.333-2-6-6-.667-4-2.667-6-6-6zm-8 8c1.333-2.667 3.333-4 6-4 3.333 0 5.333 2 6 6 .667 4 2.667 6 6 6-1.333 2.667-3.333 4-6 4-3.333 0-5.333-2-6-6-.667-4-2.667-6-6-6z" fill="#06B6D4" />
        </svg>
      ),
    },
    {
      name: 'React',
      badge: 'Library',
      color: '#61DAFB',
      bgColor: 'rgba(97, 218, 251, 0.08)',
      icon: (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(30 16 16)" stroke="#0284C7" strokeWidth="1.8" />
          <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(90 16 16)" stroke="#0284C7" strokeWidth="1.8" />
          <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(150 16 16)" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="2.2" fill="#0284C7" />
        </svg>
      ),
    },
    {
      name: 'Next.js',
      badge: 'Framework',
      color: '#000000',
      bgColor: 'rgba(0, 0, 0, 0.08)',
      icon: (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="16" cy="16" r="15" fill="#0F172A" />
          <path d="M22.5 23.5L13.2 11H11v11h2.2v-7.8l7.8 10.4c.5-.3 1-.7 1.5-1.1zM20.2 11h2.2v8.5l-2.2-3V11z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      name: 'Vue.js',
      badge: 'Framework',
      color: '#42B883',
      bgColor: 'rgba(66, 184, 131, 0.08)',
      icon: (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M2.667 4.667L16 27.733 29.333 4.667h-5.066L16 19.2 7.733 4.667H2.667z" fill="#42B883" />
          <path d="M7.733 4.667L16 19.2l8.267-14.533h-4.8L16 11.2l-3.467-6.533H7.733z" fill="#35495E" />
        </svg>
      ),
    },
  ]

  return (
    <div className="w-full pt-8 pb-12 overflow-hidden" aria-label="Daftar Ikon Frontend">
      {/* Infinite Marquee Container */}
      <div className="tech-marquee py-3" role="region" aria-label="Animasi Ikon Teknologi">
        <div className="tech-marquee__track flex items-center gap-5">
          
          {/* Primary Track */}
          <div className="flex items-center gap-5">
            {technologies.map((tech, index) => (
              <div
                key={`primary-${tech.name}-${index}`}
                className="flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-white/70 backdrop-blur-md border border-white/80 hover-lift cursor-pointer shadow-xs min-w-[195px] group hover:bg-white/90 transition-all"
              >
                <div
                  className="w-10 h-10 rounded-xl bg-white/90 border border-white/90 flex items-center justify-center p-1.5 transition-transform duration-200 group-hover:scale-105 shadow-2xs"
                  style={{ backgroundColor: tech.bgColor }}
                >
                  {tech.icon}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-bold text-[#0F172A] tracking-tight group-hover:text-[#2D1B69] transition-colors">
                    {tech.name}
                  </span>
                  <span className="text-xs font-mono font-medium text-[#64748B]">
                    {tech.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Secondary Track */}
          <div className="flex items-center gap-5" aria-hidden="true">
            {technologies.map((tech, index) => (
              <div
                key={`secondary-${tech.name}-${index}`}
                className="flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-white/70 backdrop-blur-md border border-white/80 hover-lift cursor-pointer shadow-xs min-w-[195px] group hover:bg-white/90 transition-all"
                tabIndex={-1}
              >
                <div
                  className="w-10 h-10 rounded-xl bg-white/90 border border-white/90 flex items-center justify-center p-1.5 transition-transform duration-200 group-hover:scale-105 shadow-2xs"
                  style={{ backgroundColor: tech.bgColor }}
                >
                  {tech.icon}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-bold text-[#0F172A] tracking-tight group-hover:text-[#2D1B69] transition-colors">
                    {tech.name}
                  </span>
                  <span className="text-xs font-mono font-medium text-[#64748B]">
                    {tech.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}
