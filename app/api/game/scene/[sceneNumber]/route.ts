import { type NextRequest, NextResponse } from "next/server"
import { executeQuery } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { sceneNumber: string } }) {
  try {
    const sceneNumber = Number.parseInt(params.sceneNumber)

    if (isNaN(sceneNumber) || sceneNumber < 1 || sceneNumber > 5) {
      return NextResponse.json({ error: "Invalid scene number" }, { status: 400 })
    }

    const scene = (await executeQuery(
      "SELECT id, scene_number, title, description, question, answer_type, hint FROM scenes WHERE scene_number = ? AND is_active = TRUE",
      [sceneNumber],
    )) as any[]

    if (scene.length === 0) {
      return NextResponse.json({ error: "Scene not found" }, { status: 404 })
    }

    // Add multiple choice options for scene 2 (Library)
    let options = null
    if (sceneNumber === 2) {
      options = [
        { value: "1984", label: "1984" },
        { value: "451", label: "451° Fahrenheit" },
        { value: "2001", label: "2001: Odisea en el espacio" },
      ]
    }

    return NextResponse.json({
      success: true,
      scene: {
        ...scene[0],
        options,
      },
    })
  } catch (error) {
    console.error("Error fetching scene:", error)
    return NextResponse.json({ error: "Failed to fetch scene" }, { status: 500 })
  }
}
