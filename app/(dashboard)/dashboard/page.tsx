// app/(dashboard)/dashboard/page.tsx

import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import {
  FileText,
  Plus,
  Clock,
  CheckCircle2,
  Send,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import type { Proposal, ProposalStatus } from '@/types'

export const metadata: Metadata = { title: 'Dashboard' }

const STATUS_CONFIG: Record<
  ProposalStatus,
  { label: string; className: string }
> = {
  draft:    { label: 'Draft',    className: 'bg-slate-100 text-slate-600' },
  sent:     { label: 'Sent',     className: 'bg-blue-50 text-blue-700'   },
  accepted: { label: 'Accepted', className: 'bg-green-50 text-green-700' },
  rejected: { label: 'Rejected', className: 'bg-red-50 text-red-600'    },
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, proposals_used_this_month, proposals_limit, plan')
    .eq('id', user.id)
    .single()

  const { data: allProposals } = await supabase
    .from('proposals')
    .select('id, status, created_at')
    .eq('user_id', user.id)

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

  const stats = [
    {
      label: 'Total Proposals',
      value: totalProposals,
      sub: 'All time',
      icon: FileText,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: 'Sent',
      value: sentCount,
      sub: 'Awaiting response',
      icon: Send,
      color: 'text-violet-600',
      bg: 'bg-violet-50',
    },
    {
      label: 'Accepted',
      value: acceptedCount,
      sub: 'Closed deals',
      icon: CheckCircle2,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      label: 'This Month',
      value: `${usedThisMonth}/${limit}`,
      sub: 'Proposals used',
      icon: Clock,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
      progress: usagePercent,
    },
  ]

  return (
    <div className="space-y-8 max-w-6xl">

      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Good to see you, {firstName} 👋
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here&apos;s an overview of your proposals.
          </p>
        </div>
        <Button asChild className="bg-blue-600 hover:bg-blue-700 shadow-sm shadow-blue-600/25">
          <Link href="/proposals/new">
            <Sparkles className="mr-2 h-4 w-4" />
            New Proposal
          </Link>
        </Button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-slate-500">{stat.label}</span>
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${stat.bg}`}>
                  <Icon className={`h-4.5 w-4.5 ${stat.color}`} />
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
              <p className="text-xs text-slate-400 mt-1">{stat.sub}</p>
              {stat.progress !== undefined && (
                <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100">
                  <div
                    className="h-1.5 rounded-full bg-orange-400 transition-all"
                    style={{ width: `${stat.progress}%` }}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Recent proposals */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Recent Proposals</h2>
            <p className="text-xs text-slate-400 mt-0.5">Your last {Math.min(5, totalProposals)} proposals</p>
          </div>
          <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50" asChild>
            <Link href="/proposals">
              View all
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        {!recentProposals || recentProposals.length === 0 ? (
          // Empty state
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
              <FileText className="h-7 w-7 text-blue-500" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900">No proposals yet</h3>
            <p className="mt-1.5 text-sm text-slate-400 max-w-xs mx-auto">
              Create your first proposal and start winning more clients.
            </p>
            <Button className="mt-5 bg-blue-600 hover:bg-blue-700" asChild>
              <Link href="/proposals/new">
                <Sparkles className="mr-2 h-4 w-4" />
                Create your first proposal
              </Link>
            </Button>
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-50">
              {(recentProposals as Pick<Proposal, 'id' | 'title' | 'client_name' | 'status' | 'created_at'>[]).map(
                (proposal) => {
                  const statusCfg = STATUS_CONFIG[proposal.status]
                  return (
                    <Link
                      key={proposal.id}
                      href={`/proposals/${proposal.id}`}
                      className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/80 transition-colors group"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 group-hover:bg-blue-100 transition-colors">
                        <FileText className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                          {proposal.title}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {proposal.client_name} · {formatDate(proposal.created_at)}
                        </p>
                      </div>
                      <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${statusCfg.className}`}>
                        {statusCfg.label}
                      </span>
                    </Link>
                  )
                }
              )}
            </div>
          </div>
        )}
      </div>

      {/* Quick tip */}
      {totalProposals === 0 && (
        <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-white">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold">Ready to win your first client?</h3>
              <p className="mt-1 text-sm text-blue-100">
                ProposalFlow generates a complete, professional proposal in seconds.
                Fill in a short form and you&apos;re done.
              </p>
              <Button
                className="mt-4 bg-white text-blue-700 hover:bg-blue-50 font-semibold h-9 px-4 text-sm shadow-none"
                asChild
              >
                <Link href="/proposals/new">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate your first proposal
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
