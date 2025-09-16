import { NextRequest, NextResponse } from 'next/server'
import AIClient, { AIMessage } from '@/lib/ai-client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { messages, context } = body

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Messages array required' },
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

    // Add context if provided
    const contextualMessages: AIMessage[] = context
      ? [
          {
            role: 'system',
            content: `You are an AI tutor helping with: ${JSON.stringify(context)}`
          },
          ...messages
        ]
      : messages

    const response = await aiClient.chat(contextualMessages)

    return NextResponse.json({
      message: response,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Chat error:', error)
    return NextResponse.json(
      { error: 'Chat service unavailable' },
      { status: 500 }
    )
  }
}

// Stream support for real-time chat
export async function GET(request: NextRequest) {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      try {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ type: 'connected' })}\n\n`)
        )
      } catch (error) {
        controller.close()
      }
    }
  })

  return new NextResponse(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    }
  })
}