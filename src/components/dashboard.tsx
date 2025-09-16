'use client'

import { useState } from 'react'
import { CourseList } from '@/components/course-list'
import { AssignmentList } from '@/components/assignment-list'
import { TodayLectures } from '@/components/today-lectures'
import { AITutor } from '@/components/ai-tutor'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BookOpen, Calendar, MessageCircle, Clock } from 'lucide-react'

export function Dashboard() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)
  const [selectedAssignment, setSelectedAssignment] = useState<string | null>(null)

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <TodayLectures />
        
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <Clock className="h-8 w-8 text-orange-500" />
            <div>
              <p className="text-sm text-gray-500">Due Soon</p>
              <p className="text-2xl font-bold">3</p>
            </div>
          </div>
        </Card>        
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-green-500" />
            <div>
              <p className="text-sm text-gray-500">Active Courses</p>
              <p className="text-2xl font-bold">5</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <MessageCircle className="h-8 w-8 text-purple-500" />
            <div>
              <p className="text-sm text-gray-500">Study Sessions</p>
              <p className="text-2xl font-bold">12</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="courses" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
          <TabsTrigger value="tutor">AI Tutor</TabsTrigger>
        </TabsList>        
        <TabsContent value="courses" className="space-y-4">
          <CourseList 
            onCourseSelect={setSelectedCourse}
            selectedCourse={selectedCourse}
          />
        </TabsContent>
        
        <TabsContent value="assignments" className="space-y-4">
          <AssignmentList 
            courseId={selectedCourse}
            onAssignmentSelect={setSelectedAssignment}
          />
        </TabsContent>
        
        <TabsContent value="tutor" className="space-y-4">
          <AITutor 
            assignmentId={selectedAssignment}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}