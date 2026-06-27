// app/(marketing)/page.tsx

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FileText, Zap, Shield, ArrowRight, CheckCircle } from 'lucide-react'

const FEATURES = [
  {
    icon: Zap,
    title: 'Generate in seconds',
    description:
      'Fill a short form and get a complete, professional proposal ready to send.',
  },
  {
    icon: FileText,
    title: 'Tailored to your client',
    description:
       'Every proposal is written around your client\'s industry, goals, and project scope.',
  },
  {
    icon: Shield,
    title: 'Your data stays yours',
    description:
      'All proposals are private to your account. No one else can see your work.',
  },
]

const WHAT_YOU_GET = [
  'Executive summary written for your client',
  'Proposed solution matched to their goals',
  'Scope of work clearly defined',
  'Timeline and milestones outlined',
  'Pricing section framed as an investment',
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ── Nav ─────────────────────────────────────── */}
      <nav className="border-b border-slate-100">
        <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
          <span className="text-lg font-semibold tracking-tight text-slate-900">
            ProposalFlow
          </span>
          <div className="flex items-center gap-3">
            <Button variant="ghost" >
              <Link href="/login">Sign in</Link>
            </Button>
            <Button >
              <Link href="/signup">Get started free</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
       <span className="mb-6 inline-block rounded bg-slate-100 px-3 py-1 text-sm">
  Free to start — no card required
</span>
        <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          Write winning proposals
          <br />
          <span className="text-blue-600">in under a minute.</span>
        </h1>
        <p className="mt-6 text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
          ProposalFlow generates professional business proposals from a simple
          form. Stop staring at blank pages. Start closing more clients.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link href="/signup"><button>Create your first proposal</button>  </Link>
          <Link href="/login">
          <Button size="lg" variant="outline" >
            Sign in
          </Button></Link>
        </div>
      </section>

      {/* ── What you get ────────────────────────────── */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                Every proposal covers what clients actually need to see
              </h2>
              <p className="mt-4 text-slate-500 text-lg">
                ProposalFlow structures your proposal so it answers the right
                questions before the client even asks them.
              </p>
            </div>
            <ul className="space-y-4">
              {WHAT_YOU_GET.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Features ────────────────────────────────── */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-14">
            Built for people who work for themselves
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="rounded-xl border border-slate-100 p-6"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                    <Icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────── */}
      <section className="bg-blue-600 py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white">
            Ready to send your next proposal?
          </h2>
          <p className="mt-4 text-blue-100 text-lg">
            Sign up free and create your first proposal in minutes.
          </p>

            <Link href="/signup">          <Button
            size="lg"
            variant="secondary"
            className="mt-8"
            
          >
              Get started — it&apos;s free
              <ArrowRight className="ml-2 h-4 w-4" />
          </Button>  </Link>
          
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────── */}
      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto max-w-5xl px-6 flex items-center justify-between text-sm text-slate-400">
          <span>© {new Date().getFullYear()} ProposalFlow</span>
          <div className="flex gap-6">
            <Link href="/login" className="hover:text-slate-600 transition-colors">
              Sign in
            </Link>
            <Link href="/signup" className="hover:text-slate-600 transition-colors">
              Sign up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
