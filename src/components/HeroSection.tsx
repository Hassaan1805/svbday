import { Section } from './Section'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-[#0B0B0C]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(79,70,229,0.18),transparent_48%)]" />
      <div className="absolute left-[-8rem] top-24 h-48 w-80 rounded-full border border-white/10 bg-gradient-to-r from-indigo-500/20 to-transparent blur-sm" />
      <div className="absolute bottom-16 right-[-6rem] h-40 w-72 rounded-full border border-white/10 bg-gradient-to-r from-slate-200/10 to-transparent blur-sm" />
      <Section className="relative pt-24 md:pt-32">
        <div className="max-w-3xl opacity-0 motion-safe:animate-fadeUp">
          <p className="mb-6 text-sm uppercase tracking-[0.2em] text-[#A1A1AA]">A day worth keeping</p>
          <h1 className="font-serif text-5xl leading-tight text-[#EAEAEA] md:text-7xl">Happy Birthday SV</h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#A1A1AA] md:text-xl">
            Not a polished corporate landing page. Just your people, your jokes, your memories, and the kind of
            love that shows up in honest messages.
          </p>
        </div>
      </Section>
    </section>
  )
}
