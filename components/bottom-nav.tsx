'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Home,
  ShoppingCart,
  Truck,
  FileText,
} from 'lucide-react'

export function BottomNav() {
  const pathname = usePathname()

  const navItems = [
    {
      href: '/',
      label: 'Dashboard',
      icon: Home,
      active: pathname === '/',
    },
    {
      href: '/catalog',
      label: 'Catalog',
      icon: ShoppingCart,
      active: pathname === '/catalog',
    },
    {
      href: '/tracker',
      label: 'Track',
      icon: Truck,
      active: pathname === '/tracker',
    },
    {
      href: '/statement',
      label: 'Statement',
      icon: FileText,
      active: pathname === '/statement',
    },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-primary/20 shadow-lg z-50">
      <div className="mx-auto max-w-2xl px-0">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.href} href={item.href} className="flex-1">
                <Button
                  variant="ghost"
                  className={`w-full h-16 rounded-none flex flex-col gap-1 text-xs font-semibold ${
                    item.active
                      ? 'bg-accent/10 text-accent border-t-2 border-accent'
                      : 'text-muted-foreground hover:text-primary'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Button>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
