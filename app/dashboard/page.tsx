'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getCurrentUser, signOut } from '@/lib/auth'
import { Loader2, LogOut, Plus } from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const currentUser = await getCurrentUser()
        if (!currentUser) {
          router.push('/auth/login')
        } else {
          setUser(currentUser)
        }
      } catch (error) {
        console.error('Auth check error:', error)
        router.push('/auth/login')
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [router])

  const handleSignOut = async () => {
    try {
      await signOut()
      router.push('/auth/login')
    } catch (error) {
      console.error('Sign out error:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
            <p className="text-lg text-muted-foreground">
              Welcome back, {user?.email}
            </p>
          </div>
          <Button
            onClick={handleSignOut}
            variant="outline"
            className="gap-2"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>

        {/* New Analysis */}
        <Card className="p-8 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">Start New Analysis</h2>
              <p className="text-muted-foreground">
                Create a new feasibility analysis for your land project
              </p>
            </div>
            <Link href="/">
              <Button className="bg-primary hover:bg-primary/90 gap-2" size="lg">
                <Plus className="w-5 h-5" />
                New Analysis
              </Button>
            </Link>
          </div>
        </Card>

        {/* Featured Projects */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Recent Projects</h2>
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">
              No projects yet. Create your first feasibility analysis to get started.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
