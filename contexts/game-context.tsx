"use client"

import type React from "react"
import { createContext, useContext, useReducer } from "react"

export interface Scene {
  id: number
  scene_number: number
  title: string
  description: string
  question: string
  answer_type: "text" | "number" | "multiple_choice"
  hint: string
  options?: { value: string; label: string }[]
}

export interface GameState {
  sessionId: number | null
  playerId: number | null
  username: string
  currentScene: number
  isGameStarted: boolean
  isGameCompleted: boolean
  currentSceneData: Scene | null
  totalAttempts: number
  hintsUsed: number
  isLoading: boolean
  error: string | null
  showHint: boolean
}

type GameAction =
  | { type: "START_GAME"; payload: { sessionId: number; playerId: number; username: string } }
  | { type: "LOAD_SCENE"; payload: Scene }
  | { type: "SUBMIT_ANSWER_START" }
  | { type: "SUBMIT_ANSWER_SUCCESS"; payload: { correct: boolean; nextScene?: number; gameComplete?: boolean } }
  | { type: "SUBMIT_ANSWER_ERROR"; payload: string }
  | { type: "USE_HINT" }
  | { type: "RESET_GAME" }
  | { type: "SET_ERROR"; payload: string }
  | { type: "SET_LOADING"; payload: boolean }

const initialState: GameState = {
  sessionId: null,
  playerId: null,
  username: "",
  currentScene: 1,
  isGameStarted: false,
  isGameCompleted: false,
  currentSceneData: null,
  totalAttempts: 0,
  hintsUsed: 0,
  isLoading: false,
  error: null,
  showHint: false,
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "START_GAME":
      return {
        ...state,
        sessionId: action.payload.sessionId,
        playerId: action.payload.playerId,
        username: action.payload.username,
        isGameStarted: true,
        currentScene: 1,
        error: null,
      }

    case "LOAD_SCENE":
      return {
        ...state,
        currentSceneData: action.payload,
        showHint: false,
        isLoading: false,
        error: null,
      }

    case "SUBMIT_ANSWER_START":
      return {
        ...state,
        isLoading: true,
        error: null,
      }

    case "SUBMIT_ANSWER_SUCCESS":
      return {
        ...state,
        isLoading: false,
        totalAttempts: state.totalAttempts + 1,
        currentScene: action.payload.nextScene || state.currentScene,
        isGameCompleted: action.payload.gameComplete || false,
        error: null,
      }

    case "SUBMIT_ANSWER_ERROR":
      return {
        ...state,
        isLoading: false,
        totalAttempts: state.totalAttempts + 1,
        error: action.payload,
      }

    case "USE_HINT":
      return {
        ...state,
        showHint: true,
        hintsUsed: state.hintsUsed + 1,
      }

    case "RESET_GAME":
      return initialState

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      }

    case "SET_LOADING":
      return {
        ...state,
        isLoading: action.payload,
      }

    default:
      return state
  }
}

const GameContext = createContext<{
  state: GameState
  dispatch: React.Dispatch<GameAction>
} | null>(null)

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState)

  return <GameContext.Provider value={{ state, dispatch }}>{children}</GameContext.Provider>
}

export function useGame() {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error("useGame must be used within a GameProvider")
  }
  return context
}
