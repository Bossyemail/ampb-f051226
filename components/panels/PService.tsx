'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function PService() {
  const sectionRef  = useRef<HTMLElement>(null)
  const eyebrowRef  = useRef<HTMLDivElement>(null)
  const line1Ref    = useRef<HTMLSpanElement>(null)
  const line2Ref    = useRef<HTMLSpanElement>(null)
  const bodyRef     = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()

    mm.add('(max-width: 768px)', () => {
      gsap.set([eyebrowRef.current, bodyRef.current], { opacity: 1, y: 0 })
      gsap.set([line1Ref.current, line2Ref.current], { y: 0 })
    })

    mm.add('(min-width: 769px)', () => {
      gsap.fromTo(eyebrowRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
      gsap.fromTo([line1Ref.current, line2Ref.current],
        { y: '105%' },
        { y: 0, duration: 0.9, ease: 'cubic-bezier(0.16,1,0.3,1)', stagger: 0.1,
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
      gsap.fromTo(bodyRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.3,
          scrollTrigger: { trigger: section, start: 'top 65%' } }
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      data-panel="1"
      style={{
        background:     '#114B4D',
        minHeight:      '100vh',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        padding:        '120px 10vw',
        position:       'relative',
        overflow:       'hidden',
      }}
    >
      {/* Subtle grain texture overlay */}
      <div style={{
        position:      'absolute',
        inset:         0,
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.03\'/%3E%3C/svg%3E")',
        pointerEvents: 'none',
        zIndex:        0,
      }} />

      <div style={{ maxWidth: '820px', width: '100%', position: 'relative', zIndex: 1 }}>

        {/* Eyebrow */}
        <div ref={eyebrowRef} style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '40px', opacity: 0 }}>
          <div style={{ width: '40px', height: '0.5px', background: 'rgba(239,235,226,0.4)', flexShrink: 0 }} />
          <span style={{
            fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono))',
            fontSize:      '10px',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color:         'rgba(239,235,226,0.5)',
          }}>
            TC Services
          </span>
        </div>

        {/* Heading — masked reveal */}
        <h2 style={{ margin: '0 0 40px 0', lineHeight: 1.0 }}>
          <div style={{ overflow: 'hidden' }}>
            <span ref={line1Ref} style={{
              display:       'block',
              fontFamily:    'var(--font-manrope, var(--font-cormorant))',
              fontSize:      'clamp(38px, 5.5vw, 80px)',
              fontWeight:    700,
              color:         'var(--cream)',
              letterSpacing: '-0.03em',
              lineHeight:    1.05,
              transform:     'translateY(105%)',
            }}>
              Your files don&apos;t get
            </span>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <span ref={line2Ref} style={{
              display:       'block',
              fontFamily:    'var(--font-manrope, var(--font-cormorant))',
              fontSize:      'clamp(38px, 5.5vw, 80px)',
              fontWeight:    700,
              color:         'var(--cream)',
              letterSpacing: '-0.03em',
              lineHeight:    1.05,
              transform:     'translateY(105%)',
            }}>
              dropped on my watch.
            </span>
          </div>
        </h2>

        {/* Body + CTA */}
        <div ref={bodyRef} style={{ opacity: 0 }}>
          <p style={{
            fontFamily: 'var(--font-ibm-plex-mono, var(--font-dm-mono))',
            fontSize:   '14px',
            lineHeight: 1.85,
            color:      'rgba(239,235,226,0.65)',
            maxWidth:   '560px',
            margin:     '0 0 48px 0',
          }}>
            Contract-to-close transaction coordination for agents and brokerages throughout Miami-Dade, Broward, and Palm Beach County. Deadlines tracked. Documents managed. Files closed.
          </p>

          <a
            href="/tc-services"
            style={{
              fontFamily:     'var(--font-ibm-plex-mono, var(--font-dm-mono))',
              fontSize:       '10px',
              letterSpacing:  '0.18em',
              textTransform:  'uppercase',
              color:          'var(--cream)',
              textDecoration: 'none',
              display:        'inline-flex',
              alignItems:     'center',
              gap:            '12px',
              borderBottom:   '0.5px solid rgba(239,235,226,0.35)',
              paddingBottom:  '4px',
              transition:     'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cream)'; e.currentTarget.style.color = '#fff' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(239,235,226,0.35)'; e.currentTarget.style.color = 'var(--cream)' }}
          >
            See how it works
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
