import { NextRequest, NextResponse } from 'next/server'
import AIClient from '@/lib/ai-client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { assignment, materials } = body

    if (!assignment) {
      return NextResponse.json(
        { error: 'Assignment data required' },
        { status: 400 }
      )
    }

    const aiEndpoint = process.env.AI_API_ENDPOINT || ''
    const aiKey = process.env.AI_API_KEY || ''

    if (!aiEndpoint || !aiKey) {
      return NextResponse.json(
        { error: 'AI service not configured' },
        { status: 500 }
      )
    }

    const aiClient = new AIClient(aiEndpoint, aiKey)

    const draft = await aiClient.generateHomeworkDraft(assignment, materials || [])
    const summary = await aiClient.generateLearningSummary(materials || [])
    const quiz = await aiClient.generateQuiz(assignment.name, materials || [])

    return NextResponse.json({
      draft,
      summary,
      quiz,
      generatedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error('Failed to generate draft:', error)
    return NextResponse.json(
      { error: 'Failed to generate draft' },
      { status: 500 }
    )
  }
}