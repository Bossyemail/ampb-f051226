'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const STATS = [
  { number: '3,000+', label: 'Closings Managed',    sub: 'Miami-Dade, Broward & Palm Beach' },
  { number: '20+',    label: 'Years in the Field',  sub: 'Contract-to-close since 2004'     },
  { number: '2',      label: 'SaaS Products Built', sub: 'CloseAdmin & DealDesk'            },
]

export default function PExperience() {
  const sectionRef  = useRef<HTMLElement>(null)
  const eyebrowRef  = useRef<HTMLDivElement>(null)
  const headingRef  = useRef<HTMLHeadingElement>(null)
  const statsRef    = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()

    mm.add('(max-width: 768px)', () => {
      gsap.set([eyebrowRef.current, headingRef.current, statsRef.current], { opacity: 1, y: 0 })
    })

    mm.add('(min-width: 769px)', () => {
      gsap.fromTo(eyebrowRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.1,
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
      gsap.fromTo(statsRef.current,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.25,
          scrollTrigger: { trigger: section, start: 'top 65%' } }
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      data-panel="2"
      style={{
        background:     '#363231',
        minHeight:      '100vh',
        display:        'flex',
        flexDirection:  'column',
        justifyContent: 'center',
        padding:        '120px 10vw',
        borderTop:      '0.5px solid rgba(239,235,226,0.06)',
      }}
    >
      {/* Eyebrow */}
      <div ref={eyebrowRef} style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '40px', opacity: 0 }}>
        <div style={{ width: '40px', height: '0.5px', background: 'var(--teal-mid)', flexShrink: 0 }} />
        <span style={{
          fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono))',
          fontSize:      '10px',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color:         'var(--teal-mid)',
        }}>
          By the numbers
        </span>
      </div>

      {/* Heading */}
      <h2
        ref={headingRef}
        style={{
          fontFamily:    'var(--font-manrope, var(--font-cormorant))',
          fontSize:      'clamp(32px, 4vw, 58px)',
          fontWeight:    700,
          color:         'var(--cream)',
          letterSpacing: '-0.03em',
          lineHeight:    1.05,
          margin:        '0 0 80px 0',
          maxWidth:      '640px',
          opacity:       0,
        }}
      >
        Built on real files,<br />not theory.
      </h2>

      {/* Stats grid */}
      <div
        ref={statsRef}
        style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap:                 '1px',
          background:          'rgba(239,235,226,0.06)',
          border:              '0.5px solid rgba(239,235,226,0.06)',
          opacity:             0,
        }}
      >
        {STATS.map((s, i) => (
          <div key={i} style={{
            background: '#363231',
            padding:    'clamp(36px, 5vw, 60px) clamp(28px, 4vw, 48px)',
          }}>
            <div style={{
              fontFamily:    'var(--font-manrope, var(--font-cormorant))',
              fontSize:      'clamp(48px, 6vw, 88px)',
              fontWeight:    700,
              color:         'var(--cream)',
              letterSpacing: '-0.04em',
              lineHeight:    1,
              marginBottom:  '16px',
            }}>
              {s.number}
            </div>
            <div style={{
              fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono))',
              fontSize:      '11px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color:         'var(--cream)',
              marginBottom:  '8px',
            }}>
              {s.label}
            </div>
            <div style={{
              fontFamily: 'var(--font-ibm-plex-mono, var(--font-dm-mono))',
              fontSize:   '11px',
              lineHeight: 1.6,
              color:      'rgba(239,235,226,0.4)',
            }}>
              {s.sub}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
