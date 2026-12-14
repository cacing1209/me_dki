import { useEffect, useRef } from 'react'

const PARTICLE_COUNT = 14

function Particles() {
  // Deterministic spread — no Math.random on every mount, no re-layout.
  const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
    const t = (i * 37) % 100
    const size = 1 + (i % 3) * 0.7
    return {
      left: t,
      size,
      hue: i % 2 ? '#5af7ff' : '#b347ff',
      duration: 20 + (i % 5) * 6,
      delay: -(i * 3),
      opacity: 0.25 + (i % 4) * 0.12,
    }
  })

  return (
    <div className="absolute inset-0">
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            bottom: '-20px',
            width: p.size * 4,
            height: p.size * 4,
            background: p.hue,
            opacity: p.opacity,
            animation: `drift ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

// Stars are static: drawn once per resize into a canvas, never re-painted on a
// rAF loop. The twinkle that used to cost a frame of work per star is gone.
function StarCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      const count = w < 768 ? 45 : 90
      for (let i = 0; i < count; i++) {
        const x = Math.random() * w
        const y = Math.random() * h
        const r = Math.random() * 1.2 + 0.2
        ctx.beginPath()
        ctx.fillStyle = `rgba(220, 210, 255, ${0.25 + Math.random() * 0.5})`
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    draw()

    let timer = 0
    const onResize = () => {
      clearTimeout(timer)
      timer = window.setTimeout(draw, 200)
    }
    window.addEventListener('resize', onResize)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 opacity-60"
    />
  )
}

export default function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-aurora" />
      <div className="absolute inset-0 bg-cyber-grid" />
      <StarCanvas />

      <Particles />

      {/* big floating blurs — CSS keyframes on the compositor, not JS */}
      <div
        className="absolute -top-24 -left-24 h-[480px] w-[480px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(179,71,255,0.45), transparent 70%)',
          filter: 'blur(70px)',
          animation: 'blob-a 22s ease-in-out infinite',
        }}
      />
      <div
        className="absolute top-1/2 right-0 h-[520px] w-[520px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(90,247,255,0.35), transparent 70%)',
          filter: 'blur(80px)',
          animation: 'blob-b 28s ease-in-out infinite',
        }}
      />

      {/* moving scanline */}
      <div
        className="absolute right-0 left-0 h-[3px] will-change-transform"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(90,247,255,0.55), transparent)',
          animation: 'scanline 9s linear infinite',
        }}
      />

      {/* vignette — themed */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 50%, var(--vignette) 100%)',
        }}
      />
    </div>
  )
}
