"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface LoadingScreenProps {
  message?: string
  progress?: number
}

export function LoadingScreen({ message = "Cargando...", progress }: LoadingScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 flex items-center justify-center">
      <Card className="max-w-md w-full bg-slate-800/50 border-slate-700 backdrop-blur-sm">
        <CardContent className="p-8 text-center space-y-6">
          <div className="text-6xl mb-4">🔮</div>

          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <span className="animate-spin text-purple-400">⏳</span>
              <h2 className="text-xl text-white font-semibold">{message}</h2>
            </div>

            {progress !== undefined && (
              <div className="space-y-2">
                <Progress value={progress} className="h-2" />
                <p className="text-slate-400 text-sm">{Math.round(progress)}% completado</p>
              </div>
            )}
          </div>

          <p className="text-slate-300 text-sm">Preparando tu aventura en el Aula 404...</p>
        </CardContent>
      </Card>
    </div>
  )
}
