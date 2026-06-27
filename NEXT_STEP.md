# Next Step

---

## Current Task

**Phase 1 — Step 1: Scaffold the Next.js Project**

---

## Task Description

Create the complete Next.js 14 project from scratch using PowerShell on Windows 11.

---

## Requirements

- Next.js 14 with App Router
- TypeScript (strict mode)
- Tailwind CSS
- Shadcn/UI initialized
- Only MVP-required packages installed
- Folder structure matches ARCHITECTURE.md
- `.env.example` file created with required variable names (no values)
- Project must run with `npm run dev` after setup

---

## Deliverables

1. PowerShell command to scaffold the project
2. PowerShell commands to install MVP packages only
3. Shadcn/UI init command
4. Shadcn component install commands (MVP set only)
5. Commands to create all required folders
6. `.env.example` file contents
7. Verification steps to confirm everything works

---

## Packages for MVP Only

**Required:**
- `@supabase/supabase-js`
- `@supabase/ssr`
- `react-hook-form`
- `zod`
- `@hookform/resolvers`
- `date-fns`
- `lucide-react`
- `clsx`
- `tailwind-merge`
- `class-variance-authority`

**Shadcn components (MVP set):**
- button
- input
- label
- card
- form
- dropdown-menu
- toast
- badge
- separator
- avatar
- textarea
- dialog

**Do NOT install:**
- stripe
- openai
- resend
- @react-pdf/renderer
- docx
- @uiw/react-md-editor

---

## Stop Condition

Stop after the project scaffolds and runs on `http://localhost:3000`.

Do not begin auth pages or Supabase setup — that is the next task.

---

## After Completion

Update `CURRENT_STATE.md` and suggest the next task:
> Phase 1 — Step 2: Supabase project setup + database schema + RLS policies
