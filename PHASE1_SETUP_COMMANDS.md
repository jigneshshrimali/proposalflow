# Phase 1 — Setup Commands (PowerShell)

Run every command in order. Do not skip steps.
Open PowerShell as normal user (not admin) inside VS Code terminal.

---

## STEP 1 — Navigate to your projects folder

```powershell
cd C:\Users\$env:USERNAME\Documents
```

> Or replace with wherever you keep projects. Example: `cd C:\Projects`

---

## STEP 2 — Scaffold the Next.js project

```powershell
npx create-next-app@14 proposalflow --typescript --tailwind --app --eslint --src-dir=false --import-alias="@/*"
```

When prompted, answer:
- Would you like to use `src/` directory? → **No** (already passed flag)
- Would you like to customize the import alias? → **No**

---

## STEP 3 — Enter the project folder

```powershell
cd proposalflow
```

---

## STEP 4 — Install MVP packages

```powershell
npm install @supabase/supabase-js @supabase/ssr
```

```powershell
npm install react-hook-form zod @hookform/resolvers
```

```powershell
npm install date-fns lucide-react clsx tailwind-merge class-variance-authority
```

---

## STEP 5 — Initialize Shadcn/UI

```powershell
npx shadcn@latest init
```

When prompted, answer:
- Which style would you like to use? → **Default**
- Which color would you like to use as base color? → **Slate**
- Would you like to use CSS variables for colors? → **Yes**

---

## STEP 6 — Install Shadcn MVP component set

Run each line separately:

```powershell
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add label
npx shadcn@latest add card
npx shadcn@latest add form
npx shadcn@latest add dropdown-menu
npx shadcn@latest add toast
npx shadcn@latest add badge
npx shadcn@latest add separator
npx shadcn@latest add avatar
npx shadcn@latest add textarea
npx shadcn@latest add dialog
npx shadcn@latest add select
npx shadcn@latest add radio-group
npx shadcn@latest add alert
```

---

## STEP 7 — Create folder structure

```powershell
New-Item -ItemType Directory -Force -Path "app\(auth)\login"
New-Item -ItemType Directory -Force -Path "app\(auth)\signup"
New-Item -ItemType Directory -Force -Path "app\(dashboard)\dashboard"
New-Item -ItemType Directory -Force -Path "app\(dashboard)\proposals\new"
New-Item -ItemType Directory -Force -Path "app\(dashboard)\proposals\[id]"
New-Item -ItemType Directory -Force -Path "app\(marketing)"
New-Item -ItemType Directory -Force -Path "app\api\generate"
New-Item -ItemType Directory -Force -Path "components\auth"
New-Item -ItemType Directory -Force -Path "components\dashboard"
New-Item -ItemType Directory -Force -Path "components\proposals"
New-Item -ItemType Directory -Force -Path "lib\supabase"
New-Item -ItemType Directory -Force -Path "hooks"
New-Item -ItemType Directory -Force -Path "types"
```

---

## STEP 8 — Create all project files

Copy each file listed in the PHASE1_FILES folder into your project exactly as shown.

Files to create manually (copy content from provided files):

| File | Location |
|---|---|
| `types/index.ts` | types/ |
| `lib/utils.ts` | lib/ |
| `lib/supabase/client.ts` | lib/supabase/ |
| `lib/supabase/server.ts` | lib/supabase/ |
| `lib/supabase/middleware.ts` | lib/supabase/ |
| `middleware.ts` | root |
| `app/layout.tsx` | app/ |
| `app/globals.css` | app/ |
| `app/(marketing)/page.tsx` | app/(marketing)/ |
| `app/(auth)/login/page.tsx` | app/(auth)/login/ |
| `app/(auth)/signup/page.tsx` | app/(auth)/signup/ |
| `.env.example` | root |

---

## STEP 9 — Create .env.local

```powershell
Copy-Item .env.example .env.local
```

Then open `.env.local` and fill in your Supabase credentials.

---

## STEP 10 — Run the dev server

```powershell
npm run dev
```

---

## ✅ Verification Steps

1. Run `npm run dev`
2. Open `http://localhost:3000`
3. Expected: ProposalFlow landing page loads with no errors
4. Open `http://localhost:3000/login`
5. Expected: Login page loads (auth not wired yet — page just renders)
6. Open browser console — Expected: no red errors
7. Run `npx tsc --noEmit` — Expected: no TypeScript errors

---

## ❌ Common Issues

| Problem | Fix |
|---|---|
| `npx: command not found` | Install Node 18+ from nodejs.org |
| Shadcn prompts differ | Accept defaults, component names matter most |
| Port 3000 in use | Run `npm run dev -- --port 3001` |
| TypeScript errors after scaffold | Run `npm install` again then `npm run dev` |

---

## Next Task (Do Not Start Yet)

> Phase 1 — Step 2: Supabase project setup + database schema + RLS policies
