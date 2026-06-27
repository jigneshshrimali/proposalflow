// app/api/generate/route.ts
// MVP: Template-based proposal generator. No OpenAI.
// Phase 2: Replace generateFromTemplate() with an OpenAI call. No other changes needed.

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { capitalize } from '@/lib/utils'
import type { ProposalInput, GenerateProposalResponse, ApiError } from '@/types'

// ─── Template Engine ──────────────────────────────────────────────────────────

function generateFromTemplate(input: ProposalInput): string {
  const { client_name, industry, project_goal, tone } = input

  const industryLabel = capitalize(industry)
  const toneIntro: Record<string, string> = {
    professional:
      `We are pleased to present this proposal to ${client_name}. Our team has carefully reviewed your requirements and is confident we can deliver exceptional results.`,
    casual:
      `Thanks for considering us for this project, ${client_name}! We've put together this proposal based on what you shared, and we think it's a great fit.`,
    technical:
      `This proposal outlines a technically precise engagement with ${client_name}, scoped to address the stated requirements with measurable, verifiable outcomes.`,
    persuasive:
      `${client_name}, this is the proposal that will change how you think about this project. We don't just deliver work — we deliver results that matter.`,
  }

  const intro = toneIntro[tone] ?? toneIntro['professional']

  return `# Business Proposal for ${client_name}

---

## Executive Summary

${intro}

This proposal covers the full scope of work required to achieve: **${project_goal}**.

We bring deep expertise in the ${industryLabel} sector, and our approach is tailored specifically to the challenges and opportunities unique to your industry.

---

## Client Challenges

Based on your project goal, we have identified the following core challenges this engagement will address:

- Clearly defining the desired outcome and success criteria
- Aligning stakeholders around a shared vision and execution plan
- Delivering the project on time and within budget without sacrificing quality
- Ensuring the solution is maintainable, scalable, and built to last

---

## Proposed Solution

Our solution is designed specifically to meet the stated goal: *${project_goal}*.

We will take a phased, iterative approach:

**Phase 1 — Discovery & Planning**
We begin with a thorough discovery process to fully understand your requirements, constraints, and definition of success. This phase results in a clear project plan with milestones and deliverables.

**Phase 2 — Execution**
Our team executes the agreed scope using industry best practices. You will receive regular progress updates and have a dedicated point of contact throughout.

**Phase 3 — Review & Delivery**
We review all deliverables with you before final handoff, making any required adjustments. We do not consider the project complete until you are fully satisfied.

---

## Scope of Work

The following is included in this engagement:

- Initial discovery session and requirements gathering
- Detailed project plan with timeline and milestones
- Full execution of the agreed deliverables
- Regular progress check-ins and status updates
- Final review, handoff, and documentation
- 30-day post-delivery support period

The following is explicitly out of scope unless otherwise agreed in writing:

- Work outside the stated project goal
- Ongoing maintenance beyond the support period
- Third-party service costs

---

## Timeline & Milestones

| Milestone | Estimated Completion |
|---|---|
| Discovery & Planning | Week 1–2 |
| Phase 1 Deliverables | Week 3–4 |
| Phase 2 Deliverables | Week 5–7 |
| Review & Revisions | Week 8 |
| Final Delivery | Week 9 |

*Exact dates will be confirmed upon project kickoff.*

---

## Pricing & Investment

Our pricing for this engagement is structured to deliver maximum value at each phase.

| Item | Investment |
|---|---|
| Discovery & Planning | Included |
| Full Project Execution | Upon agreement |
| 30-Day Support Period | Included |

A detailed pricing breakdown will be provided following the initial discovery session, once the full scope is confirmed.

We view this as an investment in a long-term partnership, not a one-time transaction.

---

## Why Us

- Proven experience in the ${industryLabel} sector
- Clear, transparent communication throughout every project
- We only take on work we are confident we can deliver
- References available upon request

---

## Next Steps

To move forward:

1. Review this proposal and raise any questions or adjustments
2. Confirm your acceptance in writing or via email
3. We schedule a kickoff call to align on timeline and first steps
4. Work begins

We look forward to partnering with ${client_name} on this project.

---

*This proposal is valid for 30 days from the date of issue. All work is subject to our standard terms and conditions.*
`
}

// ─── Route Handler ─────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // 1. Authenticate
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json<ApiError>(
        { error: 'Unauthorized', code: 'NOT_AUTHENTICATED' },
        { status: 401 }
      )
    }

    // 2. Parse and validate body
    const body = (await request.json()) as Partial<ProposalInput>

    const { client_name, industry, project_goal, tone } = body

    if (!client_name || !industry || !project_goal || !tone) {
      return NextResponse.json<ApiError>(
        {
          error: 'Missing required fields: client_name, industry, project_goal, tone',
          code: 'VALIDATION_ERROR',
        },
        { status: 400 }
      )
    }

    // 3. Check usage limit
    const { data: profile } = await supabase
      .from('profiles')
      .select('proposals_used_this_month, proposals_limit, plan')
      .eq('id', user.id)
      .single()

    const used = profile?.proposals_used_this_month ?? 0
    const limit = profile?.proposals_limit ?? 3
    const plan = profile?.plan ?? 'free'

    if (plan === 'free' && used >= limit) {
      return NextResponse.json<ApiError>(
        {
          error: `Monthly limit reached (${used}/${limit}). Upgrade to Pro for unlimited proposals.`,
          code: 'LIMIT_REACHED',
        },
        { status: 403 }
      )
    }

    // 4. Generate proposal content from template
    const input: ProposalInput = {
      client_name: client_name.trim(),
      industry,
      project_goal: project_goal.trim(),
      tone,
    }

    const content = generateFromTemplate(input)

    const title = `Proposal for ${client_name.trim()}`

    // 5. Save to database
    const { data: proposal, error: insertError } = await supabase
      .from('proposals')
      .insert({
        user_id: user.id,
        title,
        client_name: input.client_name,
        industry: input.industry,
        project_goal: input.project_goal,
        tone: input.tone,
        generated_content: content,
        status: 'draft',
        // Phase 2: tokens_used and model_used will be populated here
        tokens_used: null,
        model_used: null,
        generation_cost_usd: null,
      })
      .select('id')
      .single()

    if (insertError || !proposal) {
      console.error('Failed to save proposal:', insertError?.message)
      return NextResponse.json<ApiError>(
        { error: 'Failed to save proposal. Please try again.', code: 'DB_ERROR' },
        { status: 500 }
      )
    }

    // 6. Increment usage counter
    await supabase
      .from('profiles')
      .update({ proposals_used_this_month: used + 1 })
      .eq('id', user.id)

    // 7. Return response
    const response: GenerateProposalResponse = {
      proposal_id: proposal.id,
      content,
      tokens_used: null,
      cost_usd: null,
    }

    return NextResponse.json(response, { status: 201 })
  } catch (err) {
    console.error('Unexpected error in /api/generate:', err)
    return NextResponse.json<ApiError>(
      { error: 'An unexpected error occurred.', code: 'INTERNAL_ERROR' },
      { status: 500 }
    )
  }
}
