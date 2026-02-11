'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Minus, Plus, Package } from 'lucide-react'

interface Unit {
  name: string
  price: number
}

interface ProductListItemProps {
  id: string
  name: string
  sku: string
  units: Unit[]
  onAddToCart: (productId: string, quantity: number, unit: Unit) => void
}

export function ProductListItem({
  id,
  name,
  sku,
  units,
  onAddToCart,
}: ProductListItemProps) {
  const [quantity, setQuantity] = useState(0)
  const [selectedUnit, setSelectedUnit] = useState(units[0])

  const handleAddToCart = () => {
    if (quantity > 0) {
      onAddToCart(id, quantity, selectedUnit)
      setQuantity(0)
    }
  }

  const isAdded = quantity > 0

  return (
    <Card className="p-4 border-b border-l-4 border-l-accent hover:shadow-md transition-shadow">
      <div className="space-y-3">
        {/* Product Header */}
        <div>
          <h3 className="font-bold text-sm">{name}</h3>
          <p className="text-xs text-muted-foreground">SKU: {sku}</p>
        </div>

        {/* Unit Toggle - Prominent Selection Cards */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Select Unit
          </p>
          <div className="grid grid-cols-2 gap-2">
            {units.map((unit) => (
              <button
                key={unit.name}
                onClick={() => setSelectedUnit(unit)}
                className={`px-3 py-3 rounded-lg border-2 transition-all cursor-pointer ${
                  selectedUnit.name === unit.name
                    ? 'border-accent bg-accent/15 shadow-md'
                    : 'border-border bg-card hover:border-primary/40 hover:bg-primary/5'
                }`}
              >
                <div className="text-left space-y-1">
                  <p className={`font-bold text-lg ${selectedUnit.name === unit.name ? 'text-accent' : 'text-primary'}`}>
                    ₱{unit.price.toFixed(0)}
                  </p>
                  <p className="text-xs font-semibold text-muted-foreground">
                    per {unit.name}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Quantity Controls */}
        {isAdded ? (
          <div className="flex items-center justify-between bg-accent/10 rounded-lg p-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setQuantity(Math.max(0, quantity - 1))}
              className="h-8 w-8 p-0"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="font-bold text-sm min-w-12 text-center">
              {quantity}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setQuantity(quantity + 1)}
              className="h-8 w-8 p-0"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <Button
            onClick={handleAddToCart}
            size="sm"
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        )}

        {isAdded && (
          <Button
            onClick={handleAddToCart}
            size="sm"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
          >
            <Package className="h-4 w-4 mr-2" />
            Add {quantity} to Cart
          </Button>
        )}
      </div>
    </Card>
  )
}
