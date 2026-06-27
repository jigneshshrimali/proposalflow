# MVP Scope

---

## Goal

Validate the ProposalFlow core workflow locally, with zero external paid services and zero AI API costs.

Ship fast. Test the idea. Then layer in paid features only after the workflow is proven.

---

## Success Criteria

The MVP is complete when a user can:

1. Sign up for an account
2. Log in
3. Access their dashboard
4. Create a new proposal (fill form → generate → save)
5. View a generated proposal
6. Edit a proposal
7. Delete a proposal
8. Log out

---

## Proposal Generation (MVP Approach)

**No OpenAI.** Proposal content is generated server-side from structured templates.

### Input Fields

| Field | Type | Required |
|---|---|---|
| Client Name | Text | Yes |
| Industry | Dropdown | Yes |
| Project Goal | Textarea | Yes |
| Tone | Radio (Professional / Casual / Technical / Persuasive) | Yes |

### Output

- A full proposal as markdown text
- Saved to the database
- Displayed in the proposal viewer

---

## What Is Included in MVP

| Feature | Included |
|---|---|
| Sign Up | ✅ |
| Login | ✅ |
| Logout | ✅ |
| Protected Routes | ✅ |
| Dashboard | ✅ |
| Create Proposal | ✅ |
| View Proposal | ✅ |
| Edit Proposal | ✅ |
| Delete Proposal | ✅ |
| Fake Generator | ✅ |
| Responsive UI | ✅ |
| Supabase Auth | ✅ |
| Row Level Security | ✅ |

---

## What Is Excluded from MVP

| Feature | Phase |
|---|---|
| OpenAI / AI generation | Phase 2 |
| Stripe payments | Phase 3 |
| Subscription plans | Phase 3 |
| Email automation (Resend) | Phase 4 |
| PDF export | Phase 5 |
| DOCX export | Phase 5 |
| Custom templates | Phase 5 |
| Admin dashboard | Phase 6 |
| Usage tracking / analytics | Phase 6 |
| Team / collaboration | Phase 7 |
| White label | Phase 7 |

---

## Tech Constraints for MVP

- TypeScript strict mode everywhere
- No `any` types
- Mobile responsive
- Supabase Row Level Security on all tables
- Clean, reusable component architecture
- All pages must be functional and not throw errors
