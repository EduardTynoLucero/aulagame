"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface AnswerInputProps {
  type: "text" | "number" | "multiple_choice"
  question: string
  options?: { value: string; label: string }[]
  onSubmit: (answer: string) => void
  isLoading?: boolean
  placeholder?: string
}

export function AnswerInput({ type, question, options, onSubmit, isLoading, placeholder }: AnswerInputProps) {
  const [answer, setAnswer] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (answer.trim()) {
      onSubmit(answer.trim())
      if (type !== "multiple_choice") {
        setAnswer("")
      }
    }
  }

  return (
    <div className="space-y-4">
      <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
        <h3 className="text-white font-semibold mb-2">Pregunta:</h3>
        <p className="text-slate-200 leading-relaxed">{question}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {type === "multiple_choice" && options ? (
          <div className="space-y-3">
            <Label className="text-white">Selecciona tu respuesta:</Label>
            <RadioGroup value={answer} onValueChange={setAnswer} className="space-y-2">
              {options.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label
                    htmlFor={option.value}
                    className="text-slate-200 cursor-pointer hover:text-white transition-colors"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        ) : (
          <div className="space-y-2">
            <Label htmlFor="answer" className="text-white">
              Tu respuesta:
            </Label>
            <Input
              id="answer"
              type={type === "number" ? "number" : "text"}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder={placeholder || "Escribe tu respuesta aquí..."}
              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              disabled={isLoading}
            />
          </div>
        )}

        <Button
          type="submit"
          disabled={!answer.trim() || isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
        >
          {isLoading ? (
            <>
              <span className="mr-2 animate-spin">⏳</span>
              Verificando...
            </>
          ) : (
            <>
              <span className="mr-2">📤</span>
              Enviar Respuesta
            </>
          )}
        </Button>
      </form>
    </div>
  )
}
