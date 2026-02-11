'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Phone, MapPin, Truck } from 'lucide-react'

interface DriverCardProps {
  driverName: string
  vehiclePlate: string
  vehicleType: string
  onCall: () => void
}

export function DriverCard({
  driverName,
  vehiclePlate,
  vehicleType,
  onCall,
}: DriverCardProps) {
  return (
    <Card className="p-4 border-l-4 border-l-accent bg-gradient-to-r from-primary/5 to-transparent">
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <Avatar className="h-12 w-12 bg-accent text-accent-foreground flex items-center justify-center">
            <AvatarFallback>
              {driverName
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="font-bold text-sm">{driverName}</h3>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
              <Truck className="h-3 w-3" />
              <span>{vehicleType}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
              <MapPin className="h-3 w-3" />
              <span className="font-mono">{vehiclePlate}</span>
            </div>
          </div>
        </div>

        <Button
          onClick={onCall}
          size="lg"
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-10"
        >
          <Phone className="h-4 w-4 mr-2" />
          Call Driver
        </Button>
      </div>
    </Card>
  )
}
