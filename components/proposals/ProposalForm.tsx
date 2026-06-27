'use client'

// components/proposals/ProposalForm.tsx

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { Loader2, Sparkles } from 'lucide-react'
import type { GenerateProposalResponse, ApiError } from '@/types'

// ─── Constants ────────────────────────────────────────────────────────────────

const INDUSTRIES = [
  { value: 'technology',   label: 'Technology'   },
  { value: 'healthcare',   label: 'Healthcare'   },
  { value: 'finance',      label: 'Finance'      },
  { value: 'marketing',    label: 'Marketing'    },
  { value: 'construction', label: 'Construction' },
  { value: 'legal',        label: 'Legal'        },
  { value: 'education',    label: 'Education'    },
  { value: 'other',        label: 'Other'        },
] as const

const TONES = [
  { value: 'professional', label: 'Professional', description: 'Formal and polished'   },
  { value: 'persuasive',   label: 'Persuasive',   description: 'Compelling and direct' },
  { value: 'technical',    label: 'Technical',    description: 'Precise and detailed'  },
  { value: 'casual',       label: 'Casual',       description: 'Friendly and relaxed'  },
] as const

// ─── Schema ───────────────────────────────────────────────────────────────────

const proposalSchema = z.object({
  client_name: z
    .string()
    .min(2, 'Client name must be at least 2 characters')
    .max(100, 'Client name is too long'),
  industry: z.enum(
    ['technology', 'healthcare', 'finance', 'marketing', 'construction', 'legal', 'education', 'other'],
    { required_error: 'Please select an industry' }
  ),
  project_goal: z
    .string()
    .min(20, 'Please describe the goal in at least 20 characters')
    .max(1000, 'Project goal is too long'),
  tone: z.enum(['professional', 'persuasive', 'technical', 'casual'], {
    required_error: 'Please select a tone',
  }),
})

type ProposalFormValues = z.infer<typeof proposalSchema>

// ─── Component ────────────────────────────────────────────────────────────────

export function ProposalForm() {
  const router = useRouter()
  const [isGenerating, setIsGenerating] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProposalFormValues>({
    resolver: zodResolver(proposalSchema),
    mode: 'onSubmit',
    defaultValues: {
      client_name: '',
      project_goal: '',
      tone: 'professional',
    },
  })

  const selectedIndustry = watch('industry')
  const selectedTone = watch('tone')

  async function onSubmit(values: ProposalFormValues) {
    setIsGenerating(true)
    const toastId = toast.loading('Generating your proposal…', {
      description: 'This usually takes a few seconds.',
    })

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      const data = (await res.json()) as GenerateProposalResponse | ApiError

      if (!res.ok) {
        const err = data as ApiError
        toast.error(err.code === 'LIMIT_REACHED' ? 'Monthly limit reached' : 'Generation failed', {
          id: toastId,
          description: err.error,
        })
        return
      }

      const result = data as GenerateProposalResponse
      toast.success('Proposal generated!', {
        id: toastId,
        description: 'Your proposal is ready to review.',
      })
      router.push(`/proposals/${result.proposal_id}`)
      router.refresh()
    } catch {
      toast.error('Network error', {
        id: toastId,
        description: 'Could not reach the server. Please try again.',
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const { ref: clientNameRef, ...clientNameRest } = register('client_name')
  const { ref: projectGoalRef, ...projectGoalRest } = register('project_goal')

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">

      {/* Client name */}
      <div className="space-y-1.5">
        <Label htmlFor="client_name" className="text-sm font-medium text-slate-700">
          Client / Company name <span className="text-red-400">*</span>
        </Label>
        <Input
          id="client_name"
          type="text"
          placeholder="e.g. Acme Corporation"
          disabled={isGenerating}
          required={false}
          ref={clientNameRef}
          {...clientNameRest}
        />
        {errors.client_name && (
          <p className="text-xs text-red-500">{errors.client_name.message}</p>
        )}
      </div>

      {/* Industry */}
      <div className="space-y-1.5">
        <Label className="text-sm font-medium text-slate-700">
          Industry <span className="text-red-400">*</span>
        </Label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {INDUSTRIES.map((item) => {
            const isSelected = selectedIndustry === item.value
            return (
              <button
                key={item.value}
                type="button"
                disabled={isGenerating}
                onClick={() => setValue('industry', item.value as ProposalFormValues['industry'], { shouldValidate: true })}
                className={[
                  'rounded-lg border px-3 py-2 text-sm font-medium text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                  isSelected
                    ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50',
                  isGenerating ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
                ].join(' ')}
              >
                {item.label}
              </button>
            )
          })}
        </div>
        {errors.industry && (
          <p className="text-xs text-red-500">{errors.industry.message}</p>
        )}
      </div>

      {/* Project goal */}
      <div className="space-y-1.5">
        <Label htmlFor="project_goal" className="text-sm font-medium text-slate-700">
          Project goal <span className="text-red-400">*</span>
        </Label>
        <Textarea
          id="project_goal"
          placeholder="Describe what the client wants to achieve. The more specific you are, the better the proposal."
          rows={4}
          disabled={isGenerating}
          required={false}
          ref={projectGoalRef}
          {...projectGoalRest}
          className="resize-none"
        />
        {errors.project_goal ? (
          <p className="text-xs text-red-500">{errors.project_goal.message}</p>
        ) : (
          <p className="text-xs text-slate-400">
            Minimum 20 characters. Be specific about goals, outcomes, and constraints.
          </p>
        )}
      </div>

      {/* Tone */}
      <div className="space-y-2">
        <Label className="text-sm font-medium text-slate-700">
          Tone <span className="text-red-400">*</span>
        </Label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {TONES.map((item) => {
            const isSelected = selectedTone === item.value
            return (
              <button
                key={item.value}
                type="button"
                disabled={isGenerating}
                onClick={() => setValue('tone', item.value as ProposalFormValues['tone'], { shouldValidate: true })}
                className={[
                  'flex flex-col items-start rounded-xl border p-3 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                  isSelected
                    ? 'border-blue-600 bg-blue-50 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50',
                  isGenerating ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
                ].join(' ')}
              >
                <span className={`text-sm font-semibold ${isSelected ? 'text-blue-700' : 'text-slate-700'}`}>
                  {item.label}
                </span>
                <span className={`mt-0.5 text-xs ${isSelected ? 'text-blue-500' : 'text-slate-400'}`}>
                  {item.description}
                </span>
              </button>
            )
          })}
        </div>
        {errors.tone && (
          <p className="text-xs text-red-500">{errors.tone.message}</p>
        )}
      </div>

      {/* Submit */}
      <div className="pt-2">
        <Button
          type="submit"
          size="lg"
          className="w-full h-12 text-sm font-semibold bg-blue-600 hover:bg-blue-700 shadow-sm shadow-blue-600/25 transition-all"
          disabled={isGenerating}
        >
          {isGenerating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating proposal…
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Proposal
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
