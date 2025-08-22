"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useGameActions } from "@/hooks/use-game-actions"
import { useGame } from "@/contexts/game-context"

export function WelcomeScreen() {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const { startGame } = useGameActions()
  const { state } = useGame()

  const handleStartGame = async (e: React.FormEvent) => {
    e.preventDefault()
    if (username.trim()) {
      await startGame(username.trim(), email.trim() || undefined)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 flex items-center justify-center">
      <Card className="max-w-2xl w-full bg-slate-800/50 border-slate-700 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="text-8xl mb-4">🏫</div>
          <CardTitle className="text-4xl text-white mb-2">El Misterio del Aula 404</CardTitle>
          <p className="text-xl text-slate-300 leading-relaxed">
            Te encuentras atrapado en un aula misteriosa llena de acertijos y enigmas. Solo tu ingenio y habilidad para
            resolver problemas te permitirán escapar.
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Game description */}
          <div className="bg-slate-700/50 p-6 rounded-lg border border-slate-600">
            <h3 className="text-white text-lg font-semibold mb-3">¿Estás listo para el desafío?</h3>
            <ul className="text-slate-300 space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-blue-400">🧩</span>5 escenas llenas de acertijos únicos
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">🧠</span>
                Desafíos de lógica, matemáticas y observación
              </li>
              <li className="flex items-center gap-2">
                <span className="text-yellow-400">💡</span>
                Sistema de pistas para ayudarte cuando lo necesites
              </li>
              <li className="flex items-center gap-2">
                <span className="text-purple-400">🏆</span>
                Rastrea tu progreso y mejora tu puntuación
              </li>
            </ul>
          </div>

          {/* Error display */}
          {state.error && (
            <Alert variant="destructive">
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

          {/* Start game form */}
          <form onSubmit={handleStartGame} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-white">
                Nombre de jugador *
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-slate-400">👤</span>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Ingresa tu nombre..."
                  className="pl-10 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                  required
                  disabled={state.isLoading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">
                Email (opcional)
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-slate-400">📧</span>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="pl-10 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                  disabled={state.isLoading}
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={!username.trim() || state.isLoading}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 text-lg"
            >
              {state.isLoading ? (
                <>
                  <span className="mr-2 animate-spin">⏳</span>
                  Iniciando Aventura...
                </>
              ) : (
                <>
                  <span className="mr-2">▶️</span>
                  Comenzar Aventura
                </>
              )}
            </Button>
          </form>

          {/* Footer info */}
          <div className="text-center text-slate-400 text-sm">
            <p>¿Tienes lo que se necesita para resolver todos los misterios?</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
