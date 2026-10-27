import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Manrope, IBM_Plex_Mono } from 'next/font/google'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://aylenmontenegro.com/',
  },
}

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`homepage-root ${manrope.variable} ${ibmPlexMono.variable}`}>
      {children}
    </div>
  )
}
