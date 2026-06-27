// app/layout.tsx

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'ProposalFlow',
    template: '%s | ProposalFlow',
  },
  description:
    'Generate professional business proposals in seconds. Built for freelancers, consultants, and agencies.',
  keywords: ['proposal', 'business proposal', 'freelance', 'consulting'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
        <Toaster
          richColors
          position="top-right"
          toastOptions={{
            duration: 4000,
            classNames: {
              toast: 'rounded-xl shadow-lg border border-slate-100 text-sm',
              title: 'font-semibold',
              description: 'text-slate-500 text-xs',
            },
          }}
        />
      </body>
    </html>
  )
}
