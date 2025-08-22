"use client"

export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
}

export function getSceneIcon(sceneNumber: number): string {
  const icons = {
    1: "🚪", // Door
    2: "📚", // Library
    3: "💻", // Binary/Computer
    4: "🔢", // Numbers
    5: "⌨️", // Keyboard
  }
  return icons[sceneNumber as keyof typeof icons] || "❓"
}

export function getSceneColor(sceneNumber: number): string {
  const colors = {
    1: "bg-blue-500",
    2: "bg-green-500",
    3: "bg-purple-500",
    4: "bg-orange-500",
    5: "bg-red-500",
  }
  return colors[sceneNumber as keyof typeof colors] || "bg-gray-500"
}

export function validateInput(value: string, type: "text" | "number" | "multiple_choice"): boolean {
  if (!value.trim()) return false

  if (type === "number") {
    return !isNaN(Number(value))
  }

  return true
}

export function normalizeAnswer(answer: string): string {
  return answer.trim().toUpperCase()
}

export function getSuccessMessage(sceneNumber: number): string {
  const messages = {
    1: "¡Excelente! Has abierto la puerta. La aventura continúa...",
    2: "¡Correcto! El libro te ha revelado el siguiente paso.",
    3: "¡Perfecto! Has descifrado el código binario.",
    4: "¡Muy bien! Has decodificado el mensaje secreto.",
    5: "¡Increíble! Has resuelto el último acertijo y escapado del Aula 404!",
  }
  return messages[sceneNumber as keyof typeof messages] || "¡Correcto!"
}

export function getErrorMessage(sceneNumber: number): string {
  const messages = {
    1: "Ese no es el número correcto. Piensa en el Día de Pi...",
    2: "Ese no es el año correcto. ¿Cuál es el más futurista?",
    3: "Esa no es la letra correcta. Revisa la conversión binaria a ASCII.",
    4: "Esa no es la palabra correcta. Cada número es una posición en el abecedario.",
    5: "Esa no es la respuesta. Piensa en palabras que suenan igual sin una letra.",
  }
  return messages[sceneNumber as keyof typeof messages] || "Respuesta incorrecta. ¡Inténtalo de nuevo!"
}
