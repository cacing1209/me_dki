import type { ReactNode } from 'react'
import { useReveal } from '../lib/reveal'

type Props = {
  index: string
  title: string
  subtitle?: string
  children?: ReactNode
}

export default function SectionHeading({ index, title, subtitle, children }: Props) {
  const eyebrowRef = useReveal<HTMLDivElement>()
  const titleRef = useReveal<HTMLHeadingElement>()

  return (
    <div className="mb-12 flex flex-col items-start gap-3">
      <div
        ref={eyebrowRef}
        data-reveal=""
        style={{ '--ry': '20px' } as React.CSSProperties}
        className="flex items-center gap-3 font-mono text-xs tracking-[0.4em] text-[#5af7ff] uppercase"
      >
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#5af7ff]" />
        <span>{index}</span>
        <span className="text-mist-2">// {subtitle ?? title}</span>
      </div>

      <h2
        ref={titleRef}
        data-reveal=""
        style={{ '--ry': '30px', '--rd': '0.1s' } as React.CSSProperties}
        className="font-display text-4xl leading-tight font-bold text-white sm:text-5xl md:text-6xl"
      >
        <span className="text-gradient">{title}</span>
      </h2>

      {children}
    </div>
  )
}
