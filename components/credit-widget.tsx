'use client'

import { Progress } from '@/components/ui/progress'
import { Card } from '@/components/ui/card'

interface CreditWidgetProps {
  creditLimit: number
  outstandingBalance: number
  userName: string
}

export function CreditWidget({
  creditLimit,
  outstandingBalance,
  userName,
}: CreditWidgetProps) {
  const availableCredit = creditLimit - outstandingBalance
  const usagePercentage = (outstandingBalance / creditLimit) * 100
  const isLowCredit = availableCredit < creditLimit * 0.2

  return (
    <Card className="bg-gradient-to-br from-primary to-secondary border-0 p-6 text-primary-foreground shadow-lg">
      <div className="space-y-4">
        <div>
          <p className="text-sm opacity-90">Hello, {userName}</p>
          <h1 className="text-2xl font-bold">Credit Status</h1>
        </div>

        <div className="grid grid-cols-3 gap-4 py-2">
          <div>
            <p className="text-xs opacity-75 uppercase tracking-wider">
              Credit Limit
            </p>
            <p className="text-xl font-bold">₱{creditLimit.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs opacity-75 uppercase tracking-wider">
              Available
            </p>
            <p
              className={`text-xl font-bold ${isLowCredit ? 'text-red-400' : ''}`}
            >
              ₱{availableCredit.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs opacity-75 uppercase tracking-wider">
              Outstanding
            </p>
            <p className="text-xl font-bold">
              ₱{outstandingBalance.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <p className="text-xs uppercase tracking-wider opacity-75">
              Credit Usage
            </p>
            <p className="text-sm font-semibold">{usagePercentage.toFixed(0)}%</p>
          </div>
          <Progress
            value={usagePercentage}
            className="h-3"
            style={{
              backgroundColor: 'rgba(255,255,255,0.2)',
            }}
          />
        </div>

        {isLowCredit && (
          <div className="bg-red-500/20 border border-red-400/50 rounded-md p-3 mt-4">
            <p className="text-xs font-semibold text-red-200">
              ⚠ Low Credit Warning: Available credit is below 20%
            </p>
          </div>
        )}
      </div>
    </Card>
  )
}
