'use client'

// components/proposals/StatusSelect.tsx

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { toast } from 'sonner'
import type { ProposalStatus } from '@/types'

const STATUS_OPTIONS: { value: ProposalStatus; label: string; className: string }[] = [
  { value: 'draft',    label: 'Draft',    className: 'text-slate-600' },
  { value: 'sent',     label: 'Sent',     className: 'text-blue-600'  },
  { value: 'accepted', label: 'Accepted', className: 'text-green-600' },
  { value: 'rejected', label: 'Rejected', className: 'text-red-600'   },
]

interface StatusSelectProps {
  proposalId: string
  currentStatus: ProposalStatus
}

export function StatusSelect({ proposalId, currentStatus }: StatusSelectProps) {
  const router = useRouter()
  const [isUpdating, setIsUpdating] = useState(false)

  async function handleChange(value: string) {
    const newStatus = value as ProposalStatus
    if (newStatus === currentStatus) return

    setIsUpdating(true)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('proposals')
        .update({ status: newStatus })
        .eq('id', proposalId)

      if (error) {
        toast.error('Update failed', { description: error.message })
        return
      }

      toast.success('Status updated', {
        description: `Proposal marked as ${newStatus}.`,
      })
      router.refresh()
    } catch {
      toast.error('Something went wrong', { description: 'Please try again.' })
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <Select
      value={currentStatus}
      onValueChange={handleChange}
      disabled={isUpdating}
    >
      <SelectTrigger className="w-36 h-8 text-xs font-medium border-slate-200 bg-slate-50 hover:bg-white transition-colors">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {STATUS_OPTIONS.map((opt) => (
          <SelectItem
            key={opt.value}
            value={opt.value}
            className={`text-xs font-medium ${opt.className}`}
          >
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
