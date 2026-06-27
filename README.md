# ProposalFlow

> AI-Assisted Business Proposal & Document Generator

---

## Overview

ProposalFlow helps freelancers, consultants, agencies, and small businesses create professional business proposals quickly and consistently.

The project follows a **phased build strategy**:

- **MVP (Now):** Validate the core workflow locally with no external paid services
- **Phase 2:** Add AI generation via OpenAI
- **Phase 3:** Add payments via Stripe
- **Phase 4:** Add email automation via Resend
- **Phase 5:** Add PDF / DOCX export, admin panel, team features

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router) |
| Language | TypeScript (strict, no `any`) |
| Styling | Tailwind CSS + Shadcn/UI |
| Backend | Next.js Route Handlers |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Hosting (future) | Vercel |

---

## MVP Features (Current Phase)

### Authentication
- Sign Up
- Login
- Logout
- Protected Routes via Middleware

### Dashboard
- Total proposals count
- Recent proposals list
- Monthly usage indicator
- Quick action buttons

### Proposal Management
- Create proposal
- View proposal
- Edit proposal
- Delete proposal

### Fake Proposal Generator (MVP)
- No OpenAI in MVP
- Proposal content generated from server-side templates
- Inputs: Client Name, Industry, Project Goal, Tone

---

## Project Structure

```
proposalflow/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── signup/
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   ├── dashboard/
│   │   └── proposals/
│   │       ├── page.tsx
│   │       ├── new/
│   │       └── [id]/
│   ├── (marketing)/
│   │   └── page.tsx
│   └── api/
│       └── generate/
├── components/
│   ├── ui/              ← Shadcn components
│   ├── auth/
│   ├── dashboard/
│   └── proposals/
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── middleware.ts
│   └── utils.ts
├── hooks/
│   ├── useUser.ts
│   └── useProposals.ts
├── types/
│   └── index.ts
├── middleware.ts
└── .env.local
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (free tier works)
- Windows 11 with PowerShell

### Install Dependencies

```powershell
npm install
```

### Configure Environment

Copy the env template and fill in your Supabase credentials:

```powershell
Copy-Item .env.example .env.local
```

### Run Locally

```powershell
npm run dev
```

Open: [http://localhost:3000](http://localhost:3000)

---

## Development Workflow

```
Open Claude
↓
Upload project docs folder
↓
Claude reads: CLAUDE_RULES.md → CURRENT_STATE.md → NEXT_STEP.md
↓
Claude performs only the task in NEXT_STEP.md
↓
You test locally
↓
Update CURRENT_STATE.md and NEXT_STEP.md
↓
Repeat
```

---

## Phase Roadmap

| Phase | Scope | Status |
|---|---|---|
| 1 | Project setup, Supabase, Auth | 🔄 In Progress |
| 2 | Dashboard UI | ⏳ Pending |
| 3 | Proposal CRUD | ⏳ Pending |
| 4 | Fake proposal generator | ⏳ Pending |
| 5 | Testing & bug fixes | ⏳ Pending |
| 6 | OpenAI integration | 🔒 Future |
| 7 | Stripe billing | 🔒 Future |
| 8 | PDF / DOCX export | 🔒 Future |
| 9 | Email automation | 🔒 Future |
| 10 | Admin panel | 🔒 Future |

---

## Environment Variables

See `.env.example` for the full list. MVP only requires Supabase keys.

---

## Contributing

This is a solo MVP project. All changes go through the Claude workflow described above.

---

## License

Private. All rights reserved.
