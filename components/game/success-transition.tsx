"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { getSuccessMessage, getSceneIcon } from "@/lib/game-utils"

interface SuccessTransitionProps {
  sceneNumber: number
  nextScene?: number
  onComplete?: () => void
  duration?: number
}

export function SuccessTransition({ sceneNumber, nextScene, onComplete, duration = 3000 }: SuccessTransitionProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 100 / (duration / 100)
        if (newProgress >= 100) {
          clearInterval(interval)
          if (onComplete) {
            setTimeout(onComplete, 500)
          }
          return 100
        }
        return newProgress
      })
    }, 100)

    return () => clearInterval(interval)
  }, [duration, onComplete])

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <Card className="max-w-md w-full bg-green-900/90 border-green-700 backdrop-blur-sm">
        <CardContent className="p-8 text-center space-y-6">
          <div className="text-6xl mb-4">{getSceneIcon(sceneNumber)}</div>

          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <span className="text-4xl">✅</span>
              <h2 className="text-2xl text-white font-bold">¡Correcto!</h2>
            </div>

            <p className="text-green-200 text-lg leading-relaxed">{getSuccessMessage(sceneNumber)}</p>
          </div>

          {nextScene && (
            <div className="flex items-center justify-center gap-2 text-green-300">
              <span>Avanzando a la escena {nextScene}</span>
              <span className="animate-pulse">➡️</span>
            </div>
          )}

          <div className="w-full bg-green-800 rounded-full h-2">
            <div
              className="bg-green-400 h-2 rounded-full transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
