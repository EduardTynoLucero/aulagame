import { type NextRequest, NextResponse } from "next/server"
import { executeQuery } from "@/lib/database"
import { validateAnswer } from "@/lib/game-logic"

export async function POST(request: NextRequest) {
  try {
    const { sessionId, sceneNumber, answer, hintsUsed = 0 } = await request.json()

    if (!sessionId || !sceneNumber || answer === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Get scene information
    const scene = (await executeQuery("SELECT correct_answer, answer_type FROM scenes WHERE scene_number = ?", [
      sceneNumber,
    ])) as any[]

    if (scene.length === 0) {
      return NextResponse.json({ error: "Scene not found" }, { status: 404 })
    }

    const { correct_answer, answer_type } = scene[0]
    const isCorrect = validateAnswer(answer, correct_answer, answer_type)

    // Record the attempt
    await executeQuery(
      "INSERT INTO scene_attempts (session_id, scene_number, player_answer, is_correct, hints_used) VALUES (?, ?, ?, ?, ?)",
      [sessionId, sceneNumber, answer, isCorrect, hintsUsed],
    )

    // Update session attempts count
    await executeQuery("UPDATE game_sessions SET total_attempts = total_attempts + 1 WHERE id = ?", [sessionId])

    if (isCorrect) {
      // Move to next scene or complete game
      const nextScene = sceneNumber + 1
      const isGameComplete = nextScene > 5

      if (isGameComplete) {
        // Complete the game
        await executeQuery(
          "UPDATE game_sessions SET current_scene = ?, is_completed = TRUE, completion_time = NOW() WHERE id = ?",
          [nextScene, sessionId],
        )

        return NextResponse.json({
          success: true,
          correct: true,
          gameComplete: true,
          message: "¡Felicidades! Has escapado del Aula 404!",
        })
      } else {
        // Move to next scene
        await executeQuery("UPDATE game_sessions SET current_scene = ? WHERE id = ?", [nextScene, sessionId])

        return NextResponse.json({
          success: true,
          correct: true,
          nextScene,
          message: "¡Correcto! Avanzando a la siguiente escena...",
        })
      }
    } else {
      return NextResponse.json({
        success: true,
        correct: false,
        message: "Respuesta incorrecta. ¡Inténtalo de nuevo!",
      })
    }
  } catch (error) {
    console.error("Error processing answer:", error)
    return NextResponse.json({ error: "Failed to process answer" }, { status: 500 })
  }
}
