"use client"

import { useEffect, useRef } from "react"
import { useGame } from "@/contexts/game-context"

export function AccessibilityAnnouncer() {
  const { state } = useGame()
  const announcerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (announcerRef.current && state.currentSceneData) {
      announcerRef.current.textContent = `Escena ${state.currentScene}: ${state.currentSceneData.title}. ${state.currentSceneData.description}`
    }
  }, [state.currentScene, state.currentSceneData])

  useEffect(() => {
    if (announcerRef.current && state.error) {
      announcerRef.current.textContent = `Error: ${state.error}`
    }
  }, [state.error])

  useEffect(() => {
    if (announcerRef.current && state.isGameCompleted) {
      announcerRef.current.textContent = "¡Felicidades! Has completado el juego y escapado del Aula 404."
    }
  }, [state.isGameCompleted])

  return <div ref={announcerRef} className="sr-only" aria-live="polite" aria-atomic="true" />
}
