import { NextRequest, NextResponse } from 'next/server'
import MoodleClient from '@/lib/moodle-client'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const courseId = searchParams.get('courseId')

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

    const assignments = await moodle.getAssignments(courseId || undefined)

    // Process assignments to add urgency flags
    const processedAssignments = assignments.courses?.map((course: any) => ({
      ...course,
      assignments: course.assignments?.map((assignment: any) => {
        const dueDate = new Date(assignment.duedate * 1000)
        const now = new Date()
        const daysUntilDue = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

        return {
          ...assignment,
          dueDate: dueDate.toISOString(),
          daysUntilDue,
          isUrgent: daysUntilDue <= 2 && daysUntilDue >= 0,
          needsDraft: daysUntilDue === 2
        }
      })
    }))

    return NextResponse.json({
      courses: processedAssignments || []
    })
  } catch (error) {
    console.error('Failed to fetch assignments:', error)
    return NextResponse.json(
      { error: 'Failed to fetch assignments' },
      { status: 500 }
    )
  }
}