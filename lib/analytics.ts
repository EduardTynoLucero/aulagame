"use client"

interface GameEvent {
  event: string
  sceneNumber?: number
  attempts?: number
  hintsUsed?: number
  timeSpent?: number
  success?: boolean
}

class GameAnalytics {
  private events: GameEvent[] = []
  private sessionStart: number = Date.now()

  track(event: GameEvent) {
    const eventWithTimestamp = {
      ...event,
      timestamp: Date.now(),
      sessionTime: Date.now() - this.sessionStart,
    }

    this.events.push(eventWithTimestamp)

    // Store in localStorage for persistence
    try {
      localStorage.setItem("aula404_analytics", JSON.stringify(this.events))
    } catch (error) {
      console.warn("Could not save analytics:", error)
    }

    // Log in development
    if (process.env.NODE_ENV === "development") {
      console.log("Game Analytics:", eventWithTimestamp)
    }
  }

  getEvents() {
    return [...this.events]
  }

  getSessionStats() {
    return {
      totalEvents: this.events.length,
      sessionDuration: Date.now() - this.sessionStart,
      scenesCompleted: this.events.filter((e) => e.event === "scene_completed").length,
      totalAttempts: this.events.filter((e) => e.event === "answer_submitted").length,
      hintsUsed: this.events.reduce((sum, e) => sum + (e.hintsUsed || 0), 0),
    }
  }

  reset() {
    this.events = []
    this.sessionStart = Date.now()
    try {
      localStorage.removeItem("aula404_analytics")
    } catch (error) {
      console.warn("Could not clear analytics:", error)
    }
  }
}

export const gameAnalytics = new GameAnalytics()
