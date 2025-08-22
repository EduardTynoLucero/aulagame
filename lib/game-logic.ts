// Game logic and validation utilities
export interface Scene {
  id: number
  scene_number: number
  title: string
  description: string
  question: string
  correct_answer: string
  answer_type: "text" | "number" | "multiple_choice"
  hint: string
  is_active: boolean
}

export interface GameSession {
  id: number
  player_id: number
  current_scene: number
  is_completed: boolean
  start_time: string
  completion_time?: string
  total_attempts: number
}

export interface Player {
  id: number
  username: string
  email?: string
  created_at: string
}

export function validateAnswer(userAnswer: string, correctAnswer: string, answerType: string): boolean {
  const normalizedUser = userAnswer.trim().toUpperCase()
  const normalizedCorrect = correctAnswer.trim().toUpperCase()

  switch (answerType) {
    case "number":
      return Number.parseInt(normalizedUser) === Number.parseInt(normalizedCorrect)
    case "text":
      return normalizedUser === normalizedCorrect
    case "multiple_choice":
      return normalizedUser === normalizedCorrect
    default:
      return false
  }
}

export function calculateScore(totalAttempts: number, hintsUsed: number, completionTime: number): number {
  const baseScore = 1000
  const attemptPenalty = Math.max(0, (totalAttempts - 5) * 50)
  const hintPenalty = hintsUsed * 25
  const timePenalty = Math.max(0, (completionTime - 300) * 2) // Penalty after 5 minutes

  return Math.max(100, baseScore - attemptPenalty - hintPenalty - timePenalty)
}
