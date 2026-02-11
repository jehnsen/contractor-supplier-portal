'use client'

import { Bell, MapPin, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface DashboardHeaderProps {
  projects?: Array<{ id: string; name: string; location: string }>
  selectedProjectId?: string
  onProjectChange?: (projectId: string) => void
}

export function DashboardHeader({
  projects = [],
  selectedProjectId = '',
  onProjectChange = () => {},
}: DashboardHeaderProps) {
  const selectedProject = projects.find((p) => p.id === selectedProjectId)

  return (
    <header className="bg-primary text-primary-foreground sticky top-0 z-10 border-b border-border">
      <div className="mx-auto max-w-2xl px-4 py-3 space-y-3">
        {/* Title Row */}
        <div className="flex items-center justify-between">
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

        {/* Project Site Selector - Only show if projects provided */}
        {projects && projects.length > 0 && (
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider opacity-75">
              Project Site
            </label>
            <Select value={selectedProjectId} onValueChange={onProjectChange}>
              <SelectTrigger className="w-full h-10 bg-white/10 border-white/20 text-primary-foreground hover:bg-white/15">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent className="w-full">
                {projects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    <div className="flex flex-col">
                      <span className="font-semibold">{project.name}</span>
                      <span className="text-xs text-gray-600">{project.location}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
    </header>
  )
}
