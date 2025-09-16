# AI-Powered Learning Dashboard

An intelligent personal learning dashboard that integrates with Moodle and provides AI-powered study assistance.

## Features

### 🎯 Core Features
- **Moodle Integration**: Sync courses, assignments, and calendar events
- **AI Tutor**: Interactive chat-based learning assistant
- **Smart Drafts**: Auto-generates homework drafts 2 days before due dates
- **Today's Lectures**: 15-minute summary of all daily lectures
- **Assignment Manager**: Track and manage all assignments with urgency indicators
- **Learning Summaries**: AI-generated concept summaries for each assignment

### 🚀 Key Capabilities
- Real-time Moodle data synchronization
- Intelligent deadline management
- Personalized AI tutoring sessions
- Automatic draft generation for urgent assignments
- Daily lecture previews and summaries

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **AI Integration**: Claude MCP / OpenAI API
- **LMS Integration**: Moodle Web Services API
- **Deployment**: Vercel

## Getting Started

### Prerequisites

1. Node.js 18+ and npm
2. Moodle instance with Web Services enabled
3. AI API access (Claude MCP or OpenAI)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/renatodap/ai-learning-dashboard.git
cd ai-learning-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your credentials:
```
MOODLE_URL=https://your-moodle-instance.com
MOODLE_WS_TOKEN=your-moodle-web-services-token

AI_API_ENDPOINT=your-ai-api-endpoint
AI_API_KEY=your-ai-api-key

NEXTAUTH_SECRET=your-nextauth-secret
NEXTAUTH_URL=http://localhost:3000
```

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your dashboard.

## Configuration

### Moodle Setup

1. Enable Web Services in your Moodle instance
2. Create a Web Service token with appropriate permissions
3. Configure allowed functions for:
   - `core_enrol_get_users_courses`
   - `mod_assign_get_assignments`
   - `core_course_get_contents`
   - `core_calendar_get_calendar_upcoming_view`

### AI Configuration

The dashboard supports multiple AI providers:
- Claude MCP Server
- OpenAI API
- Custom LLM endpoints

## Project Structure

```
ai-learning-dashboard/
├── app/                    # Next.js app router pages
│   ├── api/               # API routes
│   │   ├── moodle/       # Moodle integration endpoints
│   │   └── ai/           # AI service endpoints
│   └── page.tsx          # Main dashboard page
├── components/            # React components
│   ├── Dashboard.tsx     # Main dashboard component
│   ├── CourseList.tsx    # Course display
│   ├── AssignmentManager.tsx  # Assignment tracking
│   ├── TodaysLectures.tsx     # Daily lecture summaries
│   └── ChatInterface.tsx      # AI tutor chat
├── lib/                   # Utility functions
│   ├── moodle-client.ts # Moodle API client
│   ├── ai-client.ts      # AI service client
│   └── utils.ts          # Helper functions
└── public/               # Static assets
```

## Usage

### Dashboard Overview
The main dashboard provides a comprehensive view of:
- Active courses and enrollment status
- Upcoming assignments with urgency indicators
- Today's lecture schedule
- Quick access to AI tutor

### Assignment Management
- Assignments are automatically flagged when due within 2 days
- AI-generated drafts are created for urgent assignments
- Color-coded status indicators:
  - 🔴 Red: Due today or overdue
  - 🟡 Yellow: Due within 7 days
  - 🟢 Green: Completed/submitted

### AI Tutor
- Interactive chat interface for learning assistance
- Context-aware responses based on current coursework
- Quiz generation for knowledge testing
- Concept explanations and study guidance

### Today's Lectures
- One-click summary generation
- 15-minute read format
- Key concepts and connections highlighted
- Action items and preparation tips

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

```bash
npm run build
vercel deploy
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ for students who want to excel in their studies.
