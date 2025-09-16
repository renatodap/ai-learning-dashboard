import { Dashboard } from '@/components/dashboard'
import { Header } from '@/components/header'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <Dashboard />
      </div>
    </main>
  )
}