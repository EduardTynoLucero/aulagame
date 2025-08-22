"use client"

import { SceneBase } from "./scene-base"
import { AnswerInput } from "./answer-input"
import { useGame } from "@/contexts/game-context"
import { useGameActions } from "@/hooks/use-game-actions"
import { useGameProgress } from "@/hooks/use-game-progress"

export function SceneFour() {
  const { state } = useGame()
  const { submitAnswer, useHint } = useGameActions()
  const { canUseHint, showHint, currentHint } = useGameProgress()

  if (!state.currentSceneData) return null

  return (
    <SceneBase
      title={state.currentSceneData.title}
      description={state.currentSceneData.description}
      sceneNumber={4}
      onHintRequest={useHint}
      showHint={showHint}
      hint={currentHint}
      canUseHint={canUseHint}
      isLoading={state.isLoading}
      error={state.error}
    >
      <div className="space-y-6">
        {/* Number code visual */}
        <div className="bg-gradient-to-r from-orange-900 to-orange-800 p-6 rounded-lg border border-orange-700">
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">🔢</div>
            <h3 className="text-white text-xl mb-4">El Código Numérico</h3>
          </div>

          <div className="bg-slate-900 p-6 rounded border-2 border-orange-500">
            <div className="text-center">
              <p className="text-slate-300 mb-4">Cada número representa la posición de una letra en el abecedario:</p>
              <div className="flex justify-center items-center gap-4 text-4xl font-mono text-orange-400">
                <span className="bg-slate-800 px-4 py-2 rounded">16</span>
                <span className="text-slate-500">-</span>
                <span className="bg-slate-800 px-4 py-2 rounded">18</span>
                <span className="text-slate-500">-</span>
                <span className="bg-slate-800 px-4 py-2 rounded">15</span>
                <span className="text-slate-500">-</span>
                <span className="bg-slate-800 px-4 py-2 rounded">6</span>
                <span className="text-slate-500">-</span>
                <span className="bg-slate-800 px-4 py-2 rounded">5</span>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-slate-800 rounded border border-slate-600">
            <p className="text-slate-300 text-center text-sm">A=1, B=2, C=3... ¿Qué palabra forman estos números?</p>
          </div>
        </div>

        <AnswerInput
          type="text"
          question="¿Qué palabra forman estos números?"
          onSubmit={submitAnswer}
          isLoading={state.isLoading}
          placeholder="Ingresa la palabra..."
        />
      </div>
    </SceneBase>
  )
}
