'use client'

import { useState } from 'react'
import Link from 'next/link'
import { DashboardHeader } from '@/components/dashboard-header'
import { DeliveryStepper } from '@/components/delivery-stepper'
import { DriverCard } from '@/components/driver-card'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  Camera,
  FileText,
  CheckCircle2,
} from 'lucide-react'

// Mock delivery data
const DELIVERIES = [
  {
    id: '1023',
    status: 'Out for Delivery' as const,
    driverName: 'Benjo Santos',
    vehiclePlate: 'NAE-1234',
    vehicleType: 'Dump Truck',
    estimatedDelivery: 'Today, 3:00 PM',
    items: [
      { name: 'Portland Cement Type 1', quantity: 5, unit: 'Sack' },
      { name: 'Sand (Yellow)', quantity: 2, unit: 'Ton' },
    ],
  },
  {
    id: '1022',
    status: 'Delivered' as const,
    driverName: 'Maria Reyes',
    vehiclePlate: 'NAE-5678',
    vehicleType: 'Box Truck',
    estimatedDelivery: 'Feb 10, 2:30 PM',
    items: [
      { name: 'Elastoseal', quantity: 3, unit: 'Box' },
      { name: '10mm Rebar', quantity: 10, unit: 'Length' },
    ],
  },
]

export default function TrackerPage() {
  const [selectedDelivery, setSelectedDelivery] = useState(DELIVERIES[0])

  const handleCallDriver = () => {
    alert(`Calling ${selectedDelivery.driverName}...`)
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="mx-auto max-w-2xl px-4 py-6 space-y-4">
        {/* Back Button */}
        <Link href="/">
          <Button
            variant="ghost"
            size="sm"
            className="mb-2 pl-0 text-accent font-semibold"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        {/* Delivery Selector */}
        <div className="space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            Active Orders
          </h2>
          <div className="grid grid-cols-1 gap-2">
            {DELIVERIES.map((delivery) => (
              <Card
                key={delivery.id}
                onClick={() => setSelectedDelivery(delivery)}
                className={`p-3 cursor-pointer transition-all ${
                  selectedDelivery.id === delivery.id
                    ? 'border-2 border-accent bg-accent/5'
                    : 'border-l-4 border-l-primary/20 hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-sm">Order #{delivery.id}</p>
                    <p className="text-xs text-muted-foreground">
                      {delivery.items.length} items
                    </p>
                  </div>
                  <Badge
                    variant={
                      delivery.status === 'Delivered' ? 'secondary' : 'default'
                    }
                    className={
                      delivery.status === 'Delivered'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-blue-100 text-blue-800'
                    }
                  >
                    {delivery.status}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Delivery Stepper */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            Delivery Status
          </h2>
          <Card className="p-4">
            <DeliveryStepper
              currentStatus={selectedDelivery.status}
              estimatedDelivery={selectedDelivery.estimatedDelivery}
            />
          </Card>
        </div>

        {/* Driver Card */}
        {selectedDelivery.status !== 'Delivered' && (
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Driver Information
            </h2>
            <DriverCard
              driverName={selectedDelivery.driverName}
              vehiclePlate={selectedDelivery.vehiclePlate}
              vehicleType={selectedDelivery.vehicleType}
              onCall={handleCallDriver}
            />
          </div>
        )}

        {/* Delivery Items */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            Items in This Order
          </h2>
          <Card className="p-4 space-y-2">
            {selectedDelivery.items.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center pb-2 border-b border-border last:border-0"
              >
                <div>
                  <p className="font-semibold text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.quantity} {item.unit}
                  </p>
                </div>
                {selectedDelivery.status === 'Delivered' && (
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                )}
              </div>
            ))}
          </Card>
        </div>

        {/* Proof of Delivery */}
        {selectedDelivery.status === 'Delivered' && (
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Proof of Delivery
            </h2>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm">Signature Captured</p>
                  <p className="text-xs text-muted-foreground">Feb 10, 2:30 PM</p>
                </div>
                <FileText className="h-5 w-5 text-accent" />
              </div>
            </Card>
          </div>
        )}

        {/* Upload POD for Out for Delivery */}
        {selectedDelivery.status === 'Out for Delivery' && (
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Expected Soon
            </h2>
            <Card className="p-6 text-center border-dashed border-2 border-accent/50">
              <Camera className="h-8 w-8 text-accent mx-auto mb-2 opacity-50" />
              <p className="text-sm font-semibold text-muted-foreground">
                Proof of delivery will appear here
              </p>
            </Card>
          </div>
        )}

        {/* Summary Info */}
        <Card className="p-4 bg-primary/5">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Order Summary
            </p>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Order Date:</span>
              <span className="font-semibold">Feb {selectedDelivery.id === '1023' ? 11 : 10}, 2025</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Expected Delivery:</span>
              <span className="font-semibold">{selectedDelivery.estimatedDelivery}</span>
            </div>
            <div className="flex justify-between text-sm border-t border-border pt-2 mt-2">
              <span className="font-bold">Total Items:</span>
              <span className="font-bold">
                {selectedDelivery.items.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            </div>
          </div>
        </Card>
      </main>
    </div>
  )
}
