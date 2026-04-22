"use client"

import { memo, useState } from "react"
import { Ban, BriefcaseBusiness, Heart, PersonStanding } from "lucide-react"

type OrbitItemType = "lawyer" | "back-pain" | "not-amnas" | "pookie"
type GlowColor = "cyan" | "purple"

interface OrbitItemConfig {
  id: string
  orbitRadius: number
  size: number
  speed: number
  itemType: OrbitItemType
  phaseShift: number
  glowColor: GlowColor
  label: string
}

interface OrbitingItemProps {
  config: OrbitItemConfig
  paused: boolean
}

const iconComponents: Record<OrbitItemType, { component: () => React.JSX.Element; color: string }> = {
  lawyer: {
    component: () => <BriefcaseBusiness className="h-full w-full p-1.5" />,
    color: "#818CF8",
  },
  "back-pain": {
    component: () => <PersonStanding className="h-full w-full p-1.5" />,
    color: "#22D3EE",
  },
  "not-amnas": {
    component: () => <Ban className="h-full w-full p-1.5" />,
    color: "#A78BFA",
  },
  pookie: {
    component: () => <Heart className="h-full w-full p-1.5" />,
    color: "#67E8F9",
  },
}

const OrbitIcon = memo(({ type }: { type: OrbitItemType }) => {
  const IconComponent = iconComponents[type]?.component
  return IconComponent ? <IconComponent /> : null
})
OrbitIcon.displayName = "OrbitIcon"

const orbitItems: OrbitItemConfig[] = [
  {
    id: "lawyer",
    orbitRadius: 115,
    size: 44,
    speed: 0.8,
    itemType: "lawyer",
    phaseShift: 0,
    glowColor: "cyan",
    label: "Lawyer",
  },
  {
    id: "back-pain",
    orbitRadius: 115,
    size: 44,
    speed: 0.8,
    itemType: "back-pain",
    phaseShift: Math.PI / 2,
    glowColor: "cyan",
    label: "Back pain",
  },
  {
    id: "not-amnas",
    orbitRadius: 180,
    size: 48,
    speed: -0.55,
    itemType: "not-amnas",
    phaseShift: Math.PI,
    glowColor: "purple",
    label: "Not Amna's",
  },
  {
    id: "pookie",
    orbitRadius: 180,
    size: 48,
    speed: -0.55,
    itemType: "pookie",
    phaseShift: (3 * Math.PI) / 2,
    glowColor: "purple",
    label: "Pookie",
  },
]

const OrbitingItem = memo(({ config, paused }: OrbitingItemProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const { orbitRadius, size, itemType, label, speed, phaseShift } = config

  const orbitDuration = (Math.PI * 2) / Math.max(Math.abs(speed), 0.01)
  const normalizedPhase = ((phaseShift % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)
  const phaseDelay = -(normalizedPhase / (Math.PI * 2)) * orbitDuration

  return (
    <div
      className="pointer-events-none absolute left-1/2 top-1/2"
      style={{
        width: `${orbitRadius * 2}px`,
        height: `${orbitRadius * 2}px`,
        marginLeft: `-${orbitRadius}px`,
        marginTop: `-${orbitRadius}px`,
        zIndex: isHovered ? 40 : 12,
      }}
    >
      <div
        className="relative h-full w-full"
        style={{
          animationName: "orbit-spin",
          animationDuration: `${orbitDuration}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          animationDirection: speed < 0 ? "reverse" : "normal",
          animationDelay: `${phaseDelay}s`,
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        <div
          className="pointer-events-auto absolute left-1/2 top-0 -translate-x-1/2 transition-all duration-300 ease-out"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            width: `${size}px`,
            height: `${size}px`,
            zIndex: isHovered ? 20 : 10,
          }}
        >
          <div
            className={`relative flex h-full w-full cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#111113]/95 text-[#EAEAEA] transition-all duration-300 ${
              isHovered ? "scale-125 shadow-2xl" : "shadow-lg hover:shadow-xl"
            }`}
            style={{
              boxShadow: isHovered
                ? `0 0 30px ${iconComponents[itemType]?.color}40, 0 0 55px ${iconComponents[itemType]?.color}25`
                : undefined,
            }}
          >
            <OrbitIcon type={itemType} />
            {isHovered && (
              <div className="pointer-events-none absolute -bottom-8 left-1/2 z-[70] -translate-x-1/2 whitespace-nowrap rounded bg-[#18181B]/95 px-2 py-1 text-xs text-[#EAEAEA]">
                {label}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
})
OrbitingItem.displayName = "OrbitingItem"

const GlowingOrbitPath = memo(({ radius, glowColor = "cyan", animationDelay = 0 }: { radius: number; glowColor?: GlowColor; animationDelay?: number }) => {
  const glowColors = {
    cyan: {
      primary: "rgba(34, 211, 238, 0.35)",
      secondary: "rgba(34, 211, 238, 0.18)",
      border: "rgba(34, 211, 238, 0.28)",
    },
    purple: {
      primary: "rgba(99, 102, 241, 0.35)",
      secondary: "rgba(99, 102, 241, 0.18)",
      border: "rgba(99, 102, 241, 0.3)",
    },
  }

  const colors = glowColors[glowColor]

  return (
    <div
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        width: `${radius * 2}px`,
        height: `${radius * 2}px`,
        animationDelay: `${animationDelay}s`,
      }}
    >
      <div
        className="absolute inset-0 rounded-full animate-pulse"
        style={{
          background: `radial-gradient(circle, transparent 35%, ${colors.secondary} 72%, ${colors.primary} 100%)`,
          boxShadow: `0 0 52px ${colors.primary}, inset 0 0 44px ${colors.secondary}`,
          animation: "pulse 4s ease-in-out infinite",
          animationDelay: `${animationDelay}s`,
        }}
      />
      <div
        className="absolute inset-0 rounded-full"
        style={{
          border: `1px solid ${colors.border}`,
          boxShadow: `inset 0 0 20px ${colors.secondary}`,
        }}
      />
    </div>
  )
})
GlowingOrbitPath.displayName = "GlowingOrbitPath"

export default function OrbitingSkills() {
  const [isPaused, setIsPaused] = useState(false)

  return (
    <section className="flex w-full items-center justify-center overflow-hidden" aria-label="Orbiting highlights">
      <style>
        {`
          @keyframes orbit-spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, #374151 0%, transparent 50%), radial-gradient(circle at 75% 75%, #4B5563 0%, transparent 50%)",
          }}
        />
      </div>

      <div
        className="relative flex h-[calc(100vw-40px)] w-[calc(100vw-40px)] items-center justify-center md:h-[450px] md:w-[450px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-[#1C1C1F] bg-gradient-to-br from-[#18181B] to-[#111113] text-2xl font-semibold text-[#EAEAEA] shadow-2xl">
          <div className="absolute inset-0 rounded-full bg-indigo-500/25 blur-xl" />
          <span className="relative z-10">SV</span>
        </div>

        <GlowingOrbitPath radius={115} glowColor="cyan" animationDelay={0} />
        <GlowingOrbitPath radius={180} glowColor="purple" animationDelay={1.5} />

        {orbitItems.map((config) => {
          return <OrbitingItem key={config.id} config={config} paused={isPaused} />
        })}
      </div>
    </section>
  )
}
