'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import { AlertCircle, CheckCircle2, Clock, DollarSign, Truck, Lock } from 'lucide-react'

interface CartItem {
  productId: string
  quantity: number
  unit: { name: string; price: number }
  product: {
    id: string
    name: string
    sku: string
  }
}

interface CheckoutDrawerProps {
  items: CartItem[]
  availableCredit: number
  onSubmitOrder: (paymentMethod: string, deliveryOption: string) => void
}

export function CheckoutDrawer({
  items,
  availableCredit,
  onSubmitOrder,
}: CheckoutDrawerProps) {
  const cartTotal = items.reduce(
    (sum, item) => sum + item.quantity * item.unit.price,
    0
  )

  const exceedsCredit = cartTotal > availableCredit
  const paymentMethod = 'charge-to-credit'

  return (
    <div className="space-y-4">
      {/* Credit Limit Warning Alert */}
      {exceedsCredit && (
        <Alert variant="destructive" className="border-2 border-red-500 bg-red-50 animate-pulse">
          <Lock className="h-5 w-5" />
          <AlertTitle className="text-red-900 font-bold">
            Credit Limit Exceeded
          </AlertTitle>
          <AlertDescription className="text-red-800 mt-2">
            <p className="font-semibold mb-1">
              Order Total: ₱{cartTotal.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
            </p>
            <p className="text-sm">
              Your available credit (₱{availableCredit.toLocaleString()}) is not sufficient for this order. 
              Please reduce your order quantity or contact your account manager.
            </p>
          </AlertDescription>
        </Alert>
      )}

      {/* Cart Summary */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">
          Order Summary
        </h3>
        <Card className="p-4 space-y-2">
          {items.map((item) => (
            <div
              key={`${item.productId}-${item.unit.name}`}
              className="flex justify-between items-start pb-2 border-b border-border last:border-0"
            >
              <div className="flex-1">
                <p className="text-sm font-semibold">{item.product.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.quantity} × {item.unit.name} @ ₱{item.unit.price.toFixed(2)}
                </p>
              </div>
              <p className="text-sm font-bold ml-4">
                ₱{(item.quantity * item.unit.price).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
              </p>
            </div>
          ))}
        </Card>
      </div>

      {/* Payment Method */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">
          Payment Method
        </h3>
        <Card className="p-4">
          <div className="flex items-start gap-3 py-2">
            <RadioGroupItem value="charge-to-credit" id="charge-to-credit" />
            <div className="flex-1">
              <Label htmlFor="charge-to-credit" className="font-semibold cursor-pointer">
                Charge to Credit
              </Label>
              <p className="text-xs text-muted-foreground mt-1">
                Available Credit: ₱{availableCredit.toLocaleString()}
              </p>
            </div>
            {exceedsCredit && (
              <Badge variant="destructive" className="ml-auto">
                Exceeds Limit
              </Badge>
            )}
          </div>
        </Card>
      </div>

      {/* Delivery Schedule */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">
          Delivery Schedule
        </h3>
        <Card className="p-4 space-y-3">
          <div className="flex items-start gap-3 py-2">
            <RadioGroupItem value="asap" id="deliver-asap" defaultChecked />
            <div className="flex-1">
              <Label htmlFor="deliver-asap" className="font-semibold cursor-pointer">
                <Truck className="inline h-4 w-4 mr-2" />
                Deliver ASAP
              </Label>
              <p className="text-xs text-muted-foreground mt-1">
                Next available delivery slot (1-3 business days)
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 py-2">
            <RadioGroupItem value="schedule" id="deliver-schedule" />
            <div className="flex-1">
              <Label htmlFor="deliver-schedule" className="font-semibold cursor-pointer">
                <Clock className="inline h-4 w-4 mr-2" />
                Schedule Delivery
              </Label>
              <p className="text-xs text-muted-foreground mt-1">
                Choose a specific date and time
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Total & Credit Check */}
      <Card
        className={`p-4 border-2 ${
          exceedsCredit ? 'border-red-500 bg-red-50' : 'border-green-500 bg-green-50'
        }`}
      >
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Subtotal:</span>
            <span className="font-bold">
              ₱{cartTotal.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="border-t-2 border-current opacity-20 pt-3 flex justify-between items-center">
            <span className="font-bold text-lg">Total:</span>
            <span className="font-bold text-lg">
              ₱{cartTotal.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
            </span>
          </div>

          {exceedsCredit ? (
            <div className="flex gap-2 pt-2">
              <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-red-900">
                  Credit Limit Exceeded
                </p>
                <p className="text-xs text-red-800 mt-1">
                  Order total exceeds your available credit of ₱
                  {availableCredit.toLocaleString()}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex gap-2 pt-2">
              <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-green-900">
                  Credit Check Passed
                </p>
                <p className="text-xs text-green-800 mt-1">
                  Remaining credit after this order: ₱
                  {(availableCredit - cartTotal).toLocaleString()}
                </p>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Submit Button */}
      <Button
        size="lg"
        disabled={exceedsCredit}
        onClick={() => onSubmitOrder(paymentMethod, 'asap')}
        className={`w-full h-12 font-bold text-base transition-all ${
          exceedsCredit
            ? 'bg-gray-400 text-gray-700 cursor-not-allowed opacity-50 border-2 border-red-400'
            : 'bg-accent text-accent-foreground hover:bg-accent/90'
        }`}
      >
        {exceedsCredit ? (
          <>
            <Lock className="mr-2 h-5 w-5" />
            Order Blocked - Credit Exceeded
          </>
        ) : (
          <>
            <DollarSign className="mr-2 h-5 w-5" />
            Place Order
          </>
        )}
      </Button>
    </div>
  )
}
