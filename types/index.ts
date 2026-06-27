// types/index.ts

// ─────────────────────────────────────────────
// Enums / Union Types
// ─────────────────────────────────────────────

export type Plan = 'free' | 'pro'

export type SubscriptionStatus =
  | 'active'
  | 'canceled'
  | 'past_due'
  | 'trialing'

export type ProposalStatus = 'draft' | 'sent' | 'accepted' | 'rejected'

export type ProposalTone =
  | 'professional'
  | 'casual'
  | 'technical'
  | 'persuasive'

export type Industry =
  | 'technology'
  | 'healthcare'
  | 'finance'
  | 'marketing'
  | 'construction'
  | 'legal'
  | 'education'
  | 'other'

// ─────────────────────────────────────────────
// Database Entities
// ─────────────────────────────────────────────

export interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  company_name: string | null
  website: string | null
  plan: Plan
  // Phase 3 — Stripe (not used in MVP)
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  subscription_status: SubscriptionStatus | null
  // Usage tracking
  proposals_used_this_month: number
  proposals_limit: number
  created_at: string
  updated_at: string
}

export interface Proposal {
  id: string
  user_id: string
  title: string
  client_name: string
  industry: Industry | null
  project_goal: string
  // Phase 2+ fields (present in schema, null in MVP)
  pain_points: string[]
  budget_range: string | null
  timeline: string | null
  tone: ProposalTone
  sections_requested: string[]
  generated_content: string | null
  status: ProposalStatus
  // Phase 5 — Export (not used in MVP)
  pdf_url: string | null
  docx_url: string | null
  // Phase 2 — AI metadata (not used in MVP)
  tokens_used: number | null
  model_used: string | null
  generation_cost_usd: number | null
  created_at: string
  updated_at: string
}

// Phase 5 — Templates (schema ready, not built in MVP)
export interface Template {
  id: string
  user_id: string
  name: string
  description: string | null
  industry: Industry | null
  tone: ProposalTone | null
  sections: string[]
  prompt_additions: string | null
  is_public: boolean
  created_at: string
}

// Phase 3 — Subscriptions (schema ready, not built in MVP)
export interface Subscription {
  id: string
  user_id: string
  stripe_subscription_id: string
  stripe_price_id: string | null
  plan_name: string | null
  status: SubscriptionStatus
  current_period_start: string | null
  current_period_end: string | null
  cancel_at_period_end: boolean
  created_at: string
  updated_at: string
}

// ─────────────────────────────────────────────
// Form Input Types
// ─────────────────────────────────────────────

export interface ProposalInput {
  client_name: string
  industry: Industry
  project_goal: string
  tone: ProposalTone
  // Phase 2+ (optional in MVP form, can be extended)
  pain_points?: string[]
  budget_range?: string
  timeline?: string
  sections?: string[]
  template_id?: string
}

export interface ProfileUpdateInput {
  full_name: string
  company_name: string
  website: string
}

// ─────────────────────────────────────────────
// API Response Types
// ─────────────────────────────────────────────

export interface GenerateProposalResponse {
  proposal_id: string
  content: string
  // Phase 2 — AI metadata (will be populated when OpenAI is added)
  tokens_used: number | null
  cost_usd: number | null
}

export interface ApiError {
  error: string
  code?: string
}

// ─────────────────────────────────────────────
// UI / Component Types
// ─────────────────────────────────────────────

export interface NavItem {
  label: string
  href: string
  icon?: string
}

export interface StatsCardData {
  label: string
  value: string | number
  description?: string
}
