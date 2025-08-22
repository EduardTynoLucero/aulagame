"use client"

import { useEffect } from "react"
import { useGame } from "@/contexts/game-context"
import { useGameActions } from "@/hooks/use-game-actions"

import { WelcomeScreen } from "./welcome-screen"
import { LoadingScreen } from "./loading-screen"
import { ErrorScreen } from "./error-screen"
import { GameComplete } from "./game-complete"
import { SceneOne } from "./scene-one"
import { SceneTwo } from "./scene-two"
import { SceneThree } from "./scene-three"
import { SceneFour } from "./scene-four"
import { SceneFive } from "./scene-five"

export function GameRouter() {
  const { state } = useGame()
  const { loadScene } = useGameActions()

  // Load scene when game starts or scene changes
  useEffect(() => {
    if (state.isGameStarted && !state.currentSceneData && !state.isLoading && !state.isGameCompleted) {
      loadScene(state.currentScene)
    }
  }, [
    state.isGameStarted,
    state.currentScene,
    state.currentSceneData,
    state.isLoading,
    state.isGameCompleted,
    loadScene,
  ])

  // Show error screen
  if (state.error && !state.isLoading) {
    return <ErrorScreen error={state.error} onRetry={() => loadScene(state.currentScene)} />
  }

  // Show loading screen
  if (state.isLoading && !state.currentSceneData) {
    return <LoadingScreen message="Cargando escena..." />
  }

  // Show game complete screen
  if (state.isGameCompleted) {
    return <GameComplete />
  }

  // Show welcome screen if game hasn't started
  if (!state.isGameStarted) {
    return <WelcomeScreen />
  }

  // Show appropriate scene based on current scene number
  if (state.currentSceneData) {
    switch (state.currentScene) {
      case 1:
        return <SceneOne />
      case 2:
        return <SceneTwo />
      case 3:
        return <SceneThree />
      case 4:
        return <SceneFour />
      case 5:
        return <SceneFive />
      default:
        return <ErrorScreen error="Escena no encontrada" />
    }
  }

  // Fallback loading screen
  return <LoadingScreen message="Preparando aventura..." />
}
