'use client'

import { Button } from '@/components/ui/button'
import {
  ShoppingCart,
  Truck,
  FileText,
  Building2,
  ChevronRight,
} from 'lucide-react'

interface QuickActionsProps {
  onNewOrder: () => void
  onTrackDelivery: () => void
  onMyProjects: () => void
  onStatement: () => void
}

export function QuickActions({
  onNewOrder,
  onTrackDelivery,
  onMyProjects,
  onStatement,
}: QuickActionsProps) {
  const actions = [
    {
      icon: ShoppingCart,
      label: 'New Order',
      onClick: onNewOrder,
      color: 'accent',
    },
    { icon: Truck, label: 'Track Delivery', onClick: onTrackDelivery },
    { icon: Building2, label: 'My Projects', onClick: onMyProjects },
    { icon: FileText, label: 'Statement', onClick: onStatement },
  ]

  return (
    <div className="grid grid-cols-2 gap-3">
      {actions.map((action) => {
        const Icon = action.icon
        return (
          <Button
            key={action.label}
            onClick={action.onClick}
            variant={action.color === 'accent' ? 'default' : 'outline'}
            className={`h-auto flex flex-col gap-2 py-4 px-3 rounded-lg font-semibold ${
              action.color === 'accent'
                ? 'bg-accent text-accent-foreground hover:bg-accent/90 border-0'
                : 'border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5'
            }`}
          >
            <Icon className="h-6 w-6" />
            <span className="text-sm">{action.label}</span>
            <ChevronRight className="h-4 w-4 opacity-50 mt-auto" />
          </Button>
        )
      })}
    </div>
  )
}
