"use client"

import { GameRouter } from "@/components/game/game-router"
import { AnimatedBackground } from "@/components/game/animated-background"
import { SoundManager } from "@/components/game/sound-manager"
import { AccessibilityAnnouncer } from "@/components/game/accessibility-announcer"
import { KeyboardShortcuts } from "@/components/game/keyboard-shortcuts"
import { PerformanceMonitor } from "@/components/game/performance-monitor"

export default function HomePage() {
  return (
    <>
      <AnimatedBackground />
      <GameRouter />
      <SoundManager />
      <AccessibilityAnnouncer />
      <KeyboardShortcuts />
      <PerformanceMonitor />
    </>
  )
}
