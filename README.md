<<<<<<< HEAD
# Brick, Sand & TLB Hire Website

Directory scaffolding for a building materials and plant hire website selling bricks and sand and renting out a Tractor-Loader-Backhoe (TLB).

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Structure:** `src/` directory with `@/*` path alias

## Directory Structure

```text
.
├── public/
│   ├── docs/                  # Spec sheets, TLB hire terms & conditions
│   └── images/
│       ├── bricks/            # Brick product photos
│       ├── hero/              # Homepage & banner imagery
│       ├── sand/              # Sand & aggregate photos
│       └── tlb/               # TLB machine & site-work photos
├── src/
│   ├── app/                   # Next.js App Router pages & API routes
│   │   ├── about/             # Yard info, delivery area, safety & maintenance
│   │   ├── api/
│   │   │   ├── quotes/        # Brick/sand order & quote submission endpoint
│   │   │   └── tlb-availability/ # TLB booking date check endpoint
│   │   ├── contact/           # Contact details, yard hours, directions
│   │   ├── products/
│   │   │   ├── bricks/        # Bricks catalog page
│   │   │   └── sand/          # Sand & aggregates catalog page
│   │   ├── quote/             # Combined materials & TLB hire quote request page
│   │   ├── tlb-hire/          # TLB specifications, rates & booking page
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── catalog/           # Product cards, brick & sand quantity calculators
│   │   ├── layout/            # Header, Navbar, Footer
│   │   ├── quote/             # Quote request form
│   │   ├── tlb/               # TLB specs & booking form
│   │   └── ui/                # Reusable UI primitives
│   ├── data/                  # Static catalog & site configuration data
│   ├── lib/                   # Material calculators & formatting helpers
│   └── types/                 # TypeScript interfaces for products, rentals, quotes
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in business details.
3. Run the development server:
   ```bash
   npm run dev
   ```
=======
# MarazoConsultancy
Marazo consultancy website, specialising in construction needs.
>>>>>>> f98ea45ca7af817dd184b55d4220a853ea01dbe9
