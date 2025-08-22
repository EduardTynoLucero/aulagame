"use client"

import { SceneBase } from "./scene-base"
import { AnswerInput } from "./answer-input"
import { useGame } from "@/contexts/game-context"
import { useGameActions } from "@/hooks/use-game-actions"
import { useGameProgress } from "@/hooks/use-game-progress"

export function SceneFive() {
  const { state } = useGame()
  const { submitAnswer, useHint } = useGameActions()
  const { canUseHint, showHint, currentHint } = useGameProgress()

  if (!state.currentSceneData) return null

  return (
    <SceneBase
      title={state.currentSceneData.title}
      description={state.currentSceneData.description}
      sceneNumber={5}
      onHintRequest={useHint}
      showHint={showHint}
      hint={currentHint}
      canUseHint={canUseHint}
      isLoading={state.isLoading}
      error={state.error}
    >
      <div className="space-y-6">
        {/* Final puzzle visual */}
        <div className="bg-gradient-to-r from-red-900 to-red-800 p-6 rounded-lg border border-red-700">
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">⌨️</div>
            <h3 className="text-white text-xl mb-4">El Teclado Mágico</h3>
            <p className="text-red-200">¡La pregunta final que te liberará!</p>
          </div>

          <div className="bg-slate-900 p-6 rounded border-2 border-red-500">
            <div className="text-center">
              <div className="text-red-400 text-lg mb-4">🔮 ACERTIJO FINAL 🔮</div>
              <div className="bg-slate-800 p-4 rounded border border-slate-600">
                <p className="text-slate-200 text-lg leading-relaxed">
                  "¿Cuál es la única palabra en español que tiene cinco letras y al quitarle una sigue sonando igual?"
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-slate-800 rounded border border-slate-600">
            <p className="text-slate-300 text-center text-sm">
              Piensa cuidadosamente... Esta es tu última oportunidad de escapar del Aula 404.
            </p>
          </div>
        </div>

        <AnswerInput
          type="text"
          question="¿Cuál es la palabra misteriosa?"
          onSubmit={submitAnswer}
          isLoading={state.isLoading}
          placeholder="Ingresa la palabra final..."
        />
      </div>
    </SceneBase>
  )
}
