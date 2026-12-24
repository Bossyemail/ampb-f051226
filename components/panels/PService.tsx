'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function PService() {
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
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
      gsap.fromTo(rightRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.15,
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      id="service"
      data-panel="1"
      style={{ background: '#151219' }}
      className="hp-section-pad"
    >
      <div className="hp-container hp-grid-2">

        {/* Left column */}
        <div ref={leftRef} style={{ opacity: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
            <div style={{ width: '32px', height: '1px', background: '#BCAFAF', flexShrink: 0 }} />
            <span className="hp-eyebrow" style={{ color: '#BCAFAF' }}>01 — THE SERVICE</span>
          </div>
          <h2 className="hp-heading" style={{ color: '#f4f0eb' }}>
            The contract is signed. Now the real work starts.
          </h2>
          <p className="hp-subhead" style={{ color: '#BEB8B3', marginTop: '24px' }}>
            And you don&apos;t have to be the one doing it.
          </p>
        </div>

        {/* Right column */}
        <div ref={rightRef} style={{ paddingTop: '12px', opacity: 0 }}>
          <p className="hp-body" style={{ color: '#BEB8B3' }}>
            From executed contract to closing day, I track every deadline, keep the paperwork in order,
            and keep the lender, title and the other side updated, so nothing slips while you&apos;re busy selling.
          </p>
          <p className="hp-body" style={{ color: '#BEB8B3', marginTop: '24px' }}>
            Your client relationship stays yours. I support the process behind it.
          </p>
          <div style={{ marginTop: '36px', marginBottom: '60px', display: 'inline-block' }}>
            <a
              href="/tc-services"
              className="hp-linkline"
              style={{ color: '#f4f0eb', paddingBottom: '8px', borderBottomColor: '#eee9e3' }}
              onMouseEnter={e => { e.currentTarget.style.borderBottomColor = '#BEB8B3' }}
              onMouseLeave={e => { e.currentTarget.style.borderBottomColor = '#eee9e3' }}
            >
              SEE HOW THE TC SERVICE WORKS ↗
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
