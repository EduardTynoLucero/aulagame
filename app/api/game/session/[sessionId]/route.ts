import { type NextRequest, NextResponse } from "next/server"
import { executeQuery } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { sessionId: string } }) {
  try {
    const sessionId = Number.parseInt(params.sessionId)

    if (isNaN(sessionId)) {
      return NextResponse.json({ error: "Invalid session ID" }, { status: 400 })
    }

    const session = (await executeQuery(
      `SELECT gs.*, p.username 
       FROM game_sessions gs 
       JOIN players p ON gs.player_id = p.id 
       WHERE gs.id = ?`,
      [sessionId],
    )) as any[]

    if (session.length === 0) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 })
    }

    // Get attempt history
    const attempts = (await executeQuery(
      "SELECT scene_number, player_answer, is_correct, attempt_time, hints_used FROM scene_attempts WHERE session_id = ? ORDER BY attempt_time DESC",
      [sessionId],
    )) as any[]

    return NextResponse.json({
      success: true,
      session: session[0],
      attempts,
    })
  } catch (error) {
    console.error("Error fetching session:", error)
    return NextResponse.json({ error: "Failed to fetch session" }, { status: 500 })
  }
}
