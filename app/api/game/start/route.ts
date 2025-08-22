import { type NextRequest, NextResponse } from "next/server"
import { executeQuery } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    const { username, email } = await request.json()

    if (!username) {
      return NextResponse.json({ error: "Username is required" }, { status: 400 })
    }

    // Check if player exists, if not create new player
    let playerId
    const existingPlayer = (await executeQuery("SELECT id FROM players WHERE username = ?", [username])) as any[]

    if (existingPlayer.length > 0) {
      playerId = existingPlayer[0].id
    } else {
      const result = (await executeQuery("INSERT INTO players (username, email) VALUES (?, ?)", [
        username,
        email || null,
      ])) as any
      playerId = result.insertId
    }

    // Create new game session
    const sessionResult = (await executeQuery(
      "INSERT INTO game_sessions (player_id, current_scene, is_completed, total_attempts) VALUES (?, 1, FALSE, 0)",
      [playerId],
    )) as any

    const sessionId = sessionResult.insertId

    return NextResponse.json({
      success: true,
      sessionId,
      playerId,
      currentScene: 1,
      message: "Game started successfully!",
    })
  } catch (error) {
    console.error("Error starting game:", error)
    return NextResponse.json({ error: "Failed to start game" }, { status: 500 })
  }
}
