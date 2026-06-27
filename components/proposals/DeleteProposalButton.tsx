'use client'

// components/proposals/DeleteProposalButton.tsx

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { toast } from 'sonner'
import { Loader2, Trash2, AlertTriangle } from 'lucide-react'

interface DeleteProposalButtonProps {
  proposalId: string
  proposalTitle: string
}

export function DeleteProposalButton({
  proposalId,
  proposalTitle,
}: DeleteProposalButtonProps) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  async function handleDelete() {
    setIsDeleting(true)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('proposals')
        .delete()
        .eq('id', proposalId)

      if (error) {
        toast.error('Delete failed', { description: error.message })
        return
      }

      toast.success('Proposal deleted', {
        description: `"${proposalTitle}" has been permanently deleted.`,
      })
      setOpen(false)
      router.push('/proposals')
      router.refresh()
    } catch {
      toast.error('Something went wrong', { description: 'Please try again.' })
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="text-red-500 hover:text-red-600 hover:bg-red-50 transition-colors"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50">
              <AlertTriangle className="h-5 w-5 text-red-500" />
            </div>
            <DialogTitle className="text-lg font-semibold text-slate-900">
              Delete this proposal?
            </DialogTitle>
          </div>
          <DialogDescription className="text-sm text-slate-500 leading-relaxed pl-[52px]">
            <span className="font-semibold text-slate-700">
              &ldquo;{proposalTitle}&rdquo;
            </span>{' '}
            will be permanently deleted. This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="gap-2 mt-2">
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={isDeleting}
            className="flex-1 sm:flex-none"
          >
            Cancel
          </Button>
          <Button
            onClick={handleDelete}
            disabled={isDeleting}
            className="flex-1 sm:flex-none bg-red-600 hover:bg-red-700 text-white shadow-sm"
          >
            {isDeleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isDeleting ? 'Deleting…' : 'Yes, delete it'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
