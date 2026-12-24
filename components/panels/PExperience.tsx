'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function PExperience() {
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
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.1,
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      id="experience"
      data-panel="2"
      style={{ background: '#eee9e3', color: '#241e28' }}
      className="hp-section-pad"
    >
      <div className="hp-container hp-grid-experience">

        {/* Left column — eyebrow + rule */}
        <div ref={leftRef} style={{ opacity: 0 }}>
          <p className="hp-eyebrow" style={{ color: '#8B5E3C' }}>
            02 — THE EXPERIENCE
          </p>
          <div style={{ height: '1px', width: '64px', background: '#8B5E3C', marginTop: '32px' }} />
        </div>

        {/* Right column — heading + body + linkline */}
        <div ref={rightRef} style={{ opacity: 0 }}>
          <h2 className="hp-heading" style={{ color: '#241e28' }}>
            I&apos;ve sat in almost every chair.
          </h2>
          <p className="hp-body" style={{ color: '#625964', marginTop: '36px' }}>
            From Lending, underwriting, title, compliance, sales and operations, my work has always centered
            on making complicated processes function better. So when your file gets stuck, I usually know
            where, why and who to call.
          </p>
          <div style={{ marginTop: '32px', display: 'inline-block' }}>
            <a
              href="/about"
              className="hp-linkline"
              style={{ color: '#241e28', paddingBottom: '8px', borderBottomColor: '#241e28' }}
              onMouseEnter={e => { e.currentTarget.style.borderBottomColor = '#6B6460' }}
              onMouseLeave={e => { e.currentTarget.style.borderBottomColor = '#241e28' }}
            >
              MORE ABOUT MY EXPERIENCE ↗
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
