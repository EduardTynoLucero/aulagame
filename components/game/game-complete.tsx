"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useGameProgress } from "@/hooks/use-game-progress"
import { useGameActions } from "@/hooks/use-game-actions"

export function GameComplete() {
  const { stats } = useGameProgress()
  const { resetGame } = useGameActions()

  const getPerformanceLevel = () => {
    if (stats.totalAttempts <= 5 && stats.hintsUsed === 0) return "PERFECTO"
    if (stats.totalAttempts <= 8 && stats.hintsUsed <= 2) return "EXCELENTE"
    if (stats.totalAttempts <= 12 && stats.hintsUsed <= 4) return "BUENO"
    return "COMPLETADO"
  }

  const getPerformanceColor = () => {
    const level = getPerformanceLevel()
    switch (level) {
      case "PERFECTO":
        return "bg-yellow-500"
      case "EXCELENTE":
        return "bg-green-500"
      case "BUENO":
        return "bg-blue-500"
      default:
        return "bg-purple-500"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 flex items-center justify-center">
      <Card className="max-w-2xl w-full bg-slate-800/50 border-slate-700 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="text-8xl mb-4">🎉</div>
          <CardTitle className="text-3xl text-white mb-2">¡FELICIDADES!</CardTitle>
          <p className="text-xl text-slate-300">Has escapado exitosamente del Aula 404</p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Performance badge */}
          <div className="text-center">
            <Badge className={`${getPerformanceColor()} text-white text-lg px-4 py-2`}>
              🏆 {getPerformanceLevel()}
            </Badge>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-700/50 p-4 rounded-lg text-center">
              <div className="text-4xl mb-2">🎯</div>
              <div className="text-2xl font-bold text-white">{stats.totalAttempts}</div>
              <div className="text-slate-300 text-sm">Intentos Totales</div>
            </div>

            <div className="bg-slate-700/50 p-4 rounded-lg text-center">
              <div className="text-4xl mb-2">💡</div>
              <div className="text-2xl font-bold text-white">{stats.hintsUsed}</div>
              <div className="text-slate-300 text-sm">Pistas Usadas</div>
            </div>
          </div>

          {/* Success message */}
          <div className="bg-green-900/30 border border-green-700 p-4 rounded-lg">
            <p className="text-green-200 text-center leading-relaxed">
              Has demostrado tu ingenio y habilidad para resolver acertijos. El misterio del Aula 404 ha sido resuelto
              gracias a tu perseverancia y pensamiento lógico. ¡Eres un verdadero maestro de los enigmas!
            </p>
          </div>

          {/* Play again button */}
          <div className="text-center">
            <Button onClick={resetGame} className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
              🔄 Jugar de Nuevo
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
