'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function P8About() {
  const sectionRef = useRef<HTMLElement>(null)
  const imgRef     = useRef<HTMLImageElement>(null)
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const line1Ref   = useRef<HTMLSpanElement>(null)
  const line2Ref   = useRef<HTMLSpanElement>(null)
  const paraRefs   = useRef<(HTMLParagraphElement | null)[]>([])

  useGSAP(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()

    mm.add('(max-width: 768px)', () => {
      // Mobile: reveal everything immediately, no scroll trigger
      gsap.set(eyebrowRef.current, { opacity: 1, y: 0 })
      gsap.set([line1Ref.current, line2Ref.current], { y: 0 })
      const paras = paraRefs.current.filter(Boolean) as HTMLParagraphElement[]
      gsap.set(paras, { opacity: 1, y: 0 })
    })

    mm.add('(min-width: 769px)', () => {
      // Image scale scrub
      gsap.fromTo(imgRef.current,
        { scale: 1.08 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start:   'top bottom',
            end:     'bottom top',
            scrub:   2,
          },
        }
      )

      // Eyebrow fade + slide
      gsap.fromTo(eyebrowRef.current,
        { opacity: 0, y: 16 },
        {
          opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 70%' },
        }
      )

      // Heading lines masked reveal
      gsap.fromTo([line1Ref.current, line2Ref.current],
        { y: '105%' },
        {
          y: 0, duration: 0.9, ease: 'cubic-bezier(0.16,1,0.3,1)',
          stagger: 0.1,
          scrollTrigger: { trigger: section, start: 'top 70%' },
        }
      )

      // Body paragraphs sequential fade
      const paras = paraRefs.current.filter(Boolean) as HTMLParagraphElement[]
      gsap.fromTo(paras,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: 'power2.out',
          stagger: 0.15,
          scrollTrigger: { trigger: section, start: 'top 65%' },
        }
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      data-panel="4"
      className="about-split-section"
      style={{
        height:              '100vh',
        display:             'grid',
        gridTemplateColumns: '1fr 1fr',
        background:          '#363231',
        overflow:            'hidden',
        marginTop:           '-2px',
        position:            'relative',
      }}
    >
      {/* Full-width top fade — covers entire section width to blend from Reviews (#302d2c) */}
      <div style={{
        position:      'absolute',
        top:           0,
        left:          0,
        right:         0,
        height:        '220px',
        background:    'linear-gradient(to bottom, #302d2c 0%, rgba(54,50,49,0.55) 45%, transparent 100%)',
        zIndex:        10,
        pointerEvents: 'none',
      }} />

      {/* LEFT — image */}
      <div className="about-img-col" style={{ position: 'relative', overflow: 'hidden' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src="/images/22.png"
          alt=""
          style={{
            width:          '100%',
            height:         '100%',
            objectFit:      'cover',
            objectPosition: 'top center',
          }}
        />

        {/* Photo protection overlay */}
        <div className="img-protect-overlay" style={{ zIndex: 2 }} />

        {/* Top fade handled by section-level overlay above */}

        {/* Left edge blend */}
        <div style={{
          position:   'absolute',
          top:        0,
          left:       0,
          bottom:     0,
          width:      '120px',
          background: 'linear-gradient(to right, #302d2c 0%, transparent 100%)',
          zIndex:     3,
          pointerEvents: 'none',
        }} />

        {/* Right edge blend into content side */}
        <div style={{
          position:   'absolute',
          top:        0,
          right:      0,
          bottom:     0,
          width:      '40%',
          background: 'linear-gradient(to right, transparent 0%, #363231 100%)',
        }} />


        {/* Corner accent top-right */}
        <div style={{
          position:    'absolute',
          top:         '-1px',
          right:       '-1px',
          width:       '60px',
          height:      '60px',
          borderTop:   '0.5px solid var(--teal)',
          borderRight: '0.5px solid var(--teal)',
          opacity:     0.4,
        }} />
      </div>

      {/* RIGHT — content */}
      <div style={{
        padding:        '0 6% 0 6%',
        display:        'flex',
        flexDirection:  'column',
        justifyContent: 'center',
        paddingTop:     0,
      }}>
        {/* Eyebrow */}
        <div ref={eyebrowRef} style={{
          display:      'flex',
          alignItems:   'center',
          gap:          '12px',
          marginBottom: '28px',
          opacity:      0,
        }}>
          <div style={{ width: '32px', height: '1px', background: '#BCAFAF', flexShrink: 0 }} />
          <span style={{
            fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono), monospace)',
            fontSize:      '10px',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color:         '#BCAFAF',
          }}>
            04 — About Aylen
          </span>
        </div>

        {/* Heading */}
        <h2 style={{ margin: 0, lineHeight: 1.1 }}>
          <span style={{ overflow: 'hidden', display: 'block' }}>
            <span ref={line1Ref} style={{
              display:       'block',
              fontFamily:    'var(--font-manrope, sans-serif)',
              fontSize:      'clamp(34px, 4vw, 48px)',
              fontWeight:    700,
              letterSpacing: '-0.06em',
              color:         '#eee9e3',
              transform:     'translateY(105%)',
            }}>
              There&apos;s a person behind the process.
            </span>
          </span>
        </h2>
        <p style={{ overflow: 'hidden', margin: '24px 0 0 0' }}>
          <span ref={line2Ref} style={{
            display:    'block',
            fontFamily: 'var(--font-manrope, sans-serif)',
            fontSize:   'clamp(17px, 1.5vw, 19px)',
            fontWeight: 500,
            color:      '#BEB8B3',
            transform:  'translateY(105%)',
          }}>
            And an entire career behind the protocols.
          </span>
        </p>

        {/* Body copy */}
        <div style={{ marginTop: '32px' }}>
          {[
            "When we work together, you won't get a call center, a ticket number or an app that sends reminders without context. You get me, on every file, every single time.",
            "Call, text or email, whichever works best for you.",
            "I read the contract, I know your file, and I know the people working on it, from the lender to title to the agent on the other side.",
            "Every protocol I use was earned on a real closing.",
          ].map((text, i) => (
            <p
              key={i}
              ref={el => { paraRefs.current[i] = el }}
              style={{
                fontFamily: 'var(--font-manrope, sans-serif)',
                fontSize:   '15px',
                fontWeight: 400,
                lineHeight: 2,
                color:      'rgba(238,233,227,0.65)',
                margin:     i < 3 ? '0 0 20px 0' : '0',
                opacity:    0,
              }}
            >
              {text}
            </p>
          ))}
        </div>

        {/* CTA — READ MY STORY with underline treatment */}
        <div style={{ marginTop: '40px', display: 'inline-block' }}>
          <a
            href="/about"
            className="hp-linkline"
            style={{
              fontFamily:      'var(--font-ibm-plex-mono, var(--font-dm-mono), monospace)',
              fontSize:        '11px',
              letterSpacing:   '0.1em',
              textTransform:   'uppercase',
              color:           '#eee9e3',
              paddingBottom:   '8px',
              borderBottomColor: '#eee9e3',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderBottomColor = '#BEB8B3' }}
            onMouseLeave={e => { e.currentTarget.style.borderBottomColor = '#eee9e3' }}
          >
            READ MY STORY ↗
          </a>
        </div>
      </div>
    </section>
  )
}
