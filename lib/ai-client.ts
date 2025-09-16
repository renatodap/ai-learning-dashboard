export interface AIMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export interface GeneratedContent {
  draft: string
  summary: string
  keyConceptsstring[]
  quiz?: QuizQuestion[]
}

export interface QuizQuestion {
  question: string
  correctAnswer: string
  hints: string[]
  explanation: string
}

export class AIClient {
  private apiEndpoint: string
  private apiKey: string

  constructor(apiEndpoint: string, apiKey: string) {
    this.apiEndpoint = apiEndpoint
    this.apiKey = apiKey
  }

  async generateHomeworkDraft(assignment: any, materials: any[]): Promise<string> {
    const prompt = `
      Generate a high-quality draft for the following assignment:

      Assignment: ${JSON.stringify(assignment)}
      Course Materials: ${JSON.stringify(materials)}

      Please provide a comprehensive draft that addresses all requirements.
    `

    return this.complete(prompt)
  }

  async generateLearningSummary(materials: any[]): Promise<string> {
    const prompt = `
      Summarize the key learning concepts from these materials:

      Materials: ${JSON.stringify(materials)}

      Format as a clear, concise learning guide with bullet points.
    `

    return this.complete(prompt)
  }

  async generateQuiz(topic: string, materials: any[]): Promise<QuizQuestion[]> {
    const prompt = `
      Generate 5 quiz questions about ${topic} based on these materials:

      Materials: ${JSON.stringify(materials)}

      Return as JSON array with format:
      [{
        "question": "...",
        "correctAnswer": "...",
        "hints": ["hint1", "hint2"],
        "explanation": "..."
      }]
    `

    const response = await this.complete(prompt)
    try {
      return JSON.parse(response)
    } catch {
      return []
    }
  }

  async chat(messages: AIMessage[]): Promise<string> {
    try {
      const response = await fetch(`${this.apiEndpoint}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({ messages })
      })

      if (!response.ok) throw new Error('AI chat failed')

      const data = await response.json()
      return data.content || data.message || ''
    } catch (error) {
      console.error('AI chat error:', error)
      throw error
    }
  }

  private async complete(prompt: string): Promise<string> {
    try {
      const response = await fetch(`${this.apiEndpoint}/complete`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({ prompt })
      })

      if (!response.ok) throw new Error('AI completion failed')

      const data = await response.json()
      return data.content || data.text || ''
    } catch (error) {
      console.error('AI completion error:', error)
      throw error
    }
  }

  async summarizeTodaysLectures(lectures: any[]): Promise<string> {
    const prompt = `
      Create a comprehensive 15-minute read summary of today's lectures:

      Lectures: ${JSON.stringify(lectures)}

      Include:
      1. Main topics for each class
      2. Key concepts to remember
      3. Important announcements or deadlines
      4. Connections between different classes

      Format as a clear, engaging summary that a student can read in 15 minutes max.
    `

    return this.complete(prompt)
  }
}

export default AIClient