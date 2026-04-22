import { Pause, Play } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function BackgroundAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const startPlayback = async () => {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    }

    void startPlayback()
  }, [])

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    try {
      await audio.play()
      setIsPlaying(true)
    } catch {
      setIsPlaying(false)
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/bad-munda.mp3" loop autoPlay preload="metadata" />
      <button
        type="button"
        onClick={togglePlayback}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-[#1C1C1F] bg-[#111113]/95 px-4 py-2 text-sm text-[#EAEAEA] shadow-lg shadow-black/25 transition hover:border-[#6366F1] hover:bg-[#18181B]"
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
      >
        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        <span>{isPlaying ? "Pause music" : "Play music"}</span>
      </button>
    </>
  )
}
