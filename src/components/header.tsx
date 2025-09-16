'use client'

import { Button } from '@/components/ui/button'
import { MoonIcon, SunIcon, BrainCircuit } from 'lucide-react'
import { useTheme } from 'next-themes'
import { signIn, signOut, useSession } from 'next-auth/react'

export function Header() {
  const { theme, setTheme } = useTheme()
  const { data: session, status } = useSession()

  return (
    <header className="border-b bg-white/50 backdrop-blur-md dark:bg-gray-900/50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <BrainCircuit className="h-8 w-8 text-blue-600" />
          <h1 className="text-xl font-bold">AI Learning Dashboard</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            <SunIcon className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <MoonIcon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>          
          {status === 'loading' ? (
            <div className="h-10 w-20 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          ) : session ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {session.user?.email}
              </span>
              <Button variant="outline" size="sm" onClick={() => signOut()}>
                Sign Out
              </Button>
            </div>
          ) : (
            <Button onClick={() => signIn('google')} size="sm">
              Sign In
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}