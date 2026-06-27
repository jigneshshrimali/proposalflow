// app/(dashboard)/layout.tsx
// Wraps all dashboard routes with the sidebar + header shell.
// Sidebar and Header components are built in Phase 3.

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Hard guard — middleware handles most cases, this is a safety net.
  if (!user) {
    redirect('/login')
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar — built in Phase 3 */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
        <div className="flex h-16 items-center gap-2 border-b border-slate-100 px-6">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600">
            <span className="text-xs font-bold text-white">P</span>
          </div>
          <span className="font-semibold text-slate-900 text-sm">
            ProposalFlow
          </span>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-1">
          {[
            { label: 'Dashboard', href: '/dashboard' },
            { label: 'Proposals', href: '/proposals' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="border-t border-slate-100 p-4">
          <p className="text-xs text-slate-400">
            {user.email}
          </p>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header — built in Phase 3 */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-6">
          <h1 className="text-sm font-medium text-slate-500">
            {/* Page title injected by child pages in Phase 3 */}
          </h1>
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
              <span className="text-xs font-medium text-blue-700">
                {user.email?.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
