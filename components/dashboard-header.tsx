'use client'

import { Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function DashboardHeader() {
  return (
    <header className="bg-primary text-primary-foreground sticky top-0 z-10 border-b border-border">
      <div className="mx-auto max-w-2xl px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold">Site-to-Store</h1>
          <p className="text-xs opacity-75">Contractor Portal</p>
        </div>
        <Button
          size="lg"
          variant="ghost"
          className="text-primary-foreground hover:bg-white/10 h-12 w-12 rounded-lg"
        >
          <Bell className="h-5 w-5" />
        </Button>
      </div>
    </header>
  )
}
