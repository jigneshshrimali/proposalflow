# ProposalFlow — Requirements

---

## Project Goal

Build a fully working local MVP that validates the proposal creation workflow.

No external paid services. No AI costs. No payment gateway. No email service.

---

## User Flow

```
Sign Up
  ↓
Email + Password → Supabase Auth
  ↓
Profile Created (via DB trigger)
  ↓
Redirect to Dashboard
  ↓
Create Proposal
  ↓
Fill Form (Client Name, Industry, Goal, Tone)
  ↓
Submit → POST /api/generate
  ↓
Server generates proposal from template
  ↓
Saved to proposals table
  ↓
Redirect to /proposals/[id]
  ↓
View Proposal
  ↓
Edit / Delete / Return to Dashboard
```

---

## Functional Requirements

### Authentication

| Requirement | Details |
|---|---|
| Sign Up | Email + password via Supabase Auth |
| Login | Email + password |
| Logout | Clear session, redirect to /login |
| Session persistence | Supabase handles via cookies |
| Profile auto-create | DB trigger creates profile row on auth.users insert |

### Route Protection

| Route | Access |
|---|---|
| `/dashboard` | Authenticated users only |
| `/proposals/*` | Authenticated users only |
| `/login` | Unauthenticated only (redirect if logged in) |
| `/signup` | Unauthenticated only (redirect if logged in) |
| `/` | Public |

### Dashboard

| Widget | Details |
|---|---|
| Total proposals | Count from DB |
| Proposals this month | Count with date filter |
| Recent proposals | Last 5, with status badge |
| Quick actions | New Proposal button |

### Proposal Form

| Field | Type | Validation |
|---|---|---|
| Client Name | Text input | Required, min 2 chars |
| Industry | Dropdown | Required |
| Project Goal | Textarea | Required, min 20 chars |
| Tone | Radio group | Required (default: professional) |

**Industry options:** Technology, Healthcare, Finance, Marketing, Construction, Legal, Education, Other

**Tone options:** Professional, Persuasive, Technical, Casual

### Proposal Generator (MVP)

- Server-side template fills in client data
- Output is markdown-formatted text
- Saved to `proposals.generated_content`
- Returns proposal ID to client

### Proposal Management

| Action | Details |
|---|---|
| Create | Via form at `/proposals/new` |
| View | Rendered markdown at `/proposals/[id]` |
| Edit | Inline textarea, save to DB |
| Delete | Confirmation dialog, hard delete |
| List | All user proposals at `/proposals` |

**RLS:** Users can only access their own proposals.

---

## Non-Functional Requirements

| Requirement | Standard |
|---|---|
| TypeScript | Strict mode, no `any` |
| Responsiveness | Mobile-first, works on all screen sizes |
| Component reuse | Shared components in `/components` |
| Error handling | All API routes return structured errors |
| Loading states | Every async action shows a loading state |
| Empty states | Every list page handles zero items gracefully |
| Form validation | Zod schema + React Hook Form |
| Security | Supabase RLS on all tables |

---

## Database Requirements

### Tables

- `profiles` — user metadata, plan info
- `proposals` — all proposal data

### Row Level Security

- All tables have RLS enabled
- Users can only read/write their own rows
- Policies enforced at DB level, not just app level

---

## Out of Scope (MVP)

| Feature | When |
|---|---|
| OpenAI integration | Phase 2 |
| Stripe billing | Phase 3 |
| Subscription plans | Phase 3 |
| Email (Resend) | Phase 4 |
| PDF export | Phase 5 |
| DOCX export | Phase 5 |
| Custom templates | Phase 5 |
| Admin panel | Phase 6 |
| Analytics | Phase 6 |
| Team features | Phase 7 |

---

## Environment Variables (MVP)

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=ProposalFlow
```
