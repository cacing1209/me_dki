import { useEffect, useRef, useState } from 'react'

// Pointer position is written straight to `transform` from a single rAF that
// only runs while the mouse actually moves. No springs, no React state per
// frame, and no large blurred layer trailing the cursor.
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return
    setEnabled(true)
  }, [])

  useEffect(() => {
    if (!enabled) return

    let x = -100
    let y = -100
    let ringX = -100
    let ringY = -100
    let raf = 0

    const frame = () => {
      // ring lags the dot with a cheap exponential ease
      ringX += (x - ringX) * 0.18
      ringY += (y - ringY) * 0.18

      const dot = dotRef.current
      const ring = ringRef.current
      if (dot) dot.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (ring) ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`

      // stop the loop once the ring has caught up — idle costs nothing
      if (Math.abs(x - ringX) < 0.5 && Math.abs(y - ringY) < 0.5) {
        raf = 0
        return
      }
      raf = requestAnimationFrame(frame)
    }

    const move = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      if (!raf) raf = requestAnimationFrame(frame)
    }

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const interactive = target.closest(
        'a, button, input, textarea, [data-cursor="hover"]',
      )
      dotRef.current?.classList.toggle('is-hover', Boolean(interactive))
      ringRef.current?.classList.toggle('is-hover', Boolean(interactive))
    }

    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mouseover', over, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="cursor-dot pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference"
      />
      <div
        ref={ringRef}
        aria-hidden
        className="cursor-ring pointer-events-none fixed top-0 left-0 z-[9998]"
      />
    </>
  )
}
