# ProposalFlow — Architecture

---

## Guiding Principle

Build the simplest thing that works today, structured so that every future feature slots in cleanly without rewriting what already exists.

---

## Current Architecture (MVP)

```
Browser
  ↓
Next.js App Router (app/)
  ↓
Route Handlers (app/api/)
  ↓
Supabase Client / Server
  ↓
PostgreSQL (Supabase)
  ↓
Supabase Auth (sessions + RLS)
```

---

## Folder Structure

```
proposalflow/
│
├── app/                          ← Next.js App Router root
│   ├── (auth)/                   ← Auth route group (no dashboard layout)
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── signup/
│   │       └── page.tsx
│   │
│   ├── (dashboard)/              ← Protected app route group
│   │   ├── layout.tsx            ← Sidebar + Header shell
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   └── proposals/
│   │       ├── page.tsx          ← List all proposals
│   │       ├── new/
│   │       │   └── page.tsx      ← Create proposal form
│   │       └── [id]/
│   │           └── page.tsx      ← View / edit single proposal
│   │
│   ├── (marketing)/              ← Public pages (future)
│   │   └── page.tsx              ← Landing page
│   │
│   ├── api/                      ← Server-side route handlers
│   │   └── generate/
│   │       └── route.ts          ← Proposal generation (template-based for MVP)
│   │
│   ├── layout.tsx                ← Root layout (fonts, providers)
│   └── globals.css
│
├── components/                   ← All UI components
│   ├── ui/                       ← Shadcn auto-generated components
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   └── SignupForm.tsx
│   ├── dashboard/
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── StatsCard.tsx
│   └── proposals/
│       ├── ProposalForm.tsx
│       ├── ProposalCard.tsx
│       └── ProposalViewer.tsx
│
├── lib/                          ← Shared logic, clients, utilities
│   ├── supabase/
│   │   ├── client.ts             ← Browser Supabase client
│   │   ├── server.ts             ← Server Supabase client (RSC + Route Handlers)
│   │   └── middleware.ts         ← Session refresh helper
│   └── utils.ts                  ← cn() and shared helpers
│
├── hooks/                        ← Client-side React hooks
│   ├── useUser.ts
│   └── useProposals.ts
│
├── types/                        ← All TypeScript types (single source of truth)
│   └── index.ts
│
├── middleware.ts                 ← Route protection (auth guard)
├── .env.local                    ← Local secrets (never committed)
├── .env.example                  ← Template for env vars (committed)
└── package.json
```

---

## Database Schema (MVP)

### `profiles` table

Extends Supabase `auth.users`. Created automatically on signup via trigger.

| Column | Type | Notes |
|---|---|---|
| id | UUID | FK → auth.users |
| full_name | TEXT | |
| company_name | TEXT | |
| plan | TEXT | `'free'` default |
| proposals_used_this_month | INT | Default 0 |
| proposals_limit | INT | Default 3 |
| created_at | TIMESTAMPTZ | |
| updated_at | TIMESTAMPTZ | |

> Future columns (Phase 3): `stripe_customer_id`, `stripe_subscription_id`, `subscription_status`

---

### `proposals` table

| Column | Type | Notes |
|---|---|---|
| id | UUID | PK |
| user_id | UUID | FK → profiles |
| title | TEXT | |
| client_name | TEXT | |
| industry | TEXT | |
| project_goal | TEXT | |
| tone | TEXT | professional / casual / technical / persuasive |
| generated_content | TEXT | Full proposal markdown |
| status | TEXT | draft / sent / accepted / rejected |
| created_at | TIMESTAMPTZ | |
| updated_at | TIMESTAMPTZ | |

> Future columns (Phase 2+): `pain_points`, `budget_range`, `timeline`, `tokens_used`, `model_used`, `generation_cost_usd`, `pdf_url`, `docx_url`

---

## Authentication Flow

```
User visits protected route
  ↓
middleware.ts intercepts
  ↓
Supabase session checked
  ↓
Valid session → allow through
No session  → redirect to /login
  ↓
After login → redirect to /dashboard
```

---

## Proposal Generation Flow (MVP)

```
User fills proposal form
  ↓
POST /api/generate
  ↓
Server validates input
  ↓
Template engine builds proposal text
  ↓
Saved to proposals table
  ↓
Returns proposal ID
  ↓
User redirected to /proposals/[id]
```

> Phase 2 change: Replace template engine with OpenAI call. No other changes needed.

---

## Security

| Layer | Implementation |
|---|---|
| Auth | Supabase Auth (JWT sessions) |
| Route protection | middleware.ts |
| Data isolation | Supabase Row Level Security (RLS) |
| API protection | Server-side session validation on every route handler |
| Type safety | TypeScript strict mode, no `any` |

---

## Future Architecture Expansion

### Phase 2 — AI Generation
- Add `lib/openai/client.ts`
- Add `lib/openai/prompts.ts`
- Swap template logic in `/api/generate/route.ts`
- Add `tokens_used`, `model_used` columns to proposals

### Phase 3 — Billing
- Add `lib/stripe/client.ts`
- Add `app/api/stripe/` route handlers (checkout, portal, webhook)
- Add `app/(dashboard)/billing/page.tsx`
- Add `subscriptions` and `billing_invoices` tables

### Phase 4 — Email
- Add `lib/email/resend.ts`
- Add `lib/email/templates/`
- Trigger emails from webhook handler and auth events

### Phase 5 — Export
- Add `app/api/export-pdf/route.ts`
- Add `app/api/export-docx/route.ts`
- Add `components/proposals/ExportButtons.tsx`

### Phase 6 — Admin
- Add `app/admin/` route group
- Add admin RLS policies
- Add usage_logs table

### Phase 7 — Templates
- Add `app/(dashboard)/templates/`
- Add `templates` table

---

## Naming Conventions

| Item | Convention | Example |
|---|---|---|
| Components | PascalCase | `ProposalCard.tsx` |
| Hooks | camelCase with `use` prefix | `useProposals.ts` |
| Route handlers | `route.ts` | `app/api/generate/route.ts` |
| Lib files | camelCase | `client.ts`, `utils.ts` |
| Types | PascalCase interfaces | `Profile`, `Proposal` |
| DB columns | snake_case | `client_name`, `user_id` |
