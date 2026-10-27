'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import KitSnarkletterEmbed from '@/components/snarkletter/KitSnarkletterEmbed'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function PSnarkletter() {
  const sectionRef = useRef<HTMLElement>(null)
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const headRef    = useRef<HTMLDivElement>(null)
  const formRef    = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()

    mm.add('(max-width: 768px)', () => {
      gsap.set([eyebrowRef.current, headRef.current, formRef.current], { opacity: 1, y: 0 })
    })

    mm.add('(min-width: 769px)', () => {
      gsap.fromTo(eyebrowRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
      gsap.fromTo(headRef.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.1,
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
      gsap.fromTo(formRef.current,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.3,
          scrollTrigger: { trigger: section, start: 'top 65%' } }
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      data-panel="7"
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
      <div style={{ maxWidth: '680px' }}>

        {/* Eyebrow */}
        <div ref={eyebrowRef} style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '40px', opacity: 0 }}>
          <div style={{ width: '40px', height: '0.5px', background: 'rgba(239,235,226,0.3)', flexShrink: 0 }} />
          <span style={{
            fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono))',
            fontSize:      '10px',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color:         'rgba(239,235,226,0.4)',
          }}>
            The Snarkletter
          </span>
        </div>

        {/* Heading + sub */}
        <div ref={headRef} style={{ marginBottom: '56px', opacity: 0 }}>
          <h2 style={{
            fontFamily:    'var(--font-manrope, var(--font-cormorant))',
            fontSize:      'clamp(32px, 4vw, 58px)',
            fontWeight:    700,
            color:         'var(--cream)',
            letterSpacing: '-0.03em',
            lineHeight:    1.05,
            margin:        '0 0 24px 0',
          }}>
            No pitch, no funnel.
          </h2>
          <p style={{
            fontFamily: 'var(--font-ibm-plex-mono, var(--font-dm-mono))',
            fontSize:   '14px',
            lineHeight: 1.85,
            color:      'rgba(239,235,226,0.55)',
            margin:     0,
            maxWidth:   '520px',
          }}>
            What&apos;s actually breaking in real files this week — the version agents tell their friends, not their broker.
          </p>
        </div>

        {/* Kit embed */}
        <div ref={formRef} style={{ opacity: 0 }}>
          <KitSnarkletterEmbed />
          <p style={{
            fontFamily: 'var(--font-ibm-plex-mono, var(--font-dm-mono))',
            fontSize:   '10px',
            letterSpacing: '0.06em',
            color:      'rgba(239,235,226,0.25)',
            marginTop:  '16px',
            lineHeight: 1.6,
          }}>
            No spam. Unsubscribe anytime. Or read the{' '}
            <a
              href="/snarkletter"
              style={{ color: 'rgba(239,235,226,0.4)', textDecoration: 'underline' }}
            >
              full archive
            </a>.
          </p>
        </div>
      </div>
    </section>
  )
}
