"use client"

import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { useGameProgress } from "@/hooks/use-game-progress"
import { getSceneIcon, getSceneColor } from "@/lib/game-utils"

interface SceneBaseProps {
  title: string
  description: string
  sceneNumber: number
  children: React.ReactNode
  onHintRequest?: () => void
  showHint?: boolean
  hint?: string
  canUseHint?: boolean
  isLoading?: boolean
  error?: string | null
}

export function SceneBase({
  title,
  description,
  sceneNumber,
  children,
  onHintRequest,
  showHint,
  hint,
  canUseHint,
  isLoading,
  error,
}: SceneBaseProps) {
  const { progress, stats } = useGameProgress()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header with progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-full ${getSceneColor(sceneNumber)} flex items-center justify-center text-2xl`}
              >
                {getSceneIcon(sceneNumber)}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">El Misterio del Aula 404</h1>
                <p className="text-slate-300">
                  Escena {sceneNumber} de {progress.totalScenes}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <div className="flex items-center gap-1">
                <span>🎯</span>
                <span className="text-sm">{stats.totalAttempts} intentos</span>
              </div>
              <div className="flex items-center gap-1">
                <span>💡</span>
                <span className="text-sm">{stats.hintsUsed} pistas</span>
              </div>
            </div>
          </div>

          <Progress value={progress.progressPercentage} className="h-2" />
        </div>

        {/* Main scene card */}
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-xl">{title}</CardTitle>
            <CardDescription className="text-slate-300 text-base leading-relaxed">{description}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Error message */}
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Scene content */}
            <div className="space-y-4">{children}</div>

            {/* Hint section */}
            {canUseHint && !showHint && (
              <div className="flex justify-center">
                <Button
                  variant="outline"
                  onClick={onHintRequest}
                  className="border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black bg-transparent"
                  disabled={isLoading}
                >
                  <span className="mr-2">💡</span>
                  Usar Pista
                </Button>
              </div>
            )}

            {showHint && hint && (
              <Alert className="border-yellow-500 bg-yellow-500/10">
                <span className="mr-2 text-yellow-500">💡</span>
                <AlertDescription className="text-yellow-100">
                  <strong>Pista:</strong> {hint}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
