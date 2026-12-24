import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: { absolute: 'Transaction Coordinator in South Florida | Aylen Montenegro' },
  description: 'Contract-to-close transaction coordination and contract management for agents in Miami-Dade, Broward and Palm Beach. 3,000+ closings supported since 2004.',
  alternates: {
    canonical: 'https://aylenmontenegro.com/',
  },
  openGraph: {
    title: 'Transaction Coordinator in South Florida | Aylen Montenegro',
    description: 'Contract-to-close transaction coordination and contract management for agents in Miami-Dade, Broward and Palm Beach. 3,000+ closings supported since 2004.',
    url: 'https://aylenmontenegro.com/',
    type: 'website',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Transaction Coordinator in South Florida | Aylen Montenegro' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Transaction Coordinator in South Florida | Aylen Montenegro',
    description: 'Contract-to-close transaction coordination and contract management for agents in Miami-Dade, Broward and Palm Beach. 3,000+ closings supported since 2004.',
    images: ['/images/og-image.jpg'],
    creator: '@aylenbuilds',
  },
}

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="homepage-root">
      {children}
    </div>
  )
}
