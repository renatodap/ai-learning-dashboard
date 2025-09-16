interface MoodleConfig {
  baseUrl: string
  wsToken: string
  mcpEndpoint?: string
}

export class MoodleClient {
  private config: MoodleConfig

  constructor(config: MoodleConfig) {
    this.config = config
  }

  async getCourses() {
    try {
      const response = await fetch(`${this.config.baseUrl}/webservice/rest/server.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          wstoken: this.config.wsToken,
          moodlewsrestformat: 'json',
          wsfunction: 'core_enrol_get_users_courses',
          userid: '0' // 0 gets current user's courses
        })
      })

      if (!response.ok) throw new Error('Failed to fetch courses')
      return await response.json()
    } catch (error) {
      console.error('Error fetching courses:', error)
      throw error
    }
  }

  async getAssignments(courseId?: string) {
    try {
      const params: Record<string, string> = {
        wstoken: this.config.wsToken,
        moodlewsrestformat: 'json',
        wsfunction: 'mod_assign_get_assignments'
      }

      if (courseId) {
        params.courseids = courseId
      }

      const response = await fetch(`${this.config.baseUrl}/webservice/rest/server.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(params)
      })

      if (!response.ok) throw new Error('Failed to fetch assignments')
      return await response.json()
    } catch (error) {
      console.error('Error fetching assignments:', error)
      throw error
    }
  }

  async getCourseMaterials(courseId: string) {
    try {
      const response = await fetch(`${this.config.baseUrl}/webservice/rest/server.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          wstoken: this.config.wsToken,
          moodlewsrestformat: 'json',
          wsfunction: 'core_course_get_contents',
          courseid: courseId
        })
      })

      if (!response.ok) throw new Error('Failed to fetch course materials')
      return await response.json()
    } catch (error) {
      console.error('Error fetching course materials:', error)
      throw error
    }
  }

  async getCalendarEvents() {
    try {
      const response = await fetch(`${this.config.baseUrl}/webservice/rest/server.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          wstoken: this.config.wsToken,
          moodlewsrestformat: 'json',
          wsfunction: 'core_calendar_get_calendar_upcoming_view'
        })
      })

      if (!response.ok) throw new Error('Failed to fetch calendar events')
      return await response.json()
    } catch (error) {
      console.error('Error fetching calendar events:', error)
      throw error
    }
  }
}

export default MoodleClient