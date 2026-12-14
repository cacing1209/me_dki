import { useEffect, useRef } from 'react'

// One shared IntersectionObserver for every reveal-on-scroll element on the
// page. Each observed node flips `data-reveal` to "in" once and is dropped —
// the actual animation is a CSS transition, so no JS runs per frame.
let observer: IntersectionObserver | null = null

function getObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === 'undefined') return null
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Reveal on entry, and also when the element already sits above the
        // viewport: an anchor jump (#contact) scrolls past whole sections
        // that would otherwise stay invisible until scrolled back to.
        const scrolledPast = entry.boundingClientRect.bottom < 0
        if (!entry.isIntersecting && !scrolledPast) continue
        entry.target.setAttribute('data-reveal', 'in')
        observer!.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -60px 0px', threshold: 0 },
  )
  return observer
}

/**
 * Attach to any element to fade/slide it in when it scrolls into view.
 * Offsets come from the `--rx` / `--ry` / `--rs` custom properties set in the
 * element's own style, so the hook itself stays allocation-free.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = getObserver()
    if (!io) {
      el.setAttribute('data-reveal', 'in')
      return
    }
    io.observe(el)
    return () => io.unobserve(el)
  }, [])

  return ref
}
