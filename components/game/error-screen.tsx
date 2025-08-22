"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useGameActions } from "@/hooks/use-game-actions"

interface ErrorScreenProps {
  error: string
  onRetry?: () => void
  showHomeButton?: boolean
}

export function ErrorScreen({ error, onRetry, showHomeButton = true }: ErrorScreenProps) {
  const { resetGame } = useGameActions()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 p-4 flex items-center justify-center">
      <Card className="max-w-2xl w-full bg-slate-800/50 border-slate-700 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <CardTitle className="text-2xl text-white mb-2">¡Algo salió mal!</CardTitle>
          <p className="text-slate-300">Ha ocurrido un error inesperado en tu aventura.</p>
        </CardHeader>

        <CardContent className="space-y-6">
          <Alert variant="destructive">
            <span className="mr-2">⚠️</span>
            <AlertDescription className="text-base">{error}</AlertDescription>
          </Alert>

          <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
            <h3 className="text-white font-semibold mb-2">¿Qué puedes hacer?</h3>
            <ul className="text-slate-300 space-y-1 text-sm">
              <li>• Verifica tu conexión a internet</li>
              <li>• Intenta recargar la página</li>
              <li>• Si el problema persiste, reinicia el juego</li>
            </ul>
          </div>

          <div className="flex gap-4 justify-center">
            {onRetry && (
              <Button
                onClick={onRetry}
                variant="outline"
                className="border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white bg-transparent"
              >
                <span className="mr-2">🔄</span>
                Reintentar
              </Button>
            )}

            {showHomeButton && (
              <Button onClick={resetGame} className="bg-purple-600 hover:bg-purple-700 text-white">
                <span className="mr-2">🏠</span>
                Volver al Inicio
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
