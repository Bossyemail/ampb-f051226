'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function PCloseAdmin() {
  const sectionRef  = useRef<HTMLElement>(null)
  const eyebrowRef  = useRef<HTMLDivElement>(null)
  const line1Ref    = useRef<HTMLSpanElement>(null)
  const line2Ref    = useRef<HTMLSpanElement>(null)
  const bodyRef     = useRef<HTMLDivElement>(null)
  const portraitRef = useRef<HTMLImageElement>(null)

  useGSAP(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()

    mm.add('(max-width: 768px)', () => {
      gsap.set([eyebrowRef.current, bodyRef.current], { opacity: 1, y: 0 })
      gsap.set([line1Ref.current, line2Ref.current], { y: 0 })
      gsap.set(portraitRef.current, { opacity: 0.38 })  // dimmer so text stays readable
    })

    mm.add('(min-width: 769px)', () => {
      gsap.fromTo(portraitRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.2, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
      gsap.fromTo(eyebrowRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
      gsap.fromTo([line1Ref.current, line2Ref.current],
        { y: '105%' },
        { y: 0, duration: 0.9, ease: 'cubic-bezier(0.16,1,0.3,1)', stagger: 0.08,
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
      gsap.fromTo(bodyRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.2,
          scrollTrigger: { trigger: section, start: 'top 65%' } }
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      data-panel="6"
      style={{ background: '#151219', position: 'relative', overflow: 'hidden' }}
    >
      {/* ── Layer 1: Miami Beach background — full section edge-to-edge ── */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/clausevault-bg-11.jpg"
        alt=""
        style={{
          position:       'absolute',
          inset:          0,
          width:          '100%',
          height:         '100%',
          objectFit:      'cover',
          objectPosition: 'center 40%',
          zIndex:         0,
        }}
      />

      {/* ── Layer 2: Dark gradient overlay — heavier on left (text), lighter on right ── */}
      <div style={{
        position:      'absolute',
        inset:         0,
        background:    'linear-gradient(to right, rgba(12,10,15,0.88) 0%, rgba(12,10,15,0.88) 35%, rgba(12,10,15,0.52) 58%, rgba(12,10,15,0.32) 100%)',
        zIndex:        1,
        pointerEvents: 'none',
      }} />

      {/* Blend top edge into surrounding dark sections */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height:   '72px',
        background: 'linear-gradient(to bottom, #151219 0%, transparent 100%)',
        zIndex:   2, pointerEvents: 'none',
      }} />

      {/* Blend bottom edge into surrounding dark sections */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height:   '72px',
        background: 'linear-gradient(to top, #151219 0%, transparent 100%)',
        zIndex:   2, pointerEvents: 'none',
      }} />

      {/* ── Layer 3: Portrait — right side, above overlay, below text ── */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={portraitRef}
        src="/images/25-nobg.png"
        alt=""
        className="ca-hp-portrait"
        style={{
          position:       'absolute',
          right:          '16%',
          bottom:         0,
          height:         'clamp(300px, 42vw, 520px)',
          width:          'auto',
          objectFit:      'contain',
          objectPosition: 'bottom right',
          zIndex:         3,
          opacity:        0,
        }}
      />

      {/* Photo protection overlay */}
      <div className="img-protect-overlay" style={{ zIndex: 4 }} />

      {/* ── Layer 4: Text and CTA — left side ── */}
      <div
        className="hp-container ca-hp-container-pad"
        style={{ position: 'relative', zIndex: 5 }}
      >
        {/* Eyebrow */}
        <div ref={eyebrowRef} style={{
          display:      'flex',
          alignItems:   'center',
          gap:          '12px',
          marginBottom: '28px',
          opacity:      0,
        }}>
          <div style={{ width: '32px', height: '1px', background: '#D3C0D6', flexShrink: 0 }} />
          <span style={{
            fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono), monospace)',
            fontSize:      '10px',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color:         '#D3C0D6',
          }}>
            06 — The Software
          </span>
        </div>

        {/* Heading */}
        <h2 style={{ margin: '0 0 32px 0', maxWidth: '580px' }}>
          <span style={{ overflow: 'hidden', display: 'block' }}>
            <span ref={line1Ref} style={{
              display:       'block',
              fontFamily:    'var(--font-manrope, sans-serif)',
              fontSize:      'clamp(34px, 4.1vw, 48px)',
              fontWeight:    700,
              lineHeight:    1.15,
              letterSpacing: '-0.06em',
              color:         '#eee9e3',
              transform:     'translateY(105%)',
            }}>
              Good operations
            </span>
          </span>
          <span style={{ overflow: 'hidden', display: 'block' }}>
            <span ref={line2Ref} style={{
              display:       'block',
              fontFamily:    'var(--font-manrope, sans-serif)',
              fontSize:      'clamp(34px, 4.1vw, 48px)',
              fontWeight:    700,
              lineHeight:    1.15,
              letterSpacing: '-0.06em',
              color:         '#eee9e3',
              transform:     'translateY(105%)',
            }}>
              should scale.
            </span>
          </span>
        </h2>

        {/* Body + CTA */}
        <div ref={bodyRef} style={{ opacity: 0 }}>
          <p style={{
            fontFamily: 'var(--font-manrope, sans-serif)',
            fontSize:   '15px',
            fontWeight: 400,
            lineHeight: 2.05,
            color:      'rgba(238,233,227,0.65)',
            margin:     '0 0 36px 0',
            maxWidth:   '440px',
          }}>
            The operational problems I solve every day inform the software I build. CloseAdmin is the software side of that work.
          </p>

          <div style={{ display: 'inline-block' }}>
            <a
              href="/closeadmin"
              className="hp-linkline"
              style={{
                fontFamily:        'var(--font-ibm-plex-mono, var(--font-dm-mono), monospace)',
                fontSize:          '11px',
                letterSpacing:     '0.1em',
                textTransform:     'uppercase',
                color:             '#eee9e3',
                paddingBottom:     '8px',
                borderBottomColor: 'rgba(95,158,160,0.55)',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderBottomColor = '#5f9ea0' }}
              onMouseLeave={e => { e.currentTarget.style.borderBottomColor = 'rgba(95,158,160,0.55)' }}
            >
              EXPLORE CLOSEADMIN ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
