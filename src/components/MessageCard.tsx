import type { MemoryMessage } from '../types'

type MessageCardProps = {
  message: MemoryMessage
  index: number
}

export function MessageCard({ message, index }: MessageCardProps) {
  const delayStyle = { animationDelay: `${index * 90}ms` }

  return (
    <article
      style={delayStyle}
      className="group rounded-3xl border border-border bg-card p-6 shadow-card opacity-0 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6366F1] hover:bg-[#18181B] hover:shadow-lg hover:shadow-black/10 motion-safe:animate-fadeUp"
    >
      <p className="mb-5 whitespace-pre-line leading-relaxed text-[#EAEAEA]">{message.content}</p>
      <p className="text-sm font-medium uppercase tracking-[0.14em] text-[#A1A1AA]">{message.sender}</p>
    </article>
  )
}
