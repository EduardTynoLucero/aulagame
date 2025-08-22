"use client"

import { useEffect, useState } from "react"

export function PerformanceMonitor() {
  const [performance, setPerformance] = useState<{
    memory?: number
    timing?: number
  }>({})

  useEffect(() => {
    const updatePerformance = () => {
      const perf = window.performance as any

      setPerformance({
        memory: perf.memory ? Math.round(perf.memory.usedJSHeapSize / 1024 / 1024) : undefined,
        timing: perf.now ? Math.round(perf.now()) : undefined,
      })
    }

    updatePerformance()
    const interval = setInterval(updatePerformance, 5000)

    return () => clearInterval(interval)
  }, [])

  // Only show in development
  if (process.env.NODE_ENV !== "development") {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 bg-black/80 text-white text-xs p-2 rounded font-mono">
      {performance.memory && <div>Memory: {performance.memory}MB</div>}
      {performance.timing && <div>Uptime: {Math.round(performance.timing / 1000)}s</div>}
    </div>
  )
}
