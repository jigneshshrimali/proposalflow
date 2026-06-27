// app/(dashboard)/proposals/new/page.tsx

import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'New Proposal',
}

export default async function NewProposalPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  // Check usage limit
  const { data: profile } = await supabase
    .from('profiles')
    .select('proposals_used_this_month, proposals_limit, plan')
    .eq('id', user.id)
    .single()

  const used = profile?.proposals_used_this_month ?? 0
  const limit = profile?.proposals_limit ?? 3
  const atLimit = used >= limit && profile?.plan === 'free'

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Back link */}
        <Link href="/proposals">
      <Button variant="ghost" size="sm" className="-ml-2" >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to proposals
      </Button>
  </Link>
      
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">New Proposal</h1>
        <p className="mt-1 text-sm text-slate-500">
          Fill in the details below and we&apos;ll generate a professional proposal for you.
        </p>
      </div>

      {/* Usage limit warning */}
      {atLimit && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm font-medium text-amber-800">
            You&apos;ve used all {limit} proposals for this month.
          </p>
          <p className="mt-1 text-sm text-amber-700">
            Your limit resets at the start of next month.
          </p>
        </div>
      )}

      {/* Proposal form placeholder — ProposalForm component inserted in Phase 4 */}
      <Card>
        <CardHeader>
          <CardTitle>Proposal Details</CardTitle>
          <CardDescription>
            Tell us about your client and the project.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {atLimit ? (
            <div className="py-8 text-center">
              <p className="text-sm text-slate-500">
                You&apos;ve reached your monthly limit. Come back next month.
              </p>
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
              <p className="text-sm text-slate-400">
                Proposal form — coming in Phase 4
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Fields: Client Name, Industry, Project Goal, Tone
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
