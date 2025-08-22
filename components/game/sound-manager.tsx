"use client"

import { useEffect, useRef } from "react"
import { useGame } from "@/contexts/game-context"

export function SoundManager() {
  const { state } = useGame()
  const audioContextRef = useRef<AudioContext | null>(null)

  useEffect(() => {
    // Initialize audio context on user interaction
    const initAudio = () => {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
      }
    }

    document.addEventListener("click", initAudio, { once: true })
    return () => document.removeEventListener("click", initAudio)
  }, [])

  const playSound = (frequency: number, duration: number, type: OscillatorType = "sine") => {
    if (!audioContextRef.current) return

    const oscillator = audioContextRef.current.createOscillator()
    const gainNode = audioContextRef.current.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContextRef.current.destination)

    oscillator.frequency.setValueAtTime(frequency, audioContextRef.current.currentTime)
    oscillator.type = type

    gainNode.gain.setValueAtTime(0.1, audioContextRef.current.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + duration)

    oscillator.start(audioContextRef.current.currentTime)
    oscillator.stop(audioContextRef.current.currentTime + duration)
  }

  // Play sounds based on game state changes
  useEffect(() => {
    if (state.isGameStarted && state.currentScene === 1) {
      // Welcome sound
      playSound(440, 0.2)
    }
  }, [state.isGameStarted])

  useEffect(() => {
    if (state.isGameCompleted) {
      // Victory sound sequence
      setTimeout(() => playSound(523, 0.2), 0)
      setTimeout(() => playSound(659, 0.2), 200)
      setTimeout(() => playSound(784, 0.4), 400)
    }
  }, [state.isGameCompleted])

  return null
}
