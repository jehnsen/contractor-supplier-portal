# SaaS Product Solution Concept: HardwarePOS + Site-to-Store

**A vertical SaaS for hardware and construction-supply stores, with a mobile-first ordering portal for their contractor customers**

| | |
|---|---|
| Product | HardwarePOS (store system) + Site-to-Store (contractor portal) — working names |
| Delivery model | Multi-tenant cloud SaaS, monthly subscription per store |
| Vertical | Hardware and construction-supply retail only |
| Launch market | North Luzon, Philippines (Ilocos Region, Cagayan Valley, Cordillera) |
| Target launch | 2027 |
| Status | Concept draft, December 2026. Contractor portal exists as a UI prototype on mock data. Market figures are estimates. |

---

## 1. Product vision

> Every hardware store that sells to contractors on credit can take orders from the job site, know each contractor's balance before releasing goods, and prove every delivery — from one system it subscribes to monthly.

### One-line pitch

**The store system that controls contractor credit and proves every delivery.**

### Product principles

1. **Built for hardware only.** Every feature serves a hardware or construction-supply store. Requests from other retail types are declined.
2. **The store owns its customers.** The platform is not a marketplace. Contractors see only their own store's catalog, prices and balance.
3. **Rules decide money; AI only drafts.** Prices, credit checks and ledger postings come from the system's rules. AI may turn a message into a draft order that a person confirms.
4. **Works on weak signal.** The counter keeps selling and the portal keeps browsing when the internet drops.
5. **Compliant by default.** BIR invoicing requirements are built into the core, not added per store.
6. **Thumb-first and sunlight-readable.** Field users work on basic Android phones, outdoors, often one-handed.

---

## 2. Problem

Independent hardware stores sell a large share of their volume to contractors on credit. Today, in most of these stores (working assumption, to be confirmed):

| Step | Current practice | Result |
|---|---|---|
| Ordering | Calls, texts, Messenger, Viber | Orders lost or misread; clerk time |
| Pricing | Price list or memory | Inconsistent prices, margin leakage |
| Credit check | Ledger flipped by the owner, or none | Over-extended accounts, bad debt |
| Delivery | Handwritten receipt, sometimes unsigned | Disputes over what arrived |
| Billing | Statement compiled by hand at month end | Late billing, late payment |
| Stock | Counted by walking the warehouse | Selling what isn't there |

Contractors, in turn, can't see delivery status from site, can't see what they owe per project, and must call to order.

**Why existing products don't solve it:**

- **Generic cloud POS** (StoreHub, KwikPOS, Divergent, Qashier) handle cash sales but not contractor credit, project sites, dispatch or a customer-facing app.
- **Hardware-focused POS** (such as Merchantry) handle hardware units and price tiers, but no contractor ordering app or delivery proof was found.
- **Construction marketplaces** (BuildHub with Hubware and BuildMart PH) connect contractors and stores, but the marketplace owns the relationship.

---

## 3. Users

### 3.1 Store side (the paying tenant)

| Role | Main jobs | Primary surface |
|---|---|---|
| Owner | Approve credit overrides, watch exposure, sales and stock | Owner dashboard (mobile + web) |
| Manager | Price lists, contractor accounts, approvals | Back office (web) |
| Cashier | Counter sales, invoices, payments | POS terminal |
| Order clerk | Review portal and AI-drafted orders, confirm | Back office order queue |
| Warehouse | Receive stock, pick and load orders | Mobile / tablet |
| Dispatcher | Assign trucks and drivers, schedule deliveries | Back office dispatch board |
| Driver | Deliver, capture proof, record partial delivery | Driver app (mobile PWA) |
| Accounting | Payments, statements, aging, BIR reports | Back office |

### 3.2 Contractor side (free users invited by the store)

| Role | Main jobs | Primary surface |
|---|---|---|
| Contractor admin (owner or engineer) | Order, approve foreman requests, view balance and statements, manage project sites | Site-to-Store app |
| Foreman / site user | Request materials for a site; track delivery | Site-to-Store app (limited) |

### 3.3 Personas

**Aling Rosa — store owner, 2 branches, Ilocos Norte.** About 25 contractor accounts make up roughly 40% of sales. Balances live in a ledger and Excel. Three accounts are months overdue and dispute deliveries.

**Engr. Cruz — contractor, 3 active sites.** Texts orders from different sites, waits on trucks without updates, and gets surprised by month-end balances.

**Benjo — delivery driver.** Uses a basic Android phone with patchy data. Needs one screen: next stop, items, capture proof.

---

## 4. Solution overview

### 4.1 Product suite

| Product | For | Form |
|---|---|---|
| **HardwarePOS Counter** | Cashiers | POS terminal app (offline-capable) with receipt printer support |
| **HardwarePOS Back Office** | Owner, manager, clerk, accounting, dispatcher | Web app |
| **Owner app** | Owner | Mobile view of back office: approvals, dashboard, alerts |
| **Driver app** | Drivers | Mobile PWA, offline-capable |
| **Site-to-Store** | Contractors and foremen | Mobile-first PWA, installable from browser |
| **Order Assistant (AI)** | Contractors (sending), clerks (confirming) | Messenger / Viber / SMS / in-app voice and photo intake |

### 4.2 End-to-end flow

```mermaid
flowchart LR
    subgraph Contractor
      A1[Site-to-Store order]
      A2[Message / voice note / photo]
      A3[Foreman request]
    end
    A3 -->|contractor approves| A1
    A2 -->|AI drafts order| Q
    A1 --> Q[Store order queue]
    Q --> C{Credit check}
    C -->|within limit| P[Confirm + invoice]
    C -->|over limit| O[Blocked or owner override]
    O -->|approved, reason logged| P
    P --> D[Pick, load, dispatch]
    D --> E[Driver delivers<br/>photo + signature + GPS]
    E -->|full or partial| L[Ledger + statement updated]
    W[Walk-in counter sale] --> P
```

---

## 5. Capabilities by module

Priority: **MVP** = needed for the first paid pilot. **V1** = needed for general availability. **Later** = after product-market fit.

### 5.1 Catalog and multi-unit inventory

| Capability | Priority |
|---|---|
| Products with SKU, category, brand, photos | MVP |
| Multiple selling units per product (sack/kilo, box/piece, length/meter, ton/bag) with conversion to a base unit | MVP |
| Independent price per unit (₱230/sack is not 40 × ₱12/kg) | MVP |
| Stock kept in base unit per branch; sales in any unit deduct correctly | MVP |
| Starter hardware catalog template (common cement, rebar, lumber, roofing, plumbing, electrical items) for fast onboarding | V1 |
| Receiving, stock adjustments, stock counts with variance report | V1 |
| Reorder points and low-stock alerts | V1 |
| Branch-to-branch transfers | V1 |
| Item weight for truck load planning | Later |
| Supplier purchase orders | Later |

### 5.2 Pricing

| Capability | Priority |
|---|---|
| Retail price list | MVP |
| Contractor price tiers assigned per account | MVP |
| Account-specific special prices | V1 |
| Quantity breaks (e.g., price drops at 100 sacks) | V1 |
| Scheduled price changes (cement price increases) | Later |

### 5.3 Contractor accounts and credit control

| Capability | Priority |
|---|---|
| Contractor account with credit limit, terms (e.g., 30 days), price tier | MVP |
| Available credit = limit − posted balance − confirmed but unbilled orders | MVP |
| Credit check at order confirmation; block when over limit | MVP |
| Owner override with required reason, logged and notified | MVP |
| Auto-hold when any invoice is past a set number of days overdue | V1 |
| Receivables aging (current, 30, 60, 90+) | MVP |
| Payments: cash, check, bank transfer, GCash/Maya; apply to invoices | MVP |
| Statement of account per contractor and per project, PDF and share link | MVP |
| Collection reminders by SMS / Messenger | V1 |
| Post-dated check tracking | V1 |

### 5.4 Site-to-Store contractor portal

| Capability | Priority |
|---|---|
| Invite-only login (store creates the account; contractor sets password or PIN) | MVP |
| Catalog with the contractor's own prices and unit toggle | MVP |
| Cart with live credit check before submit | MVP |
| Project sites: name, address, map pin, site contact | MVP |
| Order history and status per project | MVP |
| Delivery tracking with driver, truck, ETA and proof | MVP |
| Balance, credit available and statement of account | MVP |
| Foreman request → contractor approval | V1 |
| Reorder from a previous order | V1 |
| Offline catalog browsing (cached) | V1 |
| Push / SMS notifications for status changes | V1 |
| Material estimates per project (budget vs. ordered) | Later |

The existing prototype covers the dashboard, catalog, tracker, statement and login screens, plus wireframes in `design/wireframes/` for checkout, projects and account.

### 5.5 Order management

| Capability | Priority |
|---|---|
| Unified order queue: portal, AI-drafted, phone-entered, counter | MVP |
| Order states: Draft → Submitted → Confirmed → Picking → Out for delivery → Delivered / Partially delivered → Billed | MVP |
| Edit quantities and substitute items before confirming, with contractor notified | V1 |
| Back-orders for out-of-stock lines | V1 |
| Returns and credit memos | V1 |

### 5.6 Dispatch and proof of delivery

| Capability | Priority |
|---|---|
| Dispatch board: assign driver and truck, schedule date | MVP |
| Driver app: delivery list, item checklist, navigation link | MVP |
| Proof capture: photo, signature, receiver name, timestamp, GPS | MVP |
| Partial delivery and rejected items, reflected in billing | MVP |
| Works offline; uploads proof when signal returns | MVP |
| Route grouping of deliveries per truck | Later |
| Truck capacity (weight / volume) checks | Later |

### 5.7 Counter POS

| Capability | Priority |
|---|---|
| Fast sale with barcode or search, unit selection | MVP |
| Cash, e-wallet, card, and charge-to-account (with credit check) | MVP |
| BIR-compliant invoice with all required fields (see section 9) | MVP |
| Offline selling with local queue and sync | MVP |
| Thermal printer, cash drawer, barcode scanner support | MVP |
| X and Z readings, shift close | MVP |
| Senior citizen / PWD discounts with required details | MVP |
| Void, return and reprint with audit trail | MVP |

### 5.8 Owner dashboard and reports

| Capability | Priority |
|---|---|
| Today: sales, collections, orders waiting, deliveries out | MVP |
| Credit exposure: total receivables, overdue, accounts over limit | MVP |
| Override approvals from phone | MVP |
| Sales by product, category, contractor, branch | V1 |
| Gross margin by product and contractor | V1 |
| Stock value and slow-moving items | V1 |
| Plain-language questions ("Who is over 60 days?") answered from data | Later |

### 5.9 Order Assistant (AI intake)

| Capability | Priority |
|---|---|
| Contractor sends text in English, Tagalog, Taglish or Ilocano; system drafts order | V1 |
| Voice note transcription to draft order | V1 |
| Photo of handwritten materials list to draft order | V1 |
| Item matching to the store's catalog with unit detection ("50 sako semento" → Portland Cement, 50 × Sack) | V1 |
| Unclear or unmatched lines flagged for the clerk | V1 |
| Channels: in-app first; Messenger, Viber, SMS next | V1 / Later |

**Guardrails**

- The assistant produces a **draft only**. A clerk or the contractor confirms before anything is ordered.
- Prices, credit checks and ledger entries never come from the AI.
- Each matched line shows the original text beside it so the clerk can check it quickly.
- Low-confidence matches are highlighted, not silently guessed.
- Messages and attachments are retained per the store's data settings and the Data Privacy Act.

---

## 6. Key user journeys

### 6.1 Contractor orders from site

1. Engr. Cruz opens Site-to-Store and picks the project site.
2. Searches "cement", toggles **Sack**, sets 50, adds 20 lengths of 10mm rebar.
3. Cart shows total ₱15,100 and **available credit ₱120,000 — OK**.
4. Chooses "Deliver tomorrow AM" and submits.
5. Store clerk sees it in the queue, confirms; invoice is generated; contractor gets a notification.
6. Dispatcher assigns truck NAE-1234 and driver Benjo.
7. Benjo delivers, captures photo and the foreman's signature. One rebar bundle is short; he marks 18 of 20 delivered.
8. Billing adjusts to the delivered quantity; the statement updates; the contractor sees the proof in the app.

### 6.2 Order over the credit limit

1. A contractor submits an order that would exceed available credit by ₱15,160.
2. The portal already warned before submitting; the contractor submitted anyway as a request.
3. The store queue shows it as **Blocked — over limit**.
4. Aling Rosa gets an alert on her phone, sees the account's aging, and either rejects it or approves with a reason ("paid by check today").
5. The override is logged with who, when and why.

### 6.3 Order by voice note

1. A foreman sends a Viber voice note: "Boss, 30 sako semento, 10 piraso 12mm, isang drum ng elastoseal, sa Brgy. San Nicolas site."
2. The assistant drafts 3 lines; "drum of Elastoseal" is unmatched because the store sells it by box and sachet.
3. The clerk fixes that line, picks the San Nicolas project site, and sends it to the contractor admin to confirm.
4. From there it follows the normal flow.

### 6.4 Month-end

1. Accounting opens aging; statements are already current.
2. Sends statement links to all contractors with balances by SMS or Messenger.
3. Accounts over 60 days are automatically put on hold for new portal orders.

### 6.5 New store onboarding (target: live in 7 days)

| Day | Step |
|---|---|
| 1 | Sign-up, store and branch setup, BIR details, users and roles |
| 2 | Import catalog from spreadsheet or start from hardware template; set units and prices |
| 3 | Opening stock count |
| 4 | Import contractor accounts, limits and opening balances |
| 5 | Register POS terminal with BIR (assisted) |
| 6 | Staff training; first counter sales |
| 7 | Invite first contractors; first delivery recorded with proof |

---

## 7. Hardware domain model

The vertical advantage lives in the data model. Core entities:

| Entity | Key fields and rules |
|---|---|
| **Tenant (store)** | Business name, TIN, BIR registration, plan, settings |
| **Branch** | Address, BIR branch code, terminals |
| **Terminal** | Machine identification number, permit details, own invoice series |
| **User / Role** | Store roles (section 3.1); permissions per branch |
| **Product** | SKU, name, category, base unit, weight |
| **Product unit** | Unit name, conversion to base unit, barcode, selling price per price tier |
| **Price tier** | Retail, Contractor A, Contractor B, special per account |
| **Stock** | Quantity in base unit per branch; movements with reason and user |
| **Contractor account** | Credit limit, terms, price tier, hold status, contact |
| **Contractor user** | Admin or site user; linked to one or more accounts |
| **Project site** | Name, address, map pin, site contact; belongs to contractor account |
| **Order** | Source (portal, AI, phone, counter), project site, state, delivery schedule |
| **Order line** | Product, unit, quantity, price at confirmation, delivered quantity |
| **Invoice** | BIR-compliant document; sequential per terminal; immutable once issued |
| **Delivery** | Truck, driver, schedule, state |
| **Proof of delivery** | Photos, signature, receiver, timestamp, GPS, delivered vs. ordered quantities |
| **Payment** | Method, amount, reference, applied invoices |
| **Ledger entry** | Debit or credit to contractor account; source document; never edited, only reversed |
| **Credit override** | Order, amount over limit, approver, reason, timestamp |
| **Audit log** | Every sensitive action: voids, reprints, price changes, overrides |

**Key rules**

- Stock is always stored in the base unit; each selling unit converts on sale.
- Price at confirmation is copied onto the order line, so later price changes don't alter past orders.
- Invoices and ledger entries are append-only; corrections use credit memos and reversals.
- Credit check: `limit − posted balance − confirmed unbilled orders − this order ≥ 0`, otherwise block or override.

---

## 8. SaaS architecture

### 8.1 Overview

```mermaid
flowchart TB
    subgraph Clients
      POS[Counter POS<br/>offline-capable]
      BO[Back office web]
      OWN[Owner mobile]
      DRV[Driver PWA]
      STS[Site-to-Store PWA]
      MSG[Messenger / Viber / SMS]
    end
    subgraph Cloud
      API[API gateway<br/>auth, tenant resolution]
      CORE[Core services<br/>catalog, orders, credit, ledger, invoicing]
      DISP[Dispatch + POD service]
      AI[Order Assistant<br/>transcription + extraction]
      NOTIF[Notifications<br/>push, SMS, chat]
      JOBS[Background jobs<br/>sync, reports, reminders]
      DB[(Relational DB<br/>tenant-scoped)]
      FILES[(Object storage<br/>photos, signatures, PDFs)]
    end
    POS & BO & OWN & DRV & STS --> API
    MSG --> AI --> CORE
    API --> CORE & DISP
    CORE & DISP --> DB
    DISP --> FILES
    CORE --> NOTIF
    JOBS --> DB
```

### 8.2 Decisions

| Area | Approach |
|---|---|
| Tenancy | Shared database, every row scoped by tenant; enforced in the data access layer and tested. Option to move large tenants to dedicated databases later. |
| Backend | Laravel API (per the existing plan), with token authentication |
| Web clients | Next.js; Site-to-Store already started as a Next.js PWA |
| Counter POS | Needs reliable access to thermal printers, cash drawers and offline storage. Decide between a desktop wrapper (e.g., Tauri or Electron) and a browser POS with a small local print agent. |
| Offline | Counter: local database and outbound queue; each terminal issues invoices from its own BIR series, so no conflicts. Driver app: queued proof uploads. Portal: cached catalog, orders queued until online. |
| Sync conflicts | Server is the source of truth for stock and credit; offline counter sales are accepted and flagged if they push stock negative or exceed credit |
| Files | Photos and signatures compressed on device before upload |
| Notifications | Web push, SMS fallback; Messenger/Viber where the contractor opted in |
| Payments | GCash / Maya / bank payment links for collections (V1); store receives funds directly |
| Integrations | Spreadsheet import and export; accounting export; BIR e-invoicing transmission when required |
| Hosting | Cloud region near the Philippines; daily backups with point-in-time restore |

### 8.3 Security and data protection

- Role-based access per branch; contractors see only their own accounts
- Two-step verification for owners and managers
- Encryption in transit and at rest
- Audit log for every money-related action
- Data processing agreement with each store; privacy notice for contractors (Data Privacy Act, RA 10173)
- Tenant data export on request and on cancellation

---

## 9. Compliance built into the product

POS software that issues invoices must be accredited by BIR under RMO 24-2023. Accreditation is free, but the system must have these features, which map to product requirements:

| BIR requirement | Product implementation |
|---|---|
| Accumulated grand total | Per-terminal grand total that cannot be reset |
| Tamper-free | Signed, append-only invoice and journal records |
| Activity / transaction log | Audit log (section 7) |
| Non-volatile memory | Local persistent storage on terminal + server copy |
| E-journal / audit journal | Electronic copy of every invoice and adjustment |
| Sales readings | X and Z readings per terminal |
| Back-end reports | Sales book and summaries per BIR format |
| Sequential accountable documents | Separate invoice series per terminal, minimum 6 digits |
| Reprint | Reprint marked as reprint, logged |
| Data retention | Retained per BIR rules; not deletable by store users |
| Sales data transmission | Built to transmit when BIR requires it |
| Invoice content | Seller details, TIN, machine number, buyer details for VAT sales, VAT breakdown, senior/PWD details, supplier accreditation and permit numbers |

**Release discipline:** major enhancements need re-accreditation. Keep the invoicing core as a separately versioned component that changes rarely, and ship portal, dispatch, AI and reporting features around it.

**To confirm with the BIR district office:** whether the cloud POS is treated as POS software or as subscription-based e-invoicing software; and whether the contractor portal needs only registration since it doesn't issue invoices.

---

## 10. SaaS packaging

### 10.1 Plans

Prices are starting points to test with pilots. Competitors charge about ₱1,000–2,000 a month for hardware POS and ₱1,400–7,500 for generic POS.

| | **Counter** | **Contractor** (main plan) | **Multi-branch** |
|---|---|---|---|
| Price | ₱1,500 / month | ₱3,000 / month | ₱3,000 + ₱1,200 per extra branch or terminal |
| Counter POS, BIR invoicing | ✓ (1 terminal) | ✓ (1 terminal) | ✓ |
| Multi-unit inventory, price tiers | ✓ | ✓ | ✓ |
| Contractor accounts, credit control, aging | Basic (no limits) | ✓ | ✓ |
| Site-to-Store portal | — | ✓ unlimited contractors | ✓ |
| Dispatch and proof of delivery | — | ✓ | ✓ |
| Owner app and alerts | Basic | ✓ | ✓ |
| Branch transfers, consolidated reports | — | — | ✓ |
| Order Assistant (AI) | — | Add-on | Add-on |

**Other fees and terms**

- **Setup:** ₱5,000–10,000 one-time (catalog import, unit setup, account migration, training, BIR registration help)
- **Annual prepay:** 12 months for the price of 10
- **Trial:** guided 30-day pilot rather than a self-serve free trial, since setup needs help
- **No transaction fees** on store sales
- **Hardware:** sold at cost or through partners

### 10.2 Tenant lifecycle

| Stage | Product behavior |
|---|---|
| Sign-up | Store details, plan, branches; onboarding checklist appears |
| Onboarding | Checklist (section 6.5) with progress; support can assist inside the tenant with permission |
| Active | Usage tracked for health score |
| Past due | Grace period; reminders; read-only back office after 15 days. **Counter POS keeps selling and issuing invoices**, because blocking sales would break BIR compliance and the store's business. |
| Cancelled | Full data export; data retained per BIR rules, then deleted |

---

## 11. Non-functional requirements

| Area | Target |
|---|---|
| Counter speed | Add item and complete a cash sale in under 15 seconds for a trained cashier |
| Offline | Counter sells for at least 3 days offline; driver app holds a full day of deliveries |
| Devices | Portal and driver app usable on low-end Android phones (2 GB RAM) over 3G |
| Page weight | Portal first load under 1 MB; catalog cached after first visit |
| Availability | 99.5% monthly for cloud services |
| Data | Daily backups; restore tested monthly |
| Languages | English and Tagalog at launch; Ilocano for the portal and assistant |
| Readability | High contrast for outdoor use; large touch targets; primary actions at the bottom of the screen |
| Accessibility | Works with large system font sizes |

---

## 12. Product metrics

| Stage | Metric | Target |
|---|---|---|
| Activation | Store live (first invoice + first contractor order + first proof) within 7 days | 80% of new stores |
| Adoption | Share of contractor orders arriving via portal or assistant (not phone) | 50% by month 3 |
| Adoption | Deliveries with proof captured | 90%+ |
| Value | Change in receivables over 60 days, per store | Down 25% in 6 months |
| Value | Delivery disputes reported by owner | Down by half |
| Retention | Monthly store churn | Under 2% |
| Retention | Weekly active contractors per store | Growing month on month |
| Assistant | Draft lines accepted without edit | 85%+ |

---

## 13. Market fit and vertical focus

### 13.1 Why vertical SaaS

| Hardware need | Generic POS | This product |
|---|---|---|
| Multi-unit items with conversion | Separate SKUs or not supported | Native |
| Contractor price tiers | Basic discounts | Native |
| Credit limits checked at order time | Rarely | Native |
| Orders per project site | No | Native |
| Dispatch and delivery proof | No | Native |
| Partial deliveries | No | Native |
| Customer ordering app | No | Site-to-Store |

Focus keeps the product simple, makes onboarding faster (a reusable hardware catalog template), and makes sales easier ("used by hardware stores in Laoag and Tuguegarao"). The contractor portal also creates switching costs: once contractors order through the app, the store is unlikely to change systems.

Vertical means **hardware and construction supply only** — expanding later into adjacent businesses such as aggregates, lumber, electrical and plumbing suppliers, and into other regions. It does not mean adding restaurants or groceries.

### 13.2 Market relevance

- About **10% of Philippine MSMEs are fully digitalized** (survey cited in DTI's MSME plan), so most stores still rely on manual or partly manual processes.
- Construction ordering is commonly done **through messaging apps, email or in person**, according to BuildHub's founders, which supports message-based AI intake.
- BIR requires accredited systems for POS invoicing, and electronic invoicing rules are tightening for covered taxpayers (31 December 2026 deadline; coverage of small stores unclear).
- Digital payments (GCash, Maya, bank transfer) make digital statements and collection links practical.

### 13.3 Market size (estimates)

| Level | Stores | Basis |
|---|---|---|
| Philippines, hardware stores | 12,000–25,000 | Directory listings of ~3,500 to ~12,300 treated as a floor |
| North Luzon | 1,000–2,500 | ~10% of national, by share of all businesses |
| North Luzon stores with meaningful contractor credit | 150–750 | Assumed 15–30%; weakest figure |
| Central Luzon (next region) | 1,500–3,000 | ~12.7% of national establishments |

At about ₱2,500 per store per month, 30 stores produce ₱900,000 a year in recurring revenue and 100 stores ₱3 million. Break-even is estimated at roughly 35–45 stores.

### 13.4 Feasibility

| Dimension | Assessment |
|---|---|
| Market | Plausible but unproven; willingness to pay must be tested |
| Technical | Feasible with a standard stack; hardest parts are offline sync, printer support and BIR-compliant invoicing |
| Regulatory | Accreditation is free; feature requirements are detailed; upgrades need re-accreditation |
| Operational | On-site onboarding across a spread-out region limits growth speed |
| Financial | Viable as a small regional SaaS; larger only with multi-region expansion |

---

## 14. MVP scope and roadmap

### 14.1 MVP (first paid pilot)

**In:** catalog with multi-unit and contractor tiers; contractor accounts with limits and override; Site-to-Store ordering, tracking and statements; order queue; dispatch and driver proof of delivery; payments and aging; owner dashboard.

**Pilot option:** to start pilots before BIR accreditation is granted, stores can keep their current invoicing (manual or existing POS) while using credit, ordering and delivery modules. The counter POS joins once accredited.

**Out of MVP:** AI assistant, purchase orders, route planning, multi-branch consolidation.

### 14.2 Roadmap

| Phase | Period | Outcome |
|---|---|---|
| 0. Validate | Jan–Feb 2027 | 30 store interviews; 5 paid pilot deposits |
| 1. MVP build | Feb–May 2027 | Portal connected to real backend; credit, orders, dispatch, proof, statements |
| 2. Pilot | May–Aug 2027 | 5 stores live; measure portal use, proof capture, overdue reduction |
| 3. Counter POS + BIR accreditation | Mar–Sep 2027 | Accredited counter POS |
| 4. V1 general availability | Q4 2027 | Onboarding checklist, catalog template, reminders, returns, offline catalog |
| 5. Order Assistant | Late 2027 | Text, voice and photo intake |
| 6. Expansion | 2028 | Central Luzon; multi-branch features |

### 14.3 Go / no-go after validation

| Signal | Continue | Rethink |
|---|---|---|
| Stores tracking contractor credit on paper or Excel and calling it a real problem | 15+ of 30 | Under 8 |
| Pilot deposits paid | 5+ | Under 2 |
| Stated willingness to pay | ₱2,500+ / month | Under ₱1,500 |
| Stores happy with an existing POS | Under a third | Over half → sell credit, portal and dispatch as an add-on that works with their POS |

---

## 15. Assumptions and risks

| Assumption or risk | How the product addresses it |
|---|---|
| Contractors keep texting instead of using an app | Order Assistant meets them in Messenger, Viber and SMS |
| Owners won't replace an existing POS | Credit, portal and dispatch modules can run without the counter POS |
| Weak internet in provincial towns | Offline-first counter, driver app and cached catalog |
| BIR delays or rule changes | Invoicing core isolated and rarely changed; pilots can start without it |
| Drivers skip proof capture | One-screen driver flow; delivery isn't marked complete without proof |
| AI misreads orders | Drafts only, with original text shown and low-confidence lines flagged |
| Competitors add a contractor portal | Depth in credit and delivery, local support, regional density |
| Feature creep into non-hardware retail | Vertical-only principle |

---

## 16. Open questions

- What already exists in the HardwarePOS backend, and how much of section 9 is implemented?
- Desktop wrapper or browser POS with a local print agent for the counter?
- Is the cloud POS treated as POS software or subscription e-invoicing software by BIR?
- Which messaging channel do contractors in North Luzon use most: Messenger, Viber or SMS?
- Should contractor accounts span multiple stores (one login for several suppliers), or stay one store per login?
- What share of a typical store's sales is contractor credit?

---

## 17. Sources

Desk research from December 2026, mostly from search summaries; check originals before external use.

- BIR, [Digest of RMO No. 24-2023](https://bir-cdn.bir.gov.ph/local/pdf/RMO%20No.%2024-2023%20Digest%20FINAL.pdf)
- DTI, [2024 Philippine MSME Statistics](https://www.dti.gov.ph/dti-knowledge-hub/dti-statistics/dti-msme-statistics)
- DTI, [MSME Development Plan 2023–2028](https://dtiwebfiles.s3.ap-southeast-1.amazonaws.com/BSMED/MSMED+Plan+2023-2028/MSMED+Plan+2023-2028_approved+07Nov2024.v2.pdf)
- PSA RSSO I, [Establishments in the Ilocos Region, 2021](https://rsso01.psa.gov.ph/content/number-establishments-ilocos-region-increase-2021)
- PSA RSSO CAR, [2021 Updating of the List of Establishments](https://rssocar.psa.gov.ph/establishment/node/56271)
- CEIC, [Establishments by region](https://www.ceicdata.com/en/philippines/number-of-establishments-micro-small--medium-enterprises-msmes-by-region)
- BusinessList.ph, [Hardware stores](https://www.businesslist.ph/category/hardware-stores)
- Rentech Digital, [List of hardware stores in the Philippines](https://rentechdigital.com/smartscraper/business-report-details/list-of-hardware-stores-in-philippines)
- Merchantry, [POS for hardware stores](https://merchantry.io/best-pos-and-inventory-management-for-hardware)
- KwikPOS, [Pricing](https://www.kwikpos.ph/) and [BIR accreditation process](https://www.kwikpos.ph/blogs/point-of-sale/bir-pos-accreditation-process)
- Divergent POS, [Pricing](https://www.divergentpos.com/pricing/)
- HitPay, [POS systems for small businesses](https://hitpayapp.com/blog/best-pos-system-small-businesses-philippines)
- Qashier, [BIR POS registration guide](https://support.qashier.com/en/articles/8056583-philippines-guide-to-bir-pos-registration)
- The Independent Investor, [BuildMart PH and Hubware](https://theindependentinvestor.ph/buildmart-ph-and-hubware-collaborate-to-advance-construction-industry-digitization/)
- e-invoicing.org, [Philippines e-invoicing status](https://e-invoicing.org/philippines/)
