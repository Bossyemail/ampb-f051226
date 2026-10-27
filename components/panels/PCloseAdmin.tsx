'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function PCloseAdmin() {
  const sectionRef = useRef<HTMLElement>(null)
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const line1Ref   = useRef<HTMLSpanElement>(null)
  const line2Ref   = useRef<HTMLSpanElement>(null)
  const bodyRef    = useRef<HTMLDivElement>(null)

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
      data-panel="5"
      style={{
        background:     '#8B5E3C',
        minHeight:      '100vh',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        padding:        '120px 10vw',
        position:       'relative',
        overflow:       'hidden',
      }}
    >
      {/* Image panel — hero bg from CloseAdmin page */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/tc-services-final-hero-bg.jpg"
        alt=""
        style={{
          position:       'absolute',
          inset:          0,
          width:          '100%',
          height:         '100%',
          objectFit:      'cover',
          objectPosition: 'center top',
          zIndex:         0,
          filter:         'brightness(0.28) saturate(0.6)',
        }}
      />

      {/* Overlay */}
      <div style={{
        position:      'absolute',
        inset:         0,
        background:    'linear-gradient(to top, rgba(139,94,60,0.7) 0%, rgba(139,94,60,0.35) 50%, rgba(0,0,0,0.15) 100%)',
        zIndex:        1,
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '820px', width: '100%', position: 'relative', zIndex: 2 }}>

        {/* Eyebrow with badge */}
        <div ref={eyebrowRef} style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '40px', opacity: 0 }}>
          <div style={{ width: '40px', height: '0.5px', background: 'rgba(239,235,226,0.4)', flexShrink: 0 }} />
          <span style={{
            fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono))',
            fontSize:      '10px',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color:         'rgba(239,235,226,0.55)',
          }}>
            CloseAdmin
          </span>
          <span style={{
            fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono))',
            fontSize:      '9px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color:         'rgba(239,235,226,0.35)',
            fontStyle:     'italic',
          }}>
            Private Beta
          </span>
        </div>

        {/* Heading */}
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
              The software built by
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
              someone who&apos;s done the job.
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
            CloseAdmin is TC workflow software built by a TC — not a dev who read the manual. File tracking, deadline management, and client communication in one place.
          </p>

          <a
            href="/closeadmin"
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
            Learn more
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
