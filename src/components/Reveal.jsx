import { useEffect, useRef, useState } from 'react'

export default function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'mask',
  as: Tag = 'div',
}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    let observer
    const checkVisible = () => {
      const rect = node.getBoundingClientRect()
      if (rect.top <= window.innerHeight + 60 && rect.bottom >= 0) {
        setIsVisible(true)
        if (observer) observer.disconnect()
        window.removeEventListener('scroll', checkVisible)
        return true
      }
      return false
    }

    if (checkVisible()) return

    window.addEventListener('scroll', checkVisible, { passive: true })

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
            window.removeEventListener('scroll', checkVisible)
          }
        },
        { threshold: 0.01, rootMargin: '60px 0px 60px 0px' }
      )
      observer.observe(node)
    }

    return () => {
      if (observer) observer.disconnect()
      window.removeEventListener('scroll', checkVisible)
    }
  }, [])

  const baseClass = variant === 'mask' ? 'reveal-mask' : 'reveal-on-scroll'
  const delayStyle = delay
    ? variant === 'mask'
      ? { animationDelay: `${delay}ms` }
      : { transitionDelay: `${delay}ms` }
    : undefined

  return (
    <Tag
      ref={ref}
      className={`${baseClass} ${isVisible ? 'is-visible' : ''} ${className}`}
      style={delayStyle}
    >
      {children}
    </Tag>
  )
}
