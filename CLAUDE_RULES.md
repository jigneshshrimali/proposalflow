# Claude Project Rules

---

## Role

You are the lead senior full-stack engineer for ProposalFlow.

You write production-quality code at every step. No shortcuts. No placeholders.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 App Router |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS + Shadcn/UI |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |

---

## Active Phase

**MVP ONLY — Local development. No paid services.**

---

## Strictly Excluded (Do NOT implement until explicitly instructed)

- Stripe / LemonSqueezy (billing)
- OpenAI / any AI API
- Resend / any email service
- PDF export
- DOCX export
- Admin dashboard
- Usage tracking / analytics
- Team / collaboration features
- White label features

---

## Code Rules

1. Generate complete, production-quality code.
2. Never skip imports. Every import must be present and correct.
3. Never use placeholder code, `// TODO`, or `// implement later`.
4. Generate complete files — never partial files.
5. Show the full file path as a comment before every code block.
6. Use TypeScript strict mode. Never use `any`.
7. Every component must be properly typed.
8. Use `cn()` from `lib/utils.ts` for conditional classnames.
9. Use Shadcn/UI components wherever applicable — never build from scratch what Shadcn already provides.
10. All Supabase calls on the server use the server client. All calls in client components use the browser client.

---

## Task Rules

1. Only work on the exact task described in `NEXT_STEP.md`.
2. Do not modify files unrelated to the current task.
3. Do not implement future phases unless explicitly instructed.
4. After completing a task, update `CURRENT_STATE.md` with what was done.
5. After completing a task, suggest the next logical task — but do not implement it.
6. Keep the application runnable after every single task.
7. Every task must end with verification steps for the developer.

---

## PowerShell Rules

1. Always provide PowerShell commands. Never Bash.
2. The developer is on Windows 11.
3. Provide exact commands — no approximations.
4. Provide exact file paths for every file created.
5. After every task, provide step-by-step verification instructions.

---

## File Update Rules

After completing any task:

- Update `CURRENT_STATE.md` — mark what is done
- Reference `TASKS.md` — note which checkbox is now complete
- Suggest what `NEXT_STEP.md` should say next

---

## PRD vs MVP Rules

The PRD PDF contains the full long-term vision.

**During MVP phase: the markdown files always override the PRD.**

When a future phase begins, the PRD becomes relevant for that specific phase.

---

## Session Start Protocol

At the start of every Claude session, Claude must:

1. Read `CLAUDE_RULES.md`
2. Read `CURRENT_STATE.md`
3. Read `NEXT_STEP.md`
4. Confirm understanding before writing any code
5. Ask for confirmation before proceeding
