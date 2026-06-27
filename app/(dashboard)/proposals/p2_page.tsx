// app/(dashboard)/proposals/page.tsx

import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { formatDate } from '@/lib/utils'
import { FileText, Plus } from 'lucide-react'
import type { Proposal, ProposalStatus } from '@/types'

export const metadata: Metadata = {
  title: 'Proposals',
}

const STATUS_CONFIG: Record<
  ProposalStatus,
  { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }
> = {
  draft:    { label: 'Draft',    variant: 'secondary'   },
  sent:     { label: 'Sent',     variant: 'default'     },
  accepted: { label: 'Accepted', variant: 'default'     },
  rejected: { label: 'Rejected', variant: 'destructive' },
}

export default async function ProposalsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: proposals, error } = await supabase
    .from('proposals')
    .select('id, title, client_name, industry, status, created_at, updated_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Failed to fetch proposals:', error.message)
  }

  const list = (proposals ?? []) as Pick<
    Proposal,
    'id' | 'title' | 'client_name' | 'industry' | 'status' | 'created_at' | 'updated_at'
  >[]

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Proposals</h1>
          <p className="mt-1 text-sm text-slate-500">
            {list.length === 0
              ? 'No proposals yet.'
              : `${list.length} proposal${list.length === 1 ? '' : 's'} total.`}
          </p>
        </div>
          <Link href="/proposals/new">
        <Button >
            <Plus className="mr-2 h-4 w-4" />
            New Proposal
        </Button>
          </Link>
      </div>

      {/* Empty state */}
      {list.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
              <FileText className="h-7 w-7 text-slate-400" />
            </div>
            <h3 className="text-base font-semibold text-slate-900">
              No proposals yet
            </h3>
            <p className="mt-2 text-sm text-slate-500 max-w-xs">
              Create your first proposal. It only takes a minute.
            </p>
              <Link href="/proposals/new">
            <Button className="mt-6" >
                <Plus className="mr-2 h-4 w-4" />
                Create your first proposal
            </Button>
              </Link>
          </CardContent>
        </Card>
      )}

      {/* Proposals list */}
      {list.length > 0 && (
        <Card>
          <div className="divide-y divide-slate-100">
            {list.map((proposal) => {
              const status = STATUS_CONFIG[proposal.status]
              return (
                <Link
                  key={proposal.id}
                  href={`/proposals/${proposal.id}`}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 transition-colors"
                >
                  {/* Icon */}
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50">
                    <FileText className="h-4 w-4 text-blue-600" />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {proposal.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {proposal.client_name}
                      {proposal.industry ? ` · ${proposal.industry}` : ''}
                      {' · '}
                      {formatDate(proposal.created_at)}
                    </p>
                  </div>

                  {/* Status badge */}
                  <Badge variant={status.variant} className="shrink-0">
                    {status.label}
                  </Badge>
                </Link>
              )
            })}
          </div>
        </Card>
      )}
    </div>
  )
}
