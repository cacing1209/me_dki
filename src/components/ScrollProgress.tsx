import { useEffect, useRef } from 'react'

// A scroll listener that only writes one `transform` per frame. Framer's
// useSpring kept a rAF loop alive for the whole session; this one allocates
// nothing while idle.
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0

    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      el.style.transform = `scaleX(${p})`
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      ref={ref}
      className="fixed top-0 right-0 left-0 z-[100] h-[2px] origin-left will-change-transform"
      style={{
        transform: 'scaleX(0)',
        background: 'linear-gradient(90deg, #b347ff, #5af7ff, #ff3df0, #c6ff00)',
      }}
    />
  )
}
