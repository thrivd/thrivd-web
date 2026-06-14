import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Thrivd — Python Cohort 1.0 | 100% Job Support',
  description:
    'Join Thrivd Python Cohort 1.0 — a structured live program to master Python, build real projects, and get 100% job support. Launching soon. Register now to secure your slot.',
  keywords: [
    'Python cohort India',
    'learn Python online',
    'Python cohort coming soon',
    'Thrivd education',
    'Python course India',
    'live Python classes',
    'coding bootcamp Python',
    'Python job support cohort',
  ],
  openGraph: {
    title: 'Thrivd — Python Cohort 1.0',
    description:
      'Structured Python cohort with live classes, mentorship & 100% job support. Launching soon.',
    url: 'https://thrivd.com',
    siteName: 'Thrivd',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thrivd — Python Cohort 1.0',
    description: 'Learn Python live. 100% job support. Cohort 1.0 coming soon.',
  },
  icons: {
    icon: '/brand/favicon.png',
    apple: '/brand/favicon.png',
    shortcut: '/brand/favicon.png',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
