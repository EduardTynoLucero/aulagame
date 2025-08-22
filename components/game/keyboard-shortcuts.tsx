"use client"

import { useEffect, useCallback } from "react"
import { useGame } from "@/contexts/game-context"

export function KeyboardShortcuts() {
  const { state, dispatch } = useGame()

  const handleHintRequest = useCallback(() => {
    if (state.currentSceneData && !state.showHint) {
      dispatch({ type: "USE_HINT" })
    }
  }, [state.currentSceneData, state.showHint, dispatch])

  const handleGameReset = useCallback(() => {
    dispatch({ type: "RESET_GAME" })
  }, [dispatch])

  const handleGameExit = useCallback(() => {
    if (state.isGameStarted && !state.isGameCompleted) {
      if (confirm("¿Estás seguro de que quieres reiniciar el juego?")) {
        dispatch({ type: "RESET_GAME" })
      }
    }
  }, [state.isGameStarted, state.isGameCompleted, dispatch])

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return
      }

      switch (event.key.toLowerCase()) {
        case "h":
          event.preventDefault()
          handleHintRequest()
          break
        case "r":
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault()
            handleGameReset()
          }
          break
        case "escape":
          event.preventDefault()
          handleGameExit()
          break
      }
    }

    document.addEventListener("keydown", handleKeyPress)
    return () => document.removeEventListener("keydown", handleKeyPress)
  }, [handleHintRequest, handleGameReset, handleGameExit])

  return null
}
