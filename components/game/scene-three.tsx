"use client"

import { SceneBase } from "./scene-base"
import { AnswerInput } from "./answer-input"
import { useGame } from "@/contexts/game-context"
import { useGameActions } from "@/hooks/use-game-actions"
import { useGameProgress } from "@/hooks/use-game-progress"

export function SceneThree() {
  const { state } = useGame()
  const { submitAnswer, useHint } = useGameActions()
  const { canUseHint, showHint, currentHint } = useGameProgress()

  if (!state.currentSceneData) return null

  return (
    <SceneBase
      title={state.currentSceneData.title}
      description={state.currentSceneData.description}
      sceneNumber={3}
      onHintRequest={useHint}
      showHint={showHint}
      hint={currentHint}
      canUseHint={canUseHint}
      isLoading={state.isLoading}
      error={state.error}
    >
      <div className="space-y-6">
        {/* Binary code visual */}
        <div className="bg-gradient-to-r from-purple-900 to-purple-800 p-6 rounded-lg border border-purple-700">
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">💻</div>
            <h3 className="text-white text-xl mb-4">La Clave Binaria</h3>
          </div>

          <div className="bg-black p-6 rounded border-2 border-green-500 font-mono">
            <div className="text-green-400 mb-2">$ cat codigo_secreto.txt</div>
            <div className="text-green-300 text-3xl text-center tracking-widest">01000011</div>
            <div className="text-green-400 mt-4 text-sm">ASCII Binary Code detected...</div>
          </div>

          <div className="mt-6 p-4 bg-slate-900 rounded border border-slate-600">
            <p className="text-slate-300 text-center">En la pizarra digital aparece este código binario misterioso.</p>
          </div>
        </div>

        <AnswerInput
          type="text"
          question="¿Qué letra representa este código ASCII?"
          onSubmit={submitAnswer}
          isLoading={state.isLoading}
          placeholder="Ingresa la letra..."
        />
      </div>
    </SceneBase>
  )
}
