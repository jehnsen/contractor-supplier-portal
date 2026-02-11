'use client'

import { usePathname } from 'next/navigation'
import { BottomNav } from '@/components/bottom-nav'

const ROUTES_WITHOUT_NAV = ['/login', '/register', '/forgot-password']

export function ConditionalBottomNav() {
  const pathname = usePathname()

  // Don't show bottom nav on auth pages
  if (ROUTES_WITHOUT_NAV.includes(pathname)) {
    return null
  }

  return <BottomNav />
}
