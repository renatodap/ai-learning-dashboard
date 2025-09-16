'use client'

import { useState, useEffect } from 'react'
import { Calendar, Clock, BookOpen, Loader2, RefreshCw } from 'lucide-react'

interface Lecture {
  id: string
  courseId: string
  courseName: string
  topic: string
  startTime: Date
  endTime: Date
  location?: string
  materials?: any[]
}

export function TodaysLectures() {
  const [lectures, setLectures] = useState<Lecture[]>([])
  const [summary, setSummary] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)

  useEffect(() => {
    fetchTodaysLectures()
  }, [])

  const fetchTodaysLectures = async () => {
    setIsLoading(true)
    try {
      // Fetch today's calendar events from Moodle
      const response = await fetch('/api/moodle/calendar')
      if (response.ok) {
        const data = await response.json()

        // Filter for today's lectures only
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        const tomorrow = new Date(today)
        tomorrow.setDate(tomorrow.getDate() + 1)

        const todaysEvents = data.events?.filter((event: any) => {
          const eventDate = new Date(event.timestart * 1000)
          return eventDate >= today && eventDate < tomorrow
        }) || []

        setLectures(todaysEvents.map((event: any) => ({
          id: event.id,
          courseId: event.courseid,
          courseName: event.coursename || 'Course',
          topic: event.name,
          startTime: new Date(event.timestart * 1000),
          endTime: new Date((event.timestart + (event.timeduration || 3600)) * 1000),
          location: event.location
        })))
      }
    } catch (error) {
      console.error('Failed to fetch lectures:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const generateSummary = async () => {
    if (lectures.length === 0) return

    setIsGenerating(true)
    try {
      const response = await fetch('/api/ai/summarize-lectures', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lectures })
      })

      if (response.ok) {
        const data = await response.json()
        setSummary(data.summary)
      }
    } catch (error) {
      console.error('Failed to generate summary:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    })
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-500" />
            <h2 className="text-2xl font-bold">Today's Lectures</h2>
          </div>
          <button
            onClick={fetchTodaysLectures}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Refresh"
          >
            <RefreshCw className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {lectures.length === 0 ? (
          <p className="text-gray-500">No lectures scheduled for today</p>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-3">
              {lectures.map(lecture => (
                <div
                  key={lecture.id}
                  className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{lecture.courseName}</h3>
                    <p className="text-gray-700 mt-1">{lecture.topic}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>
                          {formatTime(lecture.startTime)} - {formatTime(lecture.endTime)}
                        </span>
                      </div>
                      {lecture.location && (
                        <span>📍 {lecture.location}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button
                onClick={generateSummary}
                disabled={isGenerating}
                className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isGenerating ? (
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Generating 15-min Summary...</span>
                  </div>
                ) : (
                  <span>Generate 15-Minute Read Summary</span>
                )}
              </button>
            </div>

            {summary && (
              <div className="mt-6 p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg">
                <h3 className="font-bold text-lg mb-3">📚 Your 15-Minute Lecture Preview</h3>
                <div className="prose prose-sm max-w-none">
                  <div className="whitespace-pre-wrap text-gray-700">{summary}</div>
                </div>
                <p className="text-xs text-gray-500 mt-4">
                  Estimated reading time: ~15 minutes
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}