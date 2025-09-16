import { NextRequest, NextResponse } from 'next/server'
import MoodleClient from '@/lib/moodle-client'

export async function GET(request: NextRequest) {
  try {
    const moodleUrl = process.env.MOODLE_URL
    const moodleToken = process.env.MOODLE_WS_TOKEN

    if (!moodleUrl || !moodleToken) {
      return NextResponse.json(
        { error: 'Moodle configuration missing' },
        { status: 500 }
      )
    }

    const moodle = new MoodleClient({
      baseUrl: moodleUrl,
      wsToken: moodleToken
    })

    const events = await moodle.getCalendarEvents()

    return NextResponse.json(events)
  } catch (error) {
    console.error('Failed to fetch calendar events:', error)
    return NextResponse.json(
      { error: 'Failed to fetch calendar events' },
      { status: 500 }
    )
  }
}