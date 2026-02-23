# MenuGen — AI Menu Generator za restorane 🍽️

Kompletni SaaS alat za restorane koji automatski generira višejezične jelovnike (HR/EN/DE/IT), Wolt/Glovo opise jela, Instagram postove i QR digitalne menije.

## Tech Stack

- **Frontend:** Next.js 14 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS + custom design tokens
- **Backend:** Supabase (Auth, PostgreSQL, Storage, RLS)
- **AI:** Claude API (Anthropic) za generiranje opisa
- **State:** Zustand za client-side state management
- **Deploy:** Vercel

## Quick Start

### 1. Install

```bash
git clone <your-repo>
cd menu-generator
npm install
```

### 2. Supabase Setup

1. Kreiraj novi projekt na [supabase.com](https://supabase.com)
2. U SQL Editoru pokreni: `supabase/migrations/001_initial_schema.sql`
3. Kopiraj `.env.local` i popuni:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
ANTHROPIC_API_KEY=your-anthropic-api-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
ADMIN_EMAIL=admin@menugen.hr
```

### 3. Run

```bash
npm run dev
```

Otvori [http://localhost:3000](http://localhost:3000)

### 4. Admin pristup

Registriraj se s emailom iz `ADMIN_EMAIL` env varijable. U Supabase SQL editoru:
```sql
UPDATE profiles SET is_admin = true, plan = 'annual' WHERE email = 'admin@menugen.hr';
```

## Arhitektura projekta

```
src/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── layout.tsx                  # Root layout + metadata
│   ├── globals.css                 # Tailwind + custom styles
│   ├── auth/page.tsx               # Login/Register (Supabase Auth)
│   ├── onboarding/page.tsx         # 3-step wizard
│   ├── api/ai/route.ts             # Claude API endpoint
│   └── (dashboard)/                # Route group — shared layout
│       ├── layout.tsx              # Sidebar + nav + toast + upgrade modal
│       ├── page.tsx                # Dashboard with stats
│       ├── generator/page.tsx      # AI Generator (Claude API)
│       ├── menu/page.tsx           # Jelovnik CRUD + drag & drop
│       ├── qr/page.tsx             # QR Meni (ProGate wrapped)
│       ├── print/page.tsx          # Print Meni (Elegant template)
│       ├── social/page.tsx         # Instagram/TikTok (ProGate wrapped)
│       ├── delivery/page.tsx       # Wolt/Glovo (ProGate wrapped)
│       ├── settings/page.tsx       # Postavke + logout
│       └── admin/page.tsx          # Admin panel (user management)
├── components/
│   └── ui/index.tsx                # Card, Toast, Badge, LangTabs, ProGate, UpgradeModal...
├── lib/
│   ├── constants.ts                # Plans, languages, categories, design tokens
│   ├── store.ts                    # Zustand store (auth, restaurant, items, toast)
│   ├── supabase.ts                 # Browser + Server client
│   └── utils.ts                    # cn(), getName(), getDesc(), formatPrice()...
├── types/
│   └── index.ts                    # TypeScript types za sve entitete
└── middleware.ts                    # Auth middleware (protect /dashboard)

supabase/
└── migrations/
    └── 001_initial_schema.sql      # Kompletna DB shema s RLS, triggerima, storage
```

## Plan System

| Feature | Free | Sezonski (€29/mj) | Godišnji (€249/god) |
|---------|------|--------------------|---------------------|
| Jela | 5 | ∞ | ∞ |
| Jezici | HR | HR/EN/DE/IT | HR/EN/DE/IT |
| AI generacije | 3 | 100/mj | ∞ |
| Print | Elegant | Elegant | Elegant |
| Social | ✕ | ✓ | ✓ |
| WhatsApp | ✕ | ✓ | ✓ |
| Delivery | ✕ | ✓ | ✓ |
| QR Meni | ✕ | ✓ | ✓ |

## Supabase Schema

- **profiles** — extends auth.users (plan, ai_used, is_admin)
- **restaurants** — owner_id, name, city, type, languages[], logo_url, slug
- **categories** — multilingual category names
- **menu_items** — 4 jezična naziva/opisa, price, allergens, badge, image_url
- **ai_generations** — log svih AI poziva
- **qr_scans** — tracking QR skeniranja

Svi tablovi imaju Row Level Security (RLS).

## Key Features

### AI Generator
- Integriran s Claude API (Sonnet)
- Generira: nazive na 4 jezika, opise, Wolt/Glovo, Instagram post, alergene
- Tracking broja generacija po korisniku

### Paywall
- **ProGate** component: blur overlay za free korisnike
- **ProBadge** na sidebar navigaciji
- **UpgradeModal** s feature listom
- Edit modal: EN/DE/IT polja zaključana (readOnly + opacity) za free

### Print
- Samo Elegant template (serif, tanke linije)
- Language/price/description toggle
- `window.print()` s print CSS media query
- Bez QR koda u printanom meniju

## Deploy na Vercel

```bash
npm run build
vercel deploy --prod
```

Environment varijable postavi u Vercel Dashboard > Settings > Environment Variables.

## Budžet breakdown (€1000)

| Stavka | Cijena |
|--------|--------|
| Supabase (free tier) | €0 |
| Vercel (free tier) | €0 |
| Anthropic API (~1000 gen/mj) | ~€5/mj |
| Domena (.hr) | ~€15/god |
| **Preostaje za development/marketing** | **~€970** |

## TODO za produkciju

- [ ] Stripe integracija za plaćanje
- [ ] Email verifikacija (Supabase auth email)
- [ ] Image upload na Supabase Storage
- [ ] QR code generiranje na serveru (qrcode library)
- [ ] Public meni stranica (/menu/[slug])
- [ ] Drag & drop reordering sa Supabase sync
- [ ] Rate limiting na AI endpoint
- [ ] SEO meta tagovi za landing
- [ ] Analytics (Plausible/Umami)
- [ ] PWA support za mobilne korisn.
