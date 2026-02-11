'use client'

import { useState } from "react"

import Link from 'next/link'
import { DashboardHeader } from '@/components/dashboard-header'
import { CreditWidget } from '@/components/credit-widget'
import { QuickActions } from '@/components/quick-actions'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  ShoppingCart,
  Truck,
  FileText,
  AlertCircle,
} from 'lucide-react'

// Mock data
const USER_DATA = {
  name: 'Engr. Cruz',
  creditLimit: 500000,
  outstandingBalance: 380000,
}

const PROJECTS = [
  {
    id: 'project-001',
    name: 'Manila Business Complex',
    location: 'Manila, NCR',
  },
  {
    id: 'project-002',
    name: 'Cebu Industrial Park',
    location: 'Cebu, Visayas',
  },
  {
    id: 'project-003',
    name: 'Davao Logistics Hub',
    location: 'Davao, Mindanao',
  },
]

const ALL_ORDERS = [
  {
    id: '1023',
    projectId: 'project-001',
    status: 'Out for Delivery',
    items: 3,
    total: 45000,
    date: '2025-02-11',
  },
  {
    id: '1022',
    projectId: 'project-001',
    status: 'Delivered',
    items: 5,
    total: 78500,
    date: '2025-02-10',
  },
  {
    id: '1021',
    projectId: 'project-002',
    status: 'Pending Approval',
    items: 2,
    total: 12300,
    date: '2025-02-09',
  },
  {
    id: '1020',
    projectId: 'project-002',
    status: 'Delivered',
    items: 8,
    total: 156000,
    date: '2025-02-08',
  },
  {
    id: '1019',
    projectId: 'project-003',
    status: 'Out for Delivery',
    items: 4,
    total: 67500,
    date: '2025-02-07',
  },
]

const RECENT_ORDERS = ALL_ORDERS.slice(0, 3);

export default function DashboardPage() {
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS[0].id)

  // Filter orders by selected project
  const filteredOrders = ALL_ORDERS.filter(
    (order) => order.projectId === selectedProjectId
  ).slice(0, 3)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Out for Delivery':
        return 'bg-blue-100 text-blue-800'
      case 'Delivered':
        return 'bg-green-100 text-green-800'
      case 'Pending Approval':
        return 'bg-amber-100 text-amber-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Out for Delivery':
        return Truck
      case 'Delivered':
        return ShoppingCart
      case 'Pending Approval':
        return AlertCircle
      default:
        return FileText
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        projects={PROJECTS}
        selectedProjectId={selectedProjectId}
        onProjectChange={setSelectedProjectId}
      />

      <main className="mx-auto max-w-2xl px-4 py-6 space-y-6">
        {/* Credit Widget */}
        <CreditWidget
          creditLimit={USER_DATA.creditLimit}
          outstandingBalance={USER_DATA.outstandingBalance}
          userName={USER_DATA.name}
        />

        {/* Quick Actions */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/catalog">
              <Button
                variant="default"
                className="h-auto flex flex-col gap-2 py-4 px-3 rounded-lg font-semibold w-full bg-accent text-accent-foreground hover:bg-accent/90 border-0"
              >
                <ShoppingCart className="h-6 w-6" />
                <span className="text-sm">New Order</span>
              </Button>
            </Link>
            <Link href="/tracker">
              <Button
                variant="outline"
                className="h-auto flex flex-col gap-2 py-4 px-3 rounded-lg font-semibold w-full border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5 bg-transparent"
              >
                <Truck className="h-6 w-6" />
                <span className="text-sm">Track Delivery</span>
              </Button>
            </Link>
            <Link href="/">
              <Button
                variant="outline"
                className="h-auto flex flex-col gap-2 py-4 px-3 rounded-lg font-semibold w-full border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5 bg-transparent"
              >
                <AlertCircle className="h-6 w-6" />
                <span className="text-sm">My Projects</span>
              </Button>
            </Link>
            <Link href="/statement">
              <Button
                variant="outline"
                className="h-auto flex flex-col gap-2 py-4 px-3 rounded-lg font-semibold w-full border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5 bg-transparent"
              >
                <FileText className="h-6 w-6" />
                <span className="text-sm">Statement</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Recent Orders
            </h2>
            {filteredOrders.length === 0 && (
              <p className="text-xs text-muted-foreground italic">No orders yet</p>
            )}
          </div>
          <div className="space-y-2">
            {filteredOrders.map((order) => {
              const StatusIcon = getStatusIcon(order.status)
              return (
                <Card
                  key={order.id}
                  className="p-4 border-l-4 border-accent cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="font-bold text-sm">Order #{order.id}</p>
                        <span
                          className={`text-xs px-2 py-1 rounded-full font-semibold ${getStatusColor(order.status)}`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {order.items} items · {order.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm">
                        ₱{order.total.toLocaleString()}
                      </p>
                      <StatusIcon className="h-5 w-5 text-accent mt-1 ml-auto" />
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <Link href="/catalog">
          <Button
            size="lg"
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12 font-bold text-base"
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            Start New Order
          </Button>
        </Link>
      </main>
    </div>
  )
}
