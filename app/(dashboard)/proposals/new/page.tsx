// app/(dashboard)/proposals/new/page.tsx

import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { ProposalForm } from '@/components/proposals/ProposalForm'
import { ArrowLeft, Sparkles, Zap } from 'lucide-react'

export const metadata: Metadata = { title: 'New Proposal' }

export default async function NewProposalPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('proposals_used_this_month, proposals_limit, plan')
    .eq('id', user.id)
    .single()

  const used = profile?.proposals_used_this_month ?? 0
  const limit = profile?.proposals_limit ?? 3
  const atLimit = profile?.plan === 'free' && used >= limit
  const usagePercent = Math.min(Math.round((used / limit) * 100), 100)

  return (
    <div className="max-w-2xl mx-auto space-y-6">

      {/* Back */}
      <Button variant="ghost" size="sm" className="-ml-2 text-slate-500 hover:text-slate-900" asChild>
        <Link href="/proposals">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to proposals
        </Link>
      </Button>

      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-600/25">
          <Sparkles className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">New Proposal</h1>
          <p className="mt-1 text-sm text-slate-500">
            Fill in the details and we&apos;ll generate a professional proposal instantly.
          </p>
        </div>
      </div>

      {/* Usage indicator */}
      {!atLimit && (
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-sm">
          <div className="flex items-center gap-2.5">
            <Zap className="h-4 w-4 text-orange-500" />
            <span className="text-sm text-slate-600 font-medium">
              Proposals this month
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-1.5 w-28 rounded-full bg-slate-100">
              <div
                className="h-1.5 rounded-full bg-orange-400 transition-all"
                style={{ width: `${usagePercent}%` }}
              />
            </div>
            <span className="text-sm font-semibold text-slate-700">
              {used}<span className="font-normal text-slate-400">/{limit}</span>
            </span>
          </div>
        </div>
      )}

      {/* Limit warning */}
      {atLimit && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm font-semibold text-amber-800">
            Monthly limit reached ({used}/{limit} proposals used)
          </p>
          <p className="mt-1 text-sm text-amber-700">
            Your limit resets at the start of next month.
          </p>
        </div>
      )}

      {/* Form card */}
      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-50 px-6 py-5">
          <h2 className="text-base font-semibold text-slate-900">Proposal Details</h2>
          <p className="mt-0.5 text-sm text-slate-400">
            Tell us about your client and the project scope.
          </p>
        </div>
        <div className="px-6 py-6">
          {atLimit ? (
            <div className="py-8 text-center">
              <p className="text-sm text-slate-500">
                Come back next month when your limit resets.
              </p>
            </div>
          ) : (
            <ProposalForm />
          )}
        </div>
      </div>
    </div>
  )
}
