import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ClauseVault - Real Estate Clause Library for Agents | Get Started Today',
  description: 'Stop losing deals in your contracts. ClauseVault is the smart clause library built for real estate pros who actually want to close deals — without reinventing the wheel. Get started today.',
  openGraph: {
    title: 'ClauseVault - Real Estate Clause Library for Agents',
    description: 'Stop losing deals in your contracts. ClauseVault gives you the exact clauses to protect your clients, close deals faster, and avoid costly mistakes.',
    type: 'website',
    url: 'https://aylenmontenegro.com/deploy',
    siteName: 'Aylen Montenegro',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ClauseVault - Real Estate Clause Library for Agents'
      }
    ],
    locale: 'en_US'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ClauseVault - Real Estate Clause Library for Agents',
    description: 'Stop losing deals in your contracts. Get the exact clauses to close deals and protect clients.',
    images: ['/images/og-image.jpg'],
    creator: '@aylenbuilds',
    site: '@aylenbuilds'
  },
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: 'https://aylenmontenegro.com/deploy',
  },
  authors: [{ name: 'Aylen Montenegro' }],
  creator: 'Aylen Montenegro',
  publisher: 'Aylen Montenegro',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://aylenmontenegro.com'),
  category: 'Real Estate Tools',
};
