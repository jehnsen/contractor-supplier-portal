import React from "react"
import type { Metadata, Viewport } from 'next'
import { ConditionalBottomNav } from '@/components/conditional-bottom-nav'

import './globals.css'

export const metadata: Metadata = {
  title: 'Site-to-Store | Construction Materials Ordering',
  description: 'Construction contractor ordering and delivery tracking PWA',
  generator: 'v0.app',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Site-to-Store',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#1a3a47',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased pb-20">
        {children}
        <ConditionalBottomNav />
      </body>
    </html>
  )
}
