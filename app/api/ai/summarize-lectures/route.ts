import { NextRequest, NextResponse } from 'next/server'
import AIClient from '@/lib/ai-client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { lectures } = body

    if (!lectures || !Array.isArray(lectures)) {
      return NextResponse.json(
        { error: 'Lectures array required' },
        { status: 400 }
      )
    }

    const aiEndpoint = process.env.AI_API_ENDPOINT || ''
    const aiKey = process.env.AI_API_KEY || ''

    if (!aiEndpoint || !aiKey) {
      // Fallback to mock summary if AI not configured
      const mockSummary = `📚 **Today's Learning Overview**

**Morning Sessions (9:00 AM - 12:00 PM)**
${lectures.slice(0, Math.ceil(lectures.length / 2)).map(l => `
• **${l.courseName}**: ${l.topic}
  - Key focus areas and concepts
  - Important points to remember
  - Preparation tips`).join('\n')}

**Afternoon Sessions (1:00 PM - 5:00 PM)**
${lectures.slice(Math.ceil(lectures.length / 2)).map(l => `
• **${l.courseName}**: ${l.topic}
  - Main discussion points
  - Practical applications
  - Questions to consider`).join('\n')}

**Cross-Course Connections**
Look for patterns and connections between today's topics. Many concepts will overlap and reinforce each other.

**Action Items**
1. Review any pre-lecture materials
2. Prepare questions for discussion
3. Note connections to previous lectures
4. Plan follow-up reading

**Quick Tips for Today**
- Focus on understanding concepts, not memorization
- Take active notes during lectures
- Engage with questions and discussions
- Review notes within 24 hours for better retention

*Estimated reading time: 12-15 minutes*`

      return NextResponse.json({
        summary: mockSummary,
        generatedAt: new Date().toISOString()
      })
    }

    const aiClient = new AIClient(aiEndpoint, aiKey)
    const summary = await aiClient.summarizeTodaysLectures(lectures)

    return NextResponse.json({
      summary,
      generatedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error('Failed to generate summary:', error)
    return NextResponse.json(
      { error: 'Failed to generate summary' },
      { status: 500 }
    )
  }
}