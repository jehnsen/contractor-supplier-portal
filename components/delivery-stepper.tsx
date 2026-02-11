'use client'

import React from "react"

import { CheckCircle2, Circle, Clock, Truck, Package } from 'lucide-react'

export type DeliveryStatus = 'Pending' | 'Approved' | 'Out for Delivery' | 'Delivered'

interface Step {
  status: DeliveryStatus
  label: string
  icon: React.ReactNode
  color: string
}

interface DeliveryStepperProps {
  currentStatus: DeliveryStatus
  estimatedDelivery?: string
}

export function DeliveryStepper({
  currentStatus,
  estimatedDelivery,
}: DeliveryStepperProps) {
  const steps: Step[] = [
    { status: 'Pending', label: 'Pending', icon: Clock, color: 'text-amber-500' },
    { status: 'Approved', label: 'Approved', icon: CheckCircle2, color: 'text-blue-500' },
    {
      status: 'Out for Delivery',
      label: 'Out for Delivery',
      icon: Truck,
      color: 'text-blue-600',
    },
    { status: 'Delivered', label: 'Delivered', icon: Package, color: 'text-green-500' },
  ]

  const currentIndex = steps.findIndex((s) => s.status === currentStatus)

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {steps.map((step, index) => {
          const Icon = typeof step.icon === 'string' ? null : step.icon
          const isCompleted = index < currentIndex
          const isCurrent = index === currentIndex
          const isUpcoming = index > currentIndex

          return (
            <div key={step.status} className="flex gap-3">
              {/* Timeline */}
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`h-12 w-12 rounded-full flex items-center justify-center border-2 ${
                    isCompleted
                      ? 'bg-green-500 border-green-500 text-white'
                      : isCurrent
                        ? 'bg-accent border-accent text-accent-foreground'
                        : 'bg-muted border-border text-muted-foreground'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-6 w-6" />
                  ) : (
                    Icon && <Icon className="h-6 w-6" />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-8 w-1 ${
                      isCompleted ? 'bg-green-500' : 'bg-border'
                    }`}
                  />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pt-1">
                <p
                  className={`font-bold text-sm ${
                    isCurrent
                      ? 'text-accent'
                      : isCompleted
                        ? 'text-green-600'
                        : 'text-muted-foreground'
                  }`}
                >
                  {step.label}
                </p>
                {isCurrent && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {estimatedDelivery
                      ? `Expected: ${estimatedDelivery}`
                      : 'In progress'}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
