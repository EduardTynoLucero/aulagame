"use client"

import { useGame } from "@/contexts/game-context"
import { useMemo } from "react"

export function useGameProgress() {
  const { state } = useGame()

  const progress = useMemo(() => {
    const totalScenes = 5
    const completedScenes = Math.max(0, state.currentScene - 1)
    const progressPercentage = (completedScenes / totalScenes) * 100

    return {
      currentScene: state.currentScene,
      totalScenes,
      completedScenes,
      progressPercentage,
      isLastScene: state.currentScene === totalScenes,
      scenesRemaining: totalScenes - completedScenes,
    }
  }, [state.currentScene])

  const stats = useMemo(() => {
    return {
      totalAttempts: state.totalAttempts,
      hintsUsed: state.hintsUsed,
      username: state.username,
      isCompleted: state.isGameCompleted,
    }
  }, [state.totalAttempts, state.hintsUsed, state.username, state.isGameCompleted])

  const canUseHint = useMemo(() => {
    return state.currentSceneData && !state.showHint
  }, [state.currentSceneData, state.showHint])

  return {
    progress,
    stats,
    canUseHint,
    showHint: state.showHint,
    currentHint: state.currentSceneData?.hint,
  }
}
