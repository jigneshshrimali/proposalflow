-- ─────────────────────────────────────────────────────────────────────────────
-- ProposalFlow — Supabase Database Schema (MVP)
-- ─────────────────────────────────────────────────────────────────────────────
-- Run this entire script in:
-- Supabase Dashboard → SQL Editor → New Query → Paste → Run
-- ─────────────────────────────────────────────────────────────────────────────


-- ─────────────────────────────────────────────────────────────────────────────
-- TABLE: profiles
-- Extends auth.users. One row per registered user.
-- Auto-created via trigger on signup.
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE public.profiles (
  id                          UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name                   TEXT,
  avatar_url                  TEXT,
  company_name                TEXT,
  website                     TEXT,
  plan                        TEXT NOT NULL DEFAULT 'free',   -- 'free' | 'pro'
  -- Phase 3: Stripe columns (present in schema now, null until billing is added)
  stripe_customer_id          TEXT,
  stripe_subscription_id      TEXT,
  subscription_status         TEXT,                           -- 'active' | 'canceled' | 'past_due' | 'trialing'
  -- Usage tracking
  proposals_used_this_month   INT NOT NULL DEFAULT 0,
  proposals_limit             INT NOT NULL DEFAULT 3,
  created_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ─────────────────────────────────────────────────────────────────────────────
-- TABLE: proposals
-- One row per proposal. All fields for MVP + future phases included.
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE public.proposals (
  id                    UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id               UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title                 TEXT NOT NULL,
  client_name           TEXT NOT NULL,
  industry              TEXT,
  project_goal          TEXT NOT NULL,
  -- Phase 2+ fields (null in MVP)
  pain_points           TEXT[] DEFAULT '{}',
  budget_range          TEXT,
  timeline              TEXT,
  -- Generation settings
  tone                  TEXT NOT NULL DEFAULT 'professional',  -- 'professional' | 'casual' | 'technical' | 'persuasive'
  sections_requested    TEXT[] DEFAULT '{}',
  generated_content     TEXT,
  status                TEXT NOT NULL DEFAULT 'draft',         -- 'draft' | 'sent' | 'accepted' | 'rejected'
  -- Phase 5: Export URLs (null until export is built)
  pdf_url               TEXT,
  docx_url              TEXT,
  -- Phase 2: AI metadata (null in MVP)
  tokens_used           INT,
  model_used            TEXT,
  generation_cost_usd   NUMERIC(10, 6),
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ─────────────────────────────────────────────────────────────────────────────
-- TABLE: templates (Phase 5 — schema created now, feature built later)
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE public.templates (
  id                UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id           UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  name              TEXT NOT NULL,
  description       TEXT,
  industry          TEXT,
  tone              TEXT,
  sections          TEXT[] DEFAULT '{}',
  prompt_additions  TEXT,
  is_public         BOOLEAN NOT NULL DEFAULT FALSE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ─────────────────────────────────────────────────────────────────────────────
-- TABLE: subscriptions (Phase 3 — schema created now, feature built later)
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE public.subscriptions (
  id                        UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id                   UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  stripe_subscription_id    TEXT UNIQUE NOT NULL,
  stripe_price_id           TEXT,
  plan_name                 TEXT,
  status                    TEXT,
  current_period_start      TIMESTAMPTZ,
  current_period_end        TIMESTAMPTZ,
  cancel_at_period_end      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at                TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at                TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ─────────────────────────────────────────────────────────────────────────────
-- TABLE: usage_logs (Phase 6 — schema created now, feature built later)
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE public.usage_logs (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id       UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  action        TEXT NOT NULL,       -- 'generate_proposal' | 'export_pdf' | 'export_docx'
  proposal_id   UUID REFERENCES public.proposals(id) ON DELETE SET NULL,
  tokens_used   INT,
  cost_usd      NUMERIC(10, 6),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ─────────────────────────────────────────────────────────────────────────────
-- TRIGGER: Auto-create profile row when a user signs up
-- ─────────────────────────────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data ->> 'full_name',
    NEW.raw_user_meta_data ->> 'avatar_url'
  );
  RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();


-- ─────────────────────────────────────────────────────────────────────────────
-- TRIGGER: Auto-update updated_at on proposals
-- ─────────────────────────────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER proposals_updated_at
  BEFORE UPDATE ON public.proposals
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();


-- ─────────────────────────────────────────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ─────────────────────────────────────────────────────────────────────────────

ALTER TABLE public.profiles       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.proposals      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.templates      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_logs     ENABLE ROW LEVEL SECURITY;


-- ── profiles policies ─────────────────────────────────────────────────────────

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);


-- ── proposals policies ────────────────────────────────────────────────────────

CREATE POLICY "Users can manage own proposals"
  ON public.proposals FOR ALL
  USING (auth.uid() = user_id);


-- ── templates policies ────────────────────────────────────────────────────────

CREATE POLICY "Users can manage own templates"
  ON public.templates FOR ALL
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view public templates"
  ON public.templates FOR SELECT
  USING (is_public = TRUE OR auth.uid() = user_id);


-- ── subscriptions policies ────────────────────────────────────────────────────

CREATE POLICY "Users can view own subscriptions"
  ON public.subscriptions FOR SELECT
  USING (auth.uid() = user_id);


-- ── usage_logs policies ───────────────────────────────────────────────────────

CREATE POLICY "Users can view own usage logs"
  ON public.usage_logs FOR SELECT
  USING (auth.uid() = user_id);
