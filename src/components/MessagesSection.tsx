import { messages } from '../data/messages'
import { MessageCard } from './MessageCard'
import { Section } from './Section'

export function MessagesSection() {
  return (
    <Section id="messages" className="border-y border-border bg-[#0E0E10]">
      <div className="mb-12 max-w-2xl">
        <h2 className="font-serif text-3xl text-[#EAEAEA] md:text-4xl">Memories and wishes</h2>
        <p className="mt-4 leading-relaxed text-[#A1A1AA]">
          The actual messages, kept closer to how they were said, so it feels like scrolling back through the day.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {messages.map((message, index) => (
          <MessageCard key={`${message.sender}-${index}`} message={message} index={index} />
        ))}
      </div>
    </Section>
  )
}
