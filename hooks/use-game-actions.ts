"use client"

import { useGame } from "@/contexts/game-context"
import { useCallback } from "react"
import { gameAnalytics } from "@/lib/analytics"

export function useGameActions() {
  const { state, dispatch } = useGame()

  const startGame = useCallback(
    async (username: string, email?: string) => {
      dispatch({ type: "SET_LOADING", payload: true })

      try {
        const response = await fetch("/api/game/start", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username, email }),
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || "Failed to start game")
        }

        dispatch({
          type: "START_GAME",
          payload: {
            sessionId: data.sessionId,
            playerId: data.playerId,
            username,
          },
        })

        gameAnalytics.track({
          event: "game_started",
          sceneNumber: 1,
        })

        // Load first scene
        await loadScene(1)
      } catch (error) {
        dispatch({
          type: "SET_ERROR",
          payload: error instanceof Error ? error.message : "Failed to start game",
        })
      }
    },
    [dispatch],
  )

  const loadScene = useCallback(
    async (sceneNumber: number) => {
      dispatch({ type: "SET_LOADING", payload: true })

      try {
        const response = await fetch(`/api/game/scene/${sceneNumber}`)
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || "Failed to load scene")
        }

        dispatch({ type: "LOAD_SCENE", payload: data.scene })

        gameAnalytics.track({
          event: "scene_loaded",
          sceneNumber,
        })
      } catch (error) {
        dispatch({
          type: "SET_ERROR",
          payload: error instanceof Error ? error.message : "Failed to load scene",
        })
      }
    },
    [dispatch],
  )

  const submitAnswer = useCallback(
    async (answer: string) => {
      if (!state.sessionId || !state.currentSceneData) {
        dispatch({ type: "SET_ERROR", payload: "Game session not found" })
        return
      }

      dispatch({ type: "SUBMIT_ANSWER_START" })

      try {
        const response = await fetch("/api/game/answer", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            sessionId: state.sessionId,
            sceneNumber: state.currentSceneData.scene_number,
            answer,
            hintsUsed: state.hintsUsed,
          }),
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || "Failed to submit answer")
        }

        gameAnalytics.track({
          event: "answer_submitted",
          sceneNumber: state.currentSceneData.scene_number,
          success: data.correct,
          attempts: state.totalAttempts + 1,
          hintsUsed: state.hintsUsed,
        })

        if (data.correct) {
          dispatch({
            type: "SUBMIT_ANSWER_SUCCESS",
            payload: {
              correct: true,
              nextScene: data.nextScene,
              gameComplete: data.gameComplete,
            },
          })

          if (data.gameComplete) {
            gameAnalytics.track({
              event: "game_completed",
              sceneNumber: state.currentSceneData.scene_number,
              attempts: state.totalAttempts + 1,
              hintsUsed: state.hintsUsed,
            })
          } else {
            gameAnalytics.track({
              event: "scene_completed",
              sceneNumber: state.currentSceneData.scene_number,
            })
          }

          // Load next scene if not game complete
          if (!data.gameComplete && data.nextScene) {
            setTimeout(() => loadScene(data.nextScene), 1500)
          }
        } else {
          dispatch({
            type: "SUBMIT_ANSWER_ERROR",
            payload: data.message || "Incorrect answer",
          })
        }
      } catch (error) {
        dispatch({
          type: "SUBMIT_ANSWER_ERROR",
          payload: error instanceof Error ? error.message : "Failed to submit answer",
        })
      }
    },
    [state.sessionId, state.currentSceneData, state.hintsUsed, state.totalAttempts, dispatch, loadScene],
  )

  const useHint = useCallback(() => {
    dispatch({ type: "USE_HINT" })

    if (state.currentSceneData) {
      gameAnalytics.track({
        event: "hint_used",
        sceneNumber: state.currentSceneData.scene_number,
        hintsUsed: state.hintsUsed + 1,
      })
    }
  }, [dispatch, state.currentSceneData, state.hintsUsed])

  const resetGame = useCallback(() => {
    dispatch({ type: "RESET_GAME" })

    gameAnalytics.track({
      event: "game_reset",
    })
    gameAnalytics.reset()
  }, [dispatch])

  return {
    startGame,
    loadScene,
    submitAnswer,
    useHint,
    resetGame,
  }
}
