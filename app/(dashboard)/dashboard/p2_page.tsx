// app/(dashboard)/dashboard/page.tsx

import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import { FileText, Plus, Clock, CheckCircle, Send } from 'lucide-react'
import type { Proposal, ProposalStatus } from '@/types'

export const metadata: Metadata = {
  title: 'Dashboard',
}

const STATUS_CONFIG: Record<
  ProposalStatus,
  { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }
> = {
  draft:    { label: 'Draft',    variant: 'secondary' },
  sent:     { label: 'Sent',     variant: 'default'   },
  accepted: { label: 'Accepted', variant: 'default'   },
  rejected: { label: 'Rejected', variant: 'destructive' },
}

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  // Fetch profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, proposals_used_this_month, proposals_limit, plan')
    .eq('id', user.id)
    .single()

  // Fetch all proposals for stats
  const { data: allProposals } = await supabase
    .from('proposals')
    .select('id, status, created_at')
    .eq('user_id', user.id)

  // Fetch 5 most recent proposals for the list
  const { data: recentProposals } = await supabase
    .from('proposals')
    .select('id, title, client_name, status, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(5)

  const totalProposals = allProposals?.length ?? 0
  const acceptedCount = allProposals?.filter((p) => p.status === 'accepted').length ?? 0
  const sentCount = allProposals?.filter((p) => p.status === 'sent').length ?? 0
  const usedThisMonth = profile?.proposals_used_this_month ?? 0
  const limit = profile?.proposals_limit ?? 3
  const usagePercent = Math.min(Math.round((usedThisMonth / limit) * 100), 100)
  const firstName = profile?.full_name?.split(' ')[0] ?? 'there'

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Good to see you, {firstName}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here&apos;s an overview of your proposals.
          </p>
        </div>
        <Link href="/proposals/new">
      <Button>
        <Plus className="mr-2 h-4 w-4" />
        New Proposal
      </Button>
    </Link>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">
              Total Proposals
            </CardTitle>
            <FileText className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-slate-900">{totalProposals}</p>
            <p className="text-xs text-slate-500 mt-1">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">
              Sent
            </CardTitle>
            <Send className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-slate-900">{sentCount}</p>
            <p className="text-xs text-slate-500 mt-1">Awaiting response</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">
              Accepted
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-slate-900">{acceptedCount}</p>
            <p className="text-xs text-slate-500 mt-1">Closed deals</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">
              This Month
            </CardTitle>
            <Clock className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-slate-900">
              {usedThisMonth}
              <span className="text-sm font-normal text-slate-400">
                /{limit}
              </span>
            </p>
            {/* Usage bar */}
            <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100">
              <div
                className="h-1.5 rounded-full bg-blue-600 transition-all"
                style={{ width: `${usagePercent}%` }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent proposals */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-slate-900">
            Recent Proposals
          </h2>
       <Link href="/proposals">
  <Button variant="ghost" size="sm">
    View all
  </Button>
</Link>
        </div>

        {!recentProposals || recentProposals.length === 0 ? (
          // Empty state
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-14 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                <FileText className="h-6 w-6 text-slate-400" />
              </div>
              <h3 className="text-sm font-medium text-slate-900">
                No proposals yet
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Create your first proposal to get started.
              </p>
                <Link href="/proposals/new">
              
              <Button className="mt-4" size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  New Proposal
              </Button>
                </Link>
              
            </CardContent>
          </Card>
        ) : (
          <Card>
            <div className="divide-y divide-slate-100">
              {(recentProposals as Pick<Proposal, 'id' | 'title' | 'client_name' | 'status' | 'created_at'>[]).map(
                (proposal) => {
                  const status = STATUS_CONFIG[proposal.status]
                  return (
                    <Link
                      key={proposal.id}
                      href={`/proposals/${proposal.id}`}
                      className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {proposal.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {proposal.client_name} · {formatDate(proposal.created_at)}
                        </p>
                      </div>
                      <Badge variant={status.variant} className="ml-4 shrink-0">
                        {status.label}
                      </Badge>
                    </Link>
                  )
                }
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
