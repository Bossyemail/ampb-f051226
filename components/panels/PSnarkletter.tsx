'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function PSnarkletter() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef    = useRef<HTMLDivElement>(null)
  const rightRef   = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()

    mm.add('(max-width: 768px)', () => {
      gsap.set([leftRef.current, rightRef.current], { opacity: 1, y: 0 })
    })

    mm.add('(min-width: 769px)', () => {
      gsap.fromTo(leftRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
      gsap.fromTo(rightRef.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.1,
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      data-panel="7"
      style={{ background: '#EEE9E3', color: '#241E28' }}
    >
      <div className="hp-container snarkletter-grid" style={{ paddingTop: '92px', paddingBottom: '72px' }}>

        {/* LEFT — eyebrow + heading + supporting */}
        <div ref={leftRef} style={{ opacity: 0 }}>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
            <div style={{ width: '32px', height: '1px', background: '#8B5E3C', flexShrink: 0 }} />
            <span style={{
              fontFamily:    'var(--font-ibm-plex-mono, monospace)',
              fontSize:      '10px',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color:         '#8B5E3C',
            }}>
              07 — The Newsletter
            </span>
          </div>

          <h2 style={{
            fontFamily:    'var(--font-manrope, sans-serif)',
            fontSize:      'clamp(32px, 4.1vw, 48px)',
            fontWeight:    700,
            color:         '#241e28',
            letterSpacing: '-0.06em',
            lineHeight:    1.1,
            margin:        '0 0 12px 0',
          }}>
            The Snarkletter.
          </h2>

          <p style={{
            fontFamily:    'var(--font-manrope, sans-serif)',
            fontSize:      'clamp(16px, 1.4vw, 18px)',
            fontWeight:    500,
            color:         '#6B6460',
            margin:        0,
            letterSpacing: '-0.01em',
          }}>
            Less corporate fluff. More real estate reality.
          </p>
        </div>

        {/* RIGHT — body + CTA */}
        <div ref={rightRef} className="snarkletter-right-offset" style={{ opacity: 0 }}>

          <p style={{
            fontFamily: 'var(--font-manrope, sans-serif)',
            fontSize:   '15px',
            lineHeight: 1.85,
            color:      'rgba(36,30,40,0.6)',
            margin:     '0 0 36px 0',
          }}>
            Real estate operations, lessons from the trenches and an occasional well-deserved eye roll. Delivered to your inbox.
          </p>

          <a
            href="/snarkletter"
            style={{
              display:        'inline-block',
              fontFamily:     'var(--font-ibm-plex-mono, monospace)',
              fontSize:       '11px',
              letterSpacing:  '0.16em',
              textTransform:  'uppercase',
              background:     '#114B4D',
              color:          '#EEE9E3',
              padding:        '16px 36px',
              textDecoration: 'none',
              transition:     'background 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#0d3a3c' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#114B4D' }}
          >
            EXPLORE THE SNARKLETTER ↗
          </a>
        </div>

      </div>
    </section>
  )
}
