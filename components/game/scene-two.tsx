"use client"

import { SceneBase } from "./scene-base"
import { AnswerInput } from "./answer-input"
import { useGame } from "@/contexts/game-context"
import { useGameActions } from "@/hooks/use-game-actions"
import { useGameProgress } from "@/hooks/use-game-progress"

export function SceneTwo() {
  const { state } = useGame()
  const { submitAnswer, useHint } = useGameActions()
  const { canUseHint, showHint, currentHint } = useGameProgress()

  if (!state.currentSceneData) return null

  return (
    <SceneBase
      title={state.currentSceneData.title}
      description={state.currentSceneData.description}
      sceneNumber={2}
      onHintRequest={useHint}
      showHint={showHint}
      hint={currentHint}
      canUseHint={canUseHint}
      isLoading={state.isLoading}
      error={state.error}
    >
      <div className="space-y-6">
        {/* Library visual */}
        <div className="bg-gradient-to-r from-green-900 to-green-800 p-6 rounded-lg border border-green-700">
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-white text-xl mb-4">La Biblioteca Secreta</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "1984", author: "George Orwell", year: "1984" },
              { title: "451° Fahrenheit", author: "Ray Bradbury", year: "451" },
              { title: "2001: Odisea en el espacio", author: "Arthur C. Clarke", year: "2001" },
            ].map((book, index) => (
              <div key={index} className="bg-slate-800 p-4 rounded border border-slate-600">
                <div className="text-2xl mb-2">📖</div>
                <h4 className="text-white font-semibold">{book.title}</h4>
                <p className="text-slate-300 text-sm">{book.author}</p>
                <p className="text-green-400 font-mono text-lg mt-2">{book.year}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 p-3 bg-slate-900 rounded border border-slate-600">
            <p className="text-slate-300 italic text-center">"El año correcto te abrirá la caja..."</p>
          </div>
        </div>

        <AnswerInput
          type="multiple_choice"
          question="¿Cuál de estos años es el correcto?"
          options={state.currentSceneData.options}
          onSubmit={submitAnswer}
          isLoading={state.isLoading}
        />
      </div>
    </SceneBase>
  )
}
