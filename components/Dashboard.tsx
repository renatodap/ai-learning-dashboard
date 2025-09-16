'use client'

import { useState } from 'react'
import { CourseList } from '@/components/CourseList'
import { AssignmentManager } from '@/components/AssignmentManager'
import { TodaysLectures } from '@/components/TodaysLectures'
import { ChatInterface } from '@/components/ChatInterface'
import { QuickActions } from '@/components/QuickActions'
import { BookOpen, Calendar, MessageCircle, TrendingUp, GraduationCap, Target } from 'lucide-react'

export function Dashboard() {
  const [activeView, setActiveView] = useState<'overview' | 'lectures' | 'assignments' | 'tutor'>('overview')

  const stats = [
    { label: 'Active Courses', value: '6', icon: BookOpen, color: 'bg-blue-500' },
    { label: 'Assignments Due', value: '3', icon: Calendar, color: 'bg-purple-500' },
    { label: 'Study Sessions', value: '12', icon: TrendingUp, color: 'bg-green-500' },
    { label: 'Tutor Chats', value: '28', icon: MessageCircle, color: 'bg-orange-500' },
  ]

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="flex space-x-1 p-1">
          <button
            onClick={() => setActiveView('overview')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeView === 'overview'
                ? 'bg-blue-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Target className="w-5 h-5" />
              Overview
            </div>
          </button>
          <button
            onClick={() => setActiveView('lectures')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeView === 'lectures'
                ? 'bg-blue-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <GraduationCap className="w-5 h-5" />
              Today's Lectures
            </div>
          </button>
          <button
            onClick={() => setActiveView('assignments')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeView === 'assignments'
                ? 'bg-blue-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Calendar className="w-5 h-5" />
              Assignments
            </div>
          </button>
          <button
            onClick={() => setActiveView('tutor')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeView === 'tutor'
                ? 'bg-blue-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <MessageCircle className="w-5 h-5" />
              AI Tutor
            </div>
          </button>
        </div>
      </div>

      {/* Content based on active view */}
      {activeView === 'overview' && (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg text-white`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <QuickActions />

          {/* Main Content Area */}
          <div className="grid lg:grid-cols-2 gap-6">
            <CourseList />
            <div className="space-y-6">
              <TodaysLectures />
            </div>
          </div>
        </>
      )}

      {activeView === 'lectures' && (
        <TodaysLectures />
      )}

      {activeView === 'assignments' && (
        <AssignmentManager />
      )}

      {activeView === 'tutor' && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-6">AI Learning Tutor</h2>
          <ChatInterface
            initialMessage="Hello! I'm your AI tutor. I can help you understand course concepts, prepare for assignments, and test your knowledge. What would you like to work on today?"
          />
        </div>
      )}
    </div>
  )
}