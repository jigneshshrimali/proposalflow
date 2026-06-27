'use client'

// components/auth/SignupForm.tsx

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Loader2, CheckCircle2, Mail } from 'lucide-react'

// ─── Schema ───────────────────────────────────────────────────────────────────

const signupSchema = z
  .object({
    full_name: z
      .string()
      .min(2, 'Name must be at least 2 characters')
      .max(80, 'Name is too long'),
    email: z
      .string()
      .min(1, 'Email is required')
      .email('Enter a valid email address'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .max(72, 'Password is too long'),
    confirm_password: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: 'Passwords do not match',
    path: ['confirm_password'],
  })

type SignupFormValues = z.infer<typeof signupSchema>

// ─── Component ────────────────────────────────────────────────────────────────

export function SignupForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [submittedEmail, setSubmittedEmail] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    mode: 'onSubmit',
    defaultValues: {
      full_name: '',
      email: '',
      password: '',
      confirm_password: '',
    },
  })

  async function onSubmit(values: SignupFormValues) {
    setIsLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: {
          data: { full_name: values.full_name },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      })

      if (error) {
        toast.error('Sign up failed', { description: error.message })
        return
      }

      setSubmittedEmail(values.email)
      setIsSuccess(true)
      toast.success('Account created!', {
        description: 'Check your email for a verification link.',
        duration: 6000,
      })
    } catch {
      toast.error('Something went wrong', { description: 'Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  const { ref: fullNameRef, ...fullNameRest } = register('full_name')
  const { ref: emailRef, ...emailRest } = register('email')
  const { ref: passwordRef, ...passwordRest } = register('password')
  const { ref: confirmRef, ...confirmRest } = register('confirm_password')

  // ── Success state ──────────────────────────────────────────────────────────

  if (isSuccess) {
    return (
      <div className="text-center py-4 space-y-4">
        <div className="flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50 ring-8 ring-green-50/50">
            <CheckCircle2 className="h-8 w-8 text-green-500" />
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Check your inbox
          </h3>
          <p className="mt-2 text-sm text-slate-500 leading-relaxed">
            We sent a verification link to{' '}
            <span className="font-semibold text-slate-700">{submittedEmail}</span>.
            Click the link in the email to activate your account.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-blue-50 border border-blue-100 px-4 py-3 text-sm text-blue-700">
          <Mail className="h-4 w-4 shrink-0" />
          <span>Didn&apos;t receive it? Check your spam folder.</span>
        </div>
      </div>
    )
  }

  // ── Form ───────────────────────────────────────────────────────────────────

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="full_name" className="text-sm font-medium text-slate-700">
          Full name
        </Label>
        <Input
          id="full_name"
          type="text"
          placeholder="Jane Smith"
          autoComplete="name"
          disabled={isLoading}
          required={false}
          ref={fullNameRef}
          {...fullNameRest}
        />
        {errors.full_name && (
          <p className="text-xs text-red-500 flex items-center gap-1">
            {errors.full_name.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email" className="text-sm font-medium text-slate-700">
          Email address
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="jane@example.com"
          autoComplete="email"
          disabled={isLoading}
          required={false}
          ref={emailRef}
          {...emailRest}
        />
        {errors.email && (
          <p className="text-xs text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password" className="text-sm font-medium text-slate-700">
          Password
        </Label>
        <Input
          id="password"
          type="password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          disabled={isLoading}
          required={false}
          ref={passwordRef}
          {...passwordRest}
        />
        {errors.password && (
          <p className="text-xs text-red-500">{errors.password.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="confirm_password" className="text-sm font-medium text-slate-700">
          Confirm password
        </Label>
        <Input
          id="confirm_password"
          type="password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          disabled={isLoading}
          required={false}
          ref={confirmRef}
          {...confirmRest}
        />
        {errors.confirm_password && (
          <p className="text-xs text-red-500">{errors.confirm_password.message}</p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full h-11 text-sm font-semibold bg-blue-600 hover:bg-blue-700 shadow-sm shadow-blue-600/25 transition-all"
        disabled={isLoading}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {isLoading ? 'Creating account…' : 'Create account'}
      </Button>
    </form>
  )
}
