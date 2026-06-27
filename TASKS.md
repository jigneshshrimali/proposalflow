# Project Tasks

---

## How to Use This File

- Check off tasks as they are completed
- Only work on one task at a time
- Update CURRENT_STATE.md and NEXT_STEP.md after each task
- Do not skip ahead

---

## PHASE 1 — Foundation

- [ ] 1.1 Scaffold Next.js 14 project (App Router + TypeScript + Tailwind)
- [ ] 1.2 Initialize Shadcn/UI + install MVP component set
- [ ] 1.3 Create folder structure per ARCHITECTURE.md
- [ ] 1.4 Create `.env.example`
- [ ] 1.5 Create `types/index.ts` (all TypeScript types)
- [ ] 1.6 Create `lib/utils.ts` (`cn()` helper)
- [ ] 1.7 Create `lib/supabase/client.ts` (browser client)
- [ ] 1.8 Create `lib/supabase/server.ts` (server client)
- [ ] 1.9 Create `lib/supabase/middleware.ts` (session refresh)
- [ ] 1.10 Create Supabase project + run DB schema + RLS policies
- [ ] 1.11 Create `middleware.ts` (route protection)

---

## PHASE 2 — Authentication

- [ ] 2.1 Create `app/(auth)/signup/page.tsx`
- [ ] 2.2 Create `app/(auth)/login/page.tsx`
- [ ] 2.3 Create `components/auth/SignupForm.tsx`
- [ ] 2.4 Create `components/auth/LoginForm.tsx`
- [ ] 2.5 Test: Sign up → auto-profile created → redirect to dashboard
- [ ] 2.6 Test: Login → session persists → protected routes work
- [ ] 2.7 Test: Logout → session cleared → redirect to login

---

## PHASE 3 — Dashboard

- [ ] 3.1 Create `app/(dashboard)/layout.tsx` (Sidebar + Header shell)
- [ ] 3.2 Create `components/dashboard/Sidebar.tsx`
- [ ] 3.3 Create `components/dashboard/Header.tsx`
- [ ] 3.4 Create `components/dashboard/StatsCard.tsx`
- [ ] 3.5 Create `app/(dashboard)/dashboard/page.tsx`
- [ ] 3.6 Test: Dashboard loads with correct proposal counts

---

## PHASE 4 — Proposal CRUD

- [ ] 4.1 Create `app/(dashboard)/proposals/page.tsx` (list)
- [ ] 4.2 Create `components/proposals/ProposalCard.tsx`
- [ ] 4.3 Create `components/proposals/ProposalForm.tsx`
- [ ] 4.4 Create `app/(dashboard)/proposals/new/page.tsx`
- [ ] 4.5 Create `app/(dashboard)/proposals/[id]/page.tsx`
- [ ] 4.6 Create `components/proposals/ProposalViewer.tsx`
- [ ] 4.7 Implement edit proposal
- [ ] 4.8 Implement delete proposal (with confirmation)
- [ ] 4.9 Test: Full CRUD flow works end to end

---

## PHASE 5 — Fake Proposal Generator

- [ ] 5.1 Create `app/api/generate/route.ts`
- [ ] 5.2 Build template engine (server-side, no OpenAI)
- [ ] 5.3 Wire form submission to API route
- [ ] 5.4 Test: Form submit → proposal generated → saved → viewed

---

## PHASE 6 — Hooks

- [ ] 6.1 Create `hooks/useUser.ts`
- [ ] 6.2 Create `hooks/useProposals.ts`

---

## PHASE 7 — Polish & Testing

- [ ] 7.1 Empty states on all list pages
- [ ] 7.2 Loading states on all async actions
- [ ] 7.3 Error states on all forms
- [ ] 7.4 Mobile responsiveness check
- [ ] 7.5 End-to-end walkthrough: signup → create → view → edit → delete

---

## FUTURE PHASES (Do Not Start)

- [ ] Phase 8: OpenAI integration
- [ ] Phase 9: Stripe billing
- [ ] Phase 10: Email (Resend)
- [ ] Phase 11: PDF / DOCX export
- [ ] Phase 12: Admin panel
- [ ] Phase 13: Custom templates
- [ ] Phase 14: Team features
