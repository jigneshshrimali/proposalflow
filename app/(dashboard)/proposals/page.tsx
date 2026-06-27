// app/(dashboard)/proposals/page.tsx

import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'
import { FileText, Plus, Sparkles, ArrowRight } from 'lucide-react'
import type { Proposal, ProposalStatus } from '@/types'

export const metadata: Metadata = { title: 'Proposals' }

const STATUS_CONFIG: Record<ProposalStatus, { label: string; className: string }> = {
  draft:    { label: 'Draft',    className: 'bg-slate-100 text-slate-600'  },
  sent:     { label: 'Sent',     className: 'bg-blue-50 text-blue-700'     },
  accepted: { label: 'Accepted', className: 'bg-green-50 text-green-700'   },
  rejected: { label: 'Rejected', className: 'bg-red-50 text-red-600'       },
}

export default async function ProposalsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: proposals } = await supabase
    .from('proposals')
    .select('id, title, client_name, industry, status, created_at, updated_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const list = (proposals ?? []) as Pick<
    Proposal,
    'id' | 'title' | 'client_name' | 'industry' | 'status' | 'created_at' | 'updated_at'
  >[]

  return (
    <div className="max-w-4xl space-y-6">

      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Proposals</h1>
          <p className="mt-1 text-sm text-slate-500">
            {list.length === 0
              ? 'No proposals yet — create your first one.'
              : `${list.length} proposal${list.length === 1 ? '' : 's'} total`}
          </p>
        </div>
        <Button asChild className="bg-blue-600 hover:bg-blue-700 shadow-sm shadow-blue-600/25">
          <Link href="/proposals/new">
            <Sparkles className="mr-2 h-4 w-4" />
            New Proposal
          </Link>
        </Button>
      </div>

      {/* Empty state */}
      {list.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-16 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
            <FileText className="h-8 w-8 text-blue-500" />
          </div>
          <h3 className="text-base font-semibold text-slate-900">No proposals yet</h3>
          <p className="mt-2 text-sm text-slate-400 max-w-sm mx-auto">
            Create your first proposal. It only takes a minute and looks completely professional.
          </p>
          <Button className="mt-6 bg-blue-600 hover:bg-blue-700" asChild>
            <Link href="/proposals/new">
              <Plus className="mr-2 h-4 w-4" />
              Create your first proposal
            </Link>
          </Button>
        </div>
      )}

      {/* Proposals list */}
      {list.length > 0 && (
        <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
          <div className="divide-y divide-slate-50">
            {list.map((proposal) => {
              const status = STATUS_CONFIG[proposal.status]
              return (
                <Link
                  key={proposal.id}
                  href={`/proposals/${proposal.id}`}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/80 transition-colors group"
                >
                  {/* Icon */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 group-hover:bg-blue-100 transition-colors">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                      {proposal.title}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {proposal.client_name}
                      {proposal.industry ? ` · ${proposal.industry}` : ''}
                      {' · '}
                      {formatDate(proposal.created_at)}
                    </p>
                  </div>

                  {/* Status + arrow */}
                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${status.className}`}>
                      {status.label}
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-slate-500 transition-colors" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
