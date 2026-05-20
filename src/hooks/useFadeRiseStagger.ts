import { useEffect } from 'react'

export function useFadeRiseStagger(
  container: HTMLElement | null,
  options?: { selector?: string; staggerMs?: number }
) {
  useEffect(() => {
    if (!container) return

    const selector = options?.selector ?? '.fade-rise'
    const staggerMs = options?.staggerMs ?? 80

    const elements = Array.from(container.querySelectorAll<HTMLElement>(selector))
    elements.forEach((el, idx) => {
      el.style.transitionDelay = `${idx * staggerMs}ms`
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ;(entry.target as HTMLElement).classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [container, options?.selector, options?.staggerMs])
}
