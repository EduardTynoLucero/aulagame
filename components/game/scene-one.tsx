"use client"

import { SceneBase } from "./scene-base"
import { AnswerInput } from "./answer-input"
import { useGame } from "@/contexts/game-context"
import { useGameActions } from "@/hooks/use-game-actions"
import { useGameProgress } from "@/hooks/use-game-progress"

export function SceneOne() {
  const { state } = useGame()
  const { submitAnswer, useHint } = useGameActions()
  const { canUseHint, showHint, currentHint } = useGameProgress()

  if (!state.currentSceneData) return null

  return (
    <SceneBase
      title={state.currentSceneData.title}
      description={state.currentSceneData.description}
      sceneNumber={1}
      onHintRequest={useHint}
      showHint={showHint}
      hint={currentHint}
      canUseHint={canUseHint}
      isLoading={state.isLoading}
      error={state.error}
    >
      <div className="space-y-6">
        {/* Visual representation */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 p-6 rounded-lg border border-slate-600">
          <div className="text-center">
            <div className="text-6xl mb-4">🚪</div>
            <div className="bg-slate-900 p-4 rounded border-2 border-dashed border-slate-500">
              <p className="text-slate-300 italic text-lg">"En la pared hay una nota misteriosa..."</p>
              <div className="mt-4 p-3 bg-yellow-100 text-slate-900 rounded shadow-lg transform rotate-1">
                <p className="font-handwriting text-center">
                  "El número de esta puerta es el doble del día en que se celebra el Día de Pi."
                </p>
              </div>
            </div>
          </div>
        </div>

        <AnswerInput
          type="number"
          question="¿Cuál es el número de la puerta?"
          onSubmit={submitAnswer}
          isLoading={state.isLoading}
          placeholder="Ingresa el número..."
        />
      </div>
    </SceneBase>
  )
}
