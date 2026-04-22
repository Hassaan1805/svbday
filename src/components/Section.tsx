import type { ReactNode } from 'react'

type SectionProps = {
  id?: string
  children: ReactNode
  className?: string
}

export function Section({ id, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`mx-auto w-full max-w-5xl px-6 py-16 md:px-10 md:py-24 ${className}`}>
      {children}
    </section>
  )
}
