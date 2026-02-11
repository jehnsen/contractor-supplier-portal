'use client'

import { useState } from 'react'
import Link from 'next/link'
import { DashboardHeader } from '@/components/dashboard-header'
import { ProductListItem } from '@/components/product-list-item'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, X, ArrowLeft, ShoppingCart } from 'lucide-react'

// Mock products
const PRODUCTS = [
  {
    id: '1',
    name: 'Portland Cement Type 1',
    sku: 'PC-001',
    units: [
      { name: 'Sack', price: 230.0 },
      { name: 'Kilo', price: 12.0 },
    ],
  },
  {
    id: '2',
    name: '10mm Rebar',
    sku: 'RB-010',
    units: [{ name: 'Length', price: 180.0 }],
  },
  {
    id: '3',
    name: 'Elastoseal',
    sku: 'ES-001',
    units: [
      { name: 'Box', price: 2500.0 },
      { name: 'Sachet', price: 50.0 },
    ],
  },
  {
    id: '4',
    name: 'Sand (Yellow)',
    sku: 'SD-YLW',
    units: [
      { name: 'Bag', price: 150.0 },
      { name: 'Ton', price: 2800.0 },
    ],
  },
  {
    id: '5',
    name: 'Gravel 20mm',
    sku: 'GR-20',
    units: [
      { name: 'Bag', price: 180.0 },
      { name: 'Ton', price: 3200.0 },
    ],
  },
]

const PROJECTS = [
  { id: '1', name: 'Villa Remedios Project' },
  { id: '2', name: 'Downtown Office Complex' },
  { id: '3', name: 'Highway Bridge Extension' },
]

interface CartItem {
  productId: string
  quantity: number
  unit: { name: string; price: number }
  product: (typeof PRODUCTS)[0]
}

export default function CatalogPage() {
  const [selectedProject, setSelectedProject] = useState<string>('1')
  const [searchQuery, setSearchQuery] = useState('')
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const filteredProducts = PRODUCTS.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAddToCart = (
    productId: string,
    quantity: number,
    unit: { name: string; price: number }
  ) => {
    const product = PRODUCTS.find((p) => p.id === productId)!
    const existingItem = cartItems.find(
      (item) => item.productId === productId && item.unit.name === unit.name
    )

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item === existingItem ? { ...item, quantity } : item
        )
      )
    } else {
      setCartItems([
        ...cartItems,
        { productId, quantity, unit, product },
      ])
    }
  }

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.unit.price,
    0
  )

  const currentProject = PROJECTS.find((p) => p.id === selectedProject)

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

        {/* Project Selector */}
        <div className="space-y-2">
          <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            Delivery Site
          </label>
          <Select value={selectedProject} onValueChange={setSelectedProject}>
            <SelectTrigger className="h-12 border-2 border-primary/20 text-base font-semibold">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PROJECTS.map((project) => (
                <SelectItem key={project.id} value={project.id}>
                  {project.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Search Bar */}
        <div className="sticky top-16 bg-background z-10 py-2 space-y-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by product name or SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10 h-12 border-2 border-primary/20 text-base font-semibold"
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSearchQuery('')}
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
          {searchQuery && (
            <p className="text-xs text-muted-foreground">
              Found {filteredProducts.length} product(s)
            </p>
          )}
        </div>

        {/* Product List */}
        <div className="space-y-2 pb-24">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductListItem
                key={product.id}
                {...product}
                onAddToCart={handleAddToCart}
              />
            ))
          ) : (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">No products found.</p>
            </Card>
          )}
        </div>
      </main>

      {/* Cart Summary Footer */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-primary/20 shadow-lg">
          <div className="mx-auto max-w-2xl px-4 py-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-muted-foreground">
                  {cartItems.length} item(s) in cart
                </p>
                <p className="text-lg font-bold">
                  ₱{cartTotal.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <Badge variant="default" className="bg-accent text-accent-foreground">
                Ready to Checkout
              </Badge>
            </div>
            <Link href="/checkout">
              <Button
                size="lg"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12 font-bold text-base"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
