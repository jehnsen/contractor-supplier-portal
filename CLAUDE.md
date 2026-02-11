Project Overview
Site-to-Store is a specialized B2B Progressive Web App (PWA) designed for construction contractors. It interfaces with the HardwarePOS Backend to allow pre-vetted contractors to order materials from job sites, track deliveries, and manage their credit lines.

Key Information
Framework: Next.js 14+ (App Router)

Styling: Tailwind CSS + shadcn/ui

Icons: Lucide React

Target Device: Mobile (Android/iOS) - "Rugged/Industrial" Design

Backend: HardwarePOS API (Laravel Sanctum)

Architecture & Design Patterns
Mobile-First Philosophy
"Thumb Zone" Design: Primary actions (Add to Cart, Checkout) must be at the bottom of the screen.

High Contrast: UI must be legible in direct sunlight (Construction Yellow/Orange on Slate).

Offline Capable: Uses Service Workers to cache the catalog for areas with poor signal.

State Management
Auth Store: Persists JWT token from Laravel Sanctum.

Cart Store: LocalStorage-backed cart handling "Sack vs. Kilo" unit logic.

Project Context: Global state to switch between different "Delivery Sites" (Projects).

API Integration Strategy
Axios Interceptor: Automatically attaches Authorization: Bearer {token} to all requests.

SWR / React Query: Used for fetching "live" data like Credit Balance and Delivery Status.

Technology Stack
JSON
{
  "next": "^14.0.0",
  "react": "^18.0.0",
  "tailwindcss": "^3.3.0",
  "lucide-react": "^0.290.0",
  "axios": "^1.6.0",
  "clsx": "^2.0.0",
  "tailwind-merge": "^2.0.0",
  "vaul": "^0.8.0" // For mobile drawers
}
UI/UX Guidelines (The "Industrial" Look)
Color Palette
Primary: Safety Orange (#F97316) - Used for "Call to Action" buttons.

Secondary: Slate (#0F172A) - Used for headers and backgrounds.

Status Colors:

Pending: Amber-500

In Transit: Blue-600 (Animation pulse)

Delivered: Emerald-600

Credit Warning: Red-600

Key Components
Unit Toggle: A pill-shaped switch explicitly showing price changes (e.g., ₱230/sack ↔ ₱12/kg).

Credit Widget: A dashboard gauge showing Available Credit vs Total Limit.

Project Selector: Top-bar dropdown to filter orders by Job Site.

Backend Integration Points
Base URL: NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1

1. Authentication
Login: POST /auth/login

Input: Email/Password provided by Hardware Store Admin.

Output: Bearer Token + User Object (with customer_id link).

Profile: GET /auth/me

Used to retrieve the linked customer_id for credit checks.

2. Catalog & Ordering
Fetch Products: GET /products/search

Filter: Backend automatically filters/prices for contractor role.

Pricing: Display contractor_price (Tier 3) instead of retail.

Submit Order: POST /sales

Payload:

JSON
{
  "customer_id": "{linked_customer_uuid}",
  "payment_method": "credit",
  "items": [
    { "product_id": "...", "quantity": 10, "unit": "sack" }
  ],
  "delivery_address": "{selected_project_site}"
}
3. Financials
Credit Check: GET /customers/{uuid}

Display: credit_limit, total_outstanding.

Logic: Disable checkout if cart_total + total_outstanding > credit_limit.

Statement: GET /customers/{uuid}/credit-ledger

Renders the "Statement of Account" view.

4. Logistics
Track Order: GET /deliveries

Filter by customer_id (handled by backend scope).

Proof of Delivery: GET /deliveries/{uuid}

Show Driver Name and Plate Number.

Folder Structure (App Router)
app/
├── (auth)/
│   └── login/page.tsx       # Simple PIN or Email login
├── (dashboard)/
│   ├── layout.tsx           # Bottom Navigation Bar
│   ├── page.tsx             # "Home" (Credit Widget + Quick Actions)
│   ├── catalog/page.tsx     # Product Search & Cart
│   ├── projects/page.tsx    # Site Management
│   ├── tracking/page.tsx    # Delivery Timeline
│   └── account/page.tsx     # Statement & Settings
├── components/
│   ├── ui/                  # Shadcn primitives (Buttons, Cards)
│   ├── credit-widget.tsx    # The financial gauge
│   └── unit-toggle.tsx      # Sack/Kilo switcher
├── lib/
│   ├── api.ts               # Axios instance
│   └── utils.ts             # Currency formatters (Centavos -> PHP)
└── types/
    └── index.ts             # TypeScript interfaces (Product, Sale, User)
Development Setup
Prerequisites
Node.js 18+

Backend API running locally or staged

Installation
npm install

Copy .env.example to .env.local

Set NEXT_PUBLIC_API_URL

Commands
Run Dev: npm run dev

Build: npm run build

Lint: npm run lint