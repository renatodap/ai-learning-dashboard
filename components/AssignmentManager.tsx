'use client'

import { useState, useEffect } from 'react'
import { AlertCircle, Clock, FileText, CheckCircle, Loader2, Edit3 } from 'lucide-react'
import { getDaysUntilDue, formatDate, isAssignmentUrgent } from '@/lib/utils'

interface Assignment {
  id: string
  courseId: string
  courseName: string
  name: string
  description: string
  dueDate: string
  daysUntilDue: number
  isUrgent: boolean
  needsDraft: boolean
  status: 'pending' | 'draft_ready' | 'submitted'
  draft?: string
  summary?: string
}

export function AssignmentManager() {
  const [assignments, setAssignments] = useState<Assignment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [generatingDraft, setGeneratingDraft] = useState<string | null>(null)

  useEffect(() => {
    fetchAssignments()
  }, [])

  const fetchAssignments = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/moodle/assignments')
      if (response.ok) {
        const data = await response.json()

        // Flatten assignments from all courses
        const allAssignments: Assignment[] = []
        data.courses?.forEach((course: any) => {
          course.assignments?.forEach((assignment: any) => {
            allAssignments.push({
              id: assignment.id,
              courseId: course.id,
              courseName: course.fullname || course.shortname,
              name: assignment.name,
              description: assignment.intro || '',
              dueDate: assignment.dueDate,
              daysUntilDue: assignment.daysUntilDue,
              isUrgent: assignment.isUrgent,
              needsDraft: assignment.needsDraft,
              status: 'pending'
            })
          })
        })

        // Sort by due date
        allAssignments.sort((a, b) =>
          new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
        )

        setAssignments(allAssignments)

        // Auto-generate drafts for assignments due in 2 days
        const needsDrafts = allAssignments.filter(a => a.needsDraft)
        for (const assignment of needsDrafts) {
          await generateDraft(assignment)
        }
      }
    } catch (error) {
      console.error('Failed to fetch assignments:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const generateDraft = async (assignment: Assignment) => {
    setGeneratingDraft(assignment.id)
    try {
      const response = await fetch('/api/ai/generate-draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assignment,
          materials: [] // Would fetch from Moodle in production
        })
      })

      if (response.ok) {
        const data = await response.json()
        setAssignments(prev => prev.map(a =>
          a.id === assignment.id
            ? {
                ...a,
                draft: data.draft,
                summary: data.summary,
                status: 'draft_ready' as const
              }
            : a
        ))
      }
    } catch (error) {
      console.error('Failed to generate draft:', error)
    } finally {
      setGeneratingDraft(null)
    }
  }

  const getStatusColor = (assignment: Assignment) => {
    if (assignment.status === 'submitted') return 'bg-green-100 text-green-800'
    if (assignment.status === 'draft_ready') return 'bg-blue-100 text-blue-800'
    if (assignment.isUrgent) return 'bg-red-100 text-red-800'
    if (assignment.daysUntilDue <= 7) return 'bg-yellow-100 text-yellow-800'
    return 'bg-gray-100 text-gray-800'
  }

  const getStatusIcon = (assignment: Assignment) => {
    if (assignment.status === 'submitted') return <CheckCircle className="w-5 h-5" />
    if (assignment.status === 'draft_ready') return <FileText className="w-5 h-5" />
    if (assignment.isUrgent) return <AlertCircle className="w-5 h-5" />
    return <Clock className="w-5 h-5" />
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
        <h2 className="text-2xl font-bold mb-1">Assignments</h2>
        <p className="text-gray-600">
          {assignments.filter(a => a.status !== 'submitted').length} active assignments
        </p>
      </div>

      <div className="divide-y">
        {assignments.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            No assignments found
          </div>
        ) : (
          assignments.map(assignment => (
            <div key={assignment.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start gap-4">
                <div className={`p-2 rounded-lg ${getStatusColor(assignment)}`}>
                  {getStatusIcon(assignment)}
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">{assignment.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{assignment.courseName}</p>
                      {assignment.description && (
                        <p className="text-sm text-gray-700 mt-2 line-clamp-2">
                          {assignment.description}
                        </p>
                      )}
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        Due {formatDate(assignment.dueDate)}
                      </p>
                      <p className={`text-sm mt-1 ${
                        assignment.isUrgent ? 'text-red-600 font-semibold' :
                        assignment.daysUntilDue <= 7 ? 'text-yellow-600' :
                        'text-gray-600'
                      }`}>
                        {assignment.daysUntilDue === 0 ? 'Due today!' :
                         assignment.daysUntilDue === 1 ? '1 day left' :
                         assignment.daysUntilDue < 0 ? 'Overdue' :
                         `${assignment.daysUntilDue} days left`}
                      </p>
                    </div>
                  </div>

                  {assignment.needsDraft && !assignment.draft && (
                    <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
                      <p className="text-sm text-amber-800">
                        ⚡ This assignment is due in 2 days. Auto-generating draft...
                      </p>
                    </div>
                  )}

                  {assignment.status === 'draft_ready' && (
                    <div className="mt-4 space-y-3">
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-blue-900">Draft Ready</h4>
                          <button
                            className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                            onClick={() => {/* View/Edit draft */}}
                          >
                            <Edit3 className="w-4 h-4" />
                            Edit Draft
                          </button>
                        </div>
                        <p className="text-sm text-gray-700 line-clamp-3">
                          {assignment.draft}
                        </p>
                      </div>

                      {assignment.summary && (
                        <div className="p-4 bg-purple-50 rounded-lg">
                          <h4 className="font-semibold text-purple-900 mb-2">Key Concepts</h4>
                          <p className="text-sm text-gray-700">
                            {assignment.summary}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mt-4 flex gap-2">
                    {assignment.status !== 'draft_ready' && (
                      <button
                        onClick={() => generateDraft(assignment)}
                        disabled={generatingDraft === assignment.id}
                        className="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {generatingDraft === assignment.id ? (
                          <div className="flex items-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Generating...
                          </div>
                        ) : (
                          'Generate Draft'
                        )}
                      </button>
                    )}

                    <button className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200">
                      Start Tutor Session
                    </button>

                    {assignment.status === 'draft_ready' && (
                      <button className="px-4 py-2 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600">
                        Mark as Submitted
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}