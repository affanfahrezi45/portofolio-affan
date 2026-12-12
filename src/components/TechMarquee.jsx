const TECHNOLOGIES = [
  {
    name: 'HTML5',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M5.333 4l2.134 24 8.533 2.667 8.533-2.667 2.134-24H5.333z" fill="#E34F26" />
        <path d="M16 28.267l6.8-2.134 1.733-19.466H16V28.267z" fill="#EF652A" />
        <path d="M16 11.2h4.533l-.266 3.2H16v2.667h3.733l-.8 8-2.933.8V28.8l5.2-1.6 1.067-12.8H16v-3.2zm-4.8 0H16V8H8.267l.533 6.4H16v-3.2z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'CSS3',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M5.333 4l2.134 24 8.533 2.667 8.533-2.667 2.134-24H5.333z" fill="#1572B6" />
        <path d="M16 28.267l6.8-2.134 1.733-19.466H16V28.267z" fill="#33A9DC" />
        <path d="M16 11.2h4.533l-.266 3.2H16v2.667h3.733l-.8 8-2.933.8V28.8l5.2-1.6 1.067-12.8H16v-3.2zm-4.8 0H16V8H8.267l.533 6.4H16v-3.2z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="6" fill="#F7DF1E" />
        <path d="M18.667 25.067c.933.533 2.133.933 3.466.933 3.067 0 5.067-1.6 5.067-4.4 0-2.533-1.467-3.733-3.867-4.8l-.8-.333c-1.467-.667-2.133-1.2-2.133-2.267 0-1.067.8-1.867 2.267-1.867 1.066 0 2 .4 2.666.8l.8-2.533c-.8-.533-1.866-.8-3.333-.8-3.2 0-5.067 1.867-5.067 4.267 0 2.266 1.334 3.6 3.6 4.533l.8.333c1.467.667 2.4 1.2 2.4 2.534 0 1.2-.933 2.133-2.533 2.133-1.467 0-2.667-.533-3.467-1.2l-.867 2.667zm-10.4 1.066h3.466v-10h3.2v-2.8H8.267v12.8z" fill="#0F172A" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="6" fill="#3178C6" />
        <path d="M18.6 25.1c.9.5 2.1.9 3.5.9 3.1 0 5.1-1.6 5.1-4.4 0-2.5-1.4-3.7-3.8-4.7l-.9-.4c-1.5-.6-2.1-1.1-2.1-2.2 0-1 .8-1.8 2.2-1.8 1.1 0 2 .4 2.6.8l.8-2.5c-.8-.5-1.8-.8-3.3-.8-3.1 0-5 1.9-5 4.2 0 2.3 1.3 3.6 3.6 4.5l.8.3c1.5.7 2.4 1.2 2.4 2.5 0 1.2-.9 2.1-2.5 2.1-1.5 0-2.7-.5-3.5-1.2l-.9 2.7zM6.4 15.8h4v10.2h3.4V15.8h4V13H6.4v2.8z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M8 12.8c1.333-2.667 3.333-4 6-4 3.333 0 5.333 2 6 6 .667 4 2.667 6 6 6-1.333 2.667-3.333 4-6 4-3.333 0-5.333-2-6-6-.667-4-2.667-6-6-6zm-8 8c1.333-2.667 3.333-4 6-4 3.333 0 5.333 2 6 6 .667 4 2.667 6 6 6-1.333 2.667-3.333 4-6 4-3.333 0-5.333-2-6-6-.667-4-2.667-6-6-6z" fill="#06B6D4" />
      </svg>
    ),
  },
  {
    name: 'React',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(30 16 16)" stroke="#0284C7" strokeWidth="1.8" />
        <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(90 16 16)" stroke="#0284C7" strokeWidth="1.8" />
        <ellipse cx="16" cy="16" rx="4" ry="11" transform="rotate(150 16 16)" stroke="#0284C7" strokeWidth="1.8" />
        <circle cx="16" cy="16" r="2.2" fill="#0284C7" />
      </svg>
    ),
  },
  {
    name: 'Next.js',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill="#0F172A" />
        <path d="M22.5 23.5L13.2 11H11v11h2.2v-7.8l7.8 10.4c.5-.3 1-.7 1.5-1.1zM20.2 11h2.2v8.5l-2.2-3V11z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Vue.js',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M2.667 4.667L16 27.733 29.333 4.667h-5.066L16 19.2 7.733 4.667H2.667z" fill="#42B883" />
        <path d="M7.733 4.667L16 19.2l8.267-14.533h-4.8L16 11.2l-3.467-6.533H7.733z" fill="#35495E" />
      </svg>
    ),
  },
]

function MarqueeItems({ hidden = false }) {
  return (
    <div className="flex items-center gap-3 sm:gap-5 pr-3 sm:pr-5" aria-hidden={hidden || undefined}>
      {TECHNOLOGIES.map((tech, index) => (
        <div
          key={`${hidden ? 'clone' : 'main'}-${tech.name}-${index}`}
          className="flex items-center gap-2 sm:gap-3 px-3.5 py-2 sm:px-5 sm:py-3 rounded-xl sm:rounded-2xl bg-white/70 backdrop-blur-md border border-white/85 shadow-2xs whitespace-nowrap"
        >
          {tech.icon}
          <span className="text-xs sm:text-sm font-semibold text-[#0F172A]">
            {tech.name}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function TechMarquee() {
  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 py-4 sm:py-6 overflow-hidden" aria-label="Daftar Teknologi Frontend">
      <div className="tech-marquee py-1" role="region" aria-label="Teknologi Utama">
        <div className="tech-marquee__track">
          <MarqueeItems />
          <MarqueeItems hidden />
        </div>
      </div>
    </div>
  )
}
