'use client'

import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { BookOpen, Users, Calendar } from 'lucide-react'

interface Course {
  id: string
  fullname: string
  shortname: string
  enrolledusercount: number
  startdate: number
  progress: number
}

interface CourseListProps {
  onCourseSelect: (courseId: string) => void
  selectedCourse: string | null
}

export function CourseList({ onCourseSelect, selectedCourse }: CourseListProps) {
  const { data: courses, isLoading, error } = useQuery<Course[]>({
    queryKey: ['courses'],
    queryFn: async () => {
      const response = await fetch('/api/moodle/courses')
      if (!response.ok) throw new Error('Failed to fetch courses')
      return response.json()
    },
  })