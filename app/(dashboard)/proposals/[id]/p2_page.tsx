// app/(dashboard)/proposals/[id]/page.tsx

import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { formatDate, capitalize } from '@/lib/utils'
import { ArrowLeft, Calendar, Building2, Target } from 'lucide-react'
import type { Proposal, ProposalStatus } from '@/types'

interface ProposalPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({
  params,
}: ProposalPageProps): Promise<Metadata> {
  const { id } = await params
  const supabase = await createClient()

  const { data } = await supabase
    .from('proposals')
    .select('title')
    .eq('id', id)
    .single()

  return {
    title: data?.title ?? 'Proposal',
  }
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

export default async function ProposalPage({ params }: ProposalPageProps) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: proposal, error } = await supabase
    .from('proposals')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id) // RLS enforced at DB level too, but explicit here
    .single()

  if (error || !proposal) notFound()

  const p = proposal as Proposal
  const status = STATUS_CONFIG[p.status]

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Back */}
      <Link href="/proposals">
      <Button variant="ghost" size="sm" className="-ml-2" >
        
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to proposals
      </Button>

        </Link>
      
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{p.title}</h1>
          <p className="mt-1 text-sm text-slate-500">
            Created {formatDate(p.created_at)}
            {p.updated_at !== p.created_at
              ? ` · Updated ${formatDate(p.updated_at)}`
              : ''}
          </p>
        </div>
        <Badge variant={status.variant}>{status.label}</Badge>
      </div>

      {/* Metadata cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-lg border border-slate-100 bg-white p-4">
          <Building2 className="h-4 w-4 text-slate-400 shrink-0" />
          <div className="min-w-0">
            <p className="text-xs text-slate-500">Client</p>
            <p className="text-sm font-medium text-slate-900 truncate">
              {p.client_name}
            </p>
          </div>
        </div>

        {p.industry && (
          <div className="flex items-center gap-3 rounded-lg border border-slate-100 bg-white p-4">
            <Target className="h-4 w-4 text-slate-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-slate-500">Industry</p>
              <p className="text-sm font-medium text-slate-900 truncate">
                {capitalize(p.industry)}
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3 rounded-lg border border-slate-100 bg-white p-4">
          <Calendar className="h-4 w-4 text-slate-400 shrink-0" />
          <div className="min-w-0">
            <p className="text-xs text-slate-500">Tone</p>
            <p className="text-sm font-medium text-slate-900 truncate">
              {capitalize(p.tone)}
            </p>
          </div>
        </div>
      </div>

      {/* Generated content */}
      <Card>
        <CardHeader className="border-b border-slate-100 pb-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-900">
              Proposal Content
            </p>
            {/* Edit / actions — wired in Phase 4 */}
            <Button size="sm" variant="outline" disabled>
              Edit
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          {p.generated_content ? (
            <div className="prose prose-slate prose-sm max-w-none">
              {/* Rendered as pre-formatted text for MVP.
                  Phase 4 will replace this with a proper markdown renderer. */}
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700">
                {p.generated_content}
              </pre>
            </div>
          ) : (
            <div className="py-10 text-center">
              <p className="text-sm text-slate-400">
                No content generated yet.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex items-center gap-3 pb-8">
        <Link href="/proposals"><Button variant="outline">
          Back to list
        </Button></Link>
        {/* Delete — wired in Phase 4 */}
        <Button variant="destructive" disabled>
          Delete
        </Button>
      </div>
    </div>
  )
}
