'use client'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

import Cursor      from '@/components/Cursor'
import ProgressBar from '@/components/ProgressBar'
import CinemaNav   from '@/components/CinemaNav'
import SocialBar   from '@/components/SocialBar'
import PanelIndex  from '@/components/PanelIndex'
import Footer      from '@/components/Footer'
import TCIntakeForm from '@/components/TCIntakeForm'
import modalStyles  from '@/components/TCIntakeModal.module.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const BG = ['var(--black)', '#114B4D', '#2a2827', '#363231', '#2a2827', '#302d2c', '#114B4D', '#2a2827', '#363231']

const PILLARS = [
  { title: 'INDUSTRY SPECIFIC',     sub: 'Florida RE only'       },
  { title: 'BUILT FROM EXPERIENCE', sub: '3,000+ transactions'   },
  { title: 'DESIGNED FOR VOLUME',   sub: 'Fit-based only'        },
]

const CRED_STATS = [
  { num: '20',    suffix: '+', label: 'Years in South Florida' },
  { num: '3,000', suffix: '+', label: 'Closings Supported'     },
  { num: '100',   suffix: '%', label: 'Fit-Based Only'         },
]

const WHAT_CARDS = [
  { num: '01', title: 'Coordination by a licensed Florida real estate professional', body: 'Deep contract fluency. Clean execution.' },
  { num: '02', title: 'Deadline + document control',  body: 'Tracking, packaging, and risk flagged early.' },
  { num: '03', title: 'Backend protection',           body: 'Built for agents closing real volume.' },
  { num: '04', title: 'Not a marketplace service',    body: 'Not a low-cost add-on. Fit matters.' },
]

const SCOPE_ITEMS = [
  { num: '01', label: 'Deadline control',    body: "Tracking with proactive reminders." },
  { num: '02', label: 'Document discipline', body: "Collection, compliance packaging and audit-ready files." },
  { num: '03', label: 'Agent communication', body: "Clear status updates so you're never chasing your own file." },
  { num: '04', label: 'Contract to close',   body: "Buyer and seller-side transactions, from executed contract to closing." },
]

// ─── Panel 1 — Hero ───────────────────────────────────────────────────────────
function P1Hero({ onOpen }: { onOpen: () => void }) {
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const line1Ref   = useRef<HTMLSpanElement>(null)
  const body1Ref   = useRef<HTMLParagraphElement>(null)
  const body2Ref   = useRef<HTMLParagraphElement>(null)
  const ctaRef     = useRef<HTMLDivElement>(null)
  const pillarsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const line1 = line1Ref.current
    const fades = [eyebrowRef.current, body1Ref.current, body2Ref.current, ctaRef.current, pillarsRef.current]
    if (!line1 || fades.some(e => !e)) return

    gsap.set(line1, { y: '110%' })
    gsap.set(fades, { opacity: 0, y: 16 })

    gsap.to(line1,              { y: '0%', duration: 0.9, ease: 'cubic-bezier(0.16,1,0.3,1)', delay: 0.2 })
    gsap.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.7, delay: 0.5  })
    gsap.to(body1Ref.current,   { opacity: 1, y: 0, duration: 0.7, delay: 0.95 })
    gsap.to(body2Ref.current,   { opacity: 1, y: 0, duration: 0.7, delay: 1.05 })
    gsap.to(ctaRef.current,     { opacity: 1, y: 0, duration: 0.7, delay: 1.15 })
    gsap.to(pillarsRef.current, { opacity: 1, y: 0, duration: 0.7, delay: 1.25 })
  }, [])

  return (
    <section data-panel="0" style={{ background: 'var(--black)', height: '100vh', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', margin: 0, padding: 0 }}>

      {/* (1) Background — night Miami skyline, full-bleed */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/tc-services-final-hero-bg.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', zIndex: 0, pointerEvents: 'none' }} />

      {/* (2) Overlay — left-heavy gradient, lighter than homepage since bg is already dark.
              Must stay at z-index 1, BELOW the portrait at z-index 2. */}
      <div className="tc-hero-overlay" style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(to right, rgba(30,27,26,0.92) 0%, rgba(30,27,26,0.78) 32%, rgba(30,27,26,0.38) 56%, rgba(30,27,26,0.1) 74%, transparent 90%)', pointerEvents: 'none' }} />

      {/* (3) Portrait cutout — transparent PNG, fully opaque, above the overlay */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/hero-1.png" alt="" className="hero-portrait-right" style={{ position: 'absolute', right: 0, top: 0, height: '100%', width: '55%', objectFit: 'contain', objectPosition: 'bottom right', zIndex: 2 }} />

      {/* Bottom fade — blends section into next panel */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '200px', zIndex: 3, background: 'linear-gradient(to top, #1e1b1a 0%, transparent 100%)', pointerEvents: 'none' }} />

      {/* Right edge fade — portrait side, hide on mobile */}
      <div className="hero-portrait-fade" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '120px', zIndex: 3, background: 'linear-gradient(to right, transparent 0%, #1e1b1a 100%)', pointerEvents: 'none' }} />

      {/* Photo protection overlay */}
      <div className="img-protect-overlay" style={{ zIndex: 4 }} />

      {/* Scroll indicator */}
      <div style={{ position: 'absolute', bottom: '48px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', zIndex: 10 }}>
        <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '9px', letterSpacing: '0.3em', color: 'var(--greige)', textTransform: 'uppercase', opacity: 0.45 }}>Scroll</span>
        <div className="scroll-line" />
      </div>

      {/* Text content */}
      <div className="hero-text-col-mobile" style={{ position: 'relative', zIndex: 10, width: '52%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '80px', paddingBottom: '40px', paddingLeft: '6%' }}>

        {/* Eyebrow */}
        <div ref={eyebrowRef} style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '32px', height: '1px', background: '#bcafaf', flexShrink: 0 }} />
          <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.24em', color: 'var(--greige)', textTransform: 'uppercase' }}>TC Services</span>
        </div>

        {/* Headline */}
        <h1 style={{ margin: '20px 0 0 0', lineHeight: 1 }}>
          <div style={{ overflow: 'hidden' }}>
            <span ref={line1Ref} style={{ display: 'block', fontFamily: 'var(--font-manrope)', fontSize: 'clamp(28px,3.5vw,46px)', fontWeight: 700, color: 'var(--cream)', lineHeight: 1.1, letterSpacing: '-0.03em', paddingBottom: '0.04em' }}>
              <span className="tc-h2-nowrap">South Florida Real Estate</span><br />
              Transaction Coordination
            </span>
          </div>
        </h1>

        {/* Rule removed — eyebrow carries the horizontal accent */}

        {/* Body */}
        <p ref={body1Ref} style={{ fontFamily: 'var(--font-manrope)', fontSize: 'clamp(13px,1.1vw,15px)', fontWeight: 400, lineHeight: 1.75, color: 'rgba(239,235,226,0.82)', maxWidth: '420px', margin: '20px 0 0 0' }}>
          Contract-to-close management for South Florida agents and teams.
        </p>
        <p ref={body2Ref} style={{ fontFamily: 'var(--font-manrope)', fontSize: 'clamp(13px,1.1vw,14px)', fontWeight: 400, lineHeight: 1.75, color: 'rgba(239,235,226,0.65)', maxWidth: '420px', margin: '12px 0 0 0' }}>
          Licensed, high-precision contract-to-close coordination designed to protect your reputation, timelines, and peace of mind under real volume.
        </p>

        {/* CTA row */}
        <div ref={ctaRef} style={{ display: 'flex', alignItems: 'center', gap: '24px', marginTop: '40px', flexWrap: 'wrap' }}>
          <button
            onClick={onOpen}
            className="btn-teal"
            style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.19em', textTransform: 'uppercase', padding: '0 30px', minHeight: '48px', border: 'none', flexShrink: 0, display: 'inline-flex', alignItems: 'center' }}
          >
            REQUEST AVAILABILITY
          </button>
        </div>

        {/* Credibility row */}
        <div ref={pillarsRef} className="tc-hero-note" style={{ marginTop: '26px' }}>
          <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c8c0bc' }}>Florida only</span>
          <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c8c0bc', borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '25px' }}>3,000+ transactions</span>
          <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c8c0bc', borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '25px' }}>Fit-based engagement</span>
        </div>
      </div>

    </section>
  )
}

// ─── Panel 1b — Credibility Strip ────────────────────────────────────────────
function P1bCredibility() {
  const sectionRef = useRef<HTMLElement>(null)
  const statsRef   = useRef<(HTMLDivElement | null)[]>([])

  useGSAP(() => {
    const stats = statsRef.current.filter(Boolean) as HTMLDivElement[]
    gsap.fromTo(stats,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
      }
    )
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} data-panel="1" className="stats-3-col" style={{ background: '#114B4D', height: 'auto', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, margin: 0 }}>

      {CRED_STATS.map((stat, i) => (
        <div
          key={i}
          ref={el => { statsRef.current[i] = el }}
          style={{ textAlign: 'center', padding: '16px 0', borderRight: i < CRED_STATS.length - 1 ? '0.5px solid rgba(239,235,226,0.1)' : 'none', background: 'transparent' }}
        >
          <span style={{ display: 'block', fontFamily: 'var(--font-manrope)', fontSize: 'clamp(22px,2.4vw,32px)', fontWeight: 700, color: 'var(--cream)', lineHeight: 1 }}>
            {stat.num}<span style={{ color: 'rgba(239,235,226,0.55)' }}>{stat.suffix}</span>
          </span>
          <span style={{ display: 'block', fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'rgba(239,235,226,0.5)', marginTop: '8px' }}>{stat.label}</span>
        </div>
      ))}

    </section>
  )
}

// ─── Panel 2 — What This Is ───────────────────────────────────────────────────
function P2WhatThisIs() {
  const sectionRef  = useRef<HTMLElement>(null)
  const eyebrowRef  = useRef<HTMLDivElement>(null)
  const headRef     = useRef<HTMLHeadingElement>(null)
  const bodyRef     = useRef<HTMLParagraphElement>(null)
  const cardsRef    = useRef<(HTMLDivElement | null)[]>([])

  useGSAP(() => {
    gsap.fromTo(
      [eyebrowRef.current, headRef.current, bodyRef.current],
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none reverse' },
      }
    )

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[]
    gsap.fromTo(cards,
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.65, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none reverse' },
      }
    )
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} data-panel="2" style={{ background: '#292727', position: 'relative' }}>
      <div className="tc-section-pad">
      <div style={{ maxWidth: '1220px', margin: '0 auto', padding: '0 6.5%' }}>
        <div className="tc-two-col">

          {/* Left — 0.85fr */}
          <div>
            <div ref={eyebrowRef} style={{ display: 'flex', alignItems: 'center', gap: '13px', marginBottom: '28px' }}>
              <div style={{ width: '32px', height: '1px', background: '#bcafaf', flexShrink: 0 }} />
              <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.23em', color: '#bcafaf', textTransform: 'uppercase' }}>01 / What This Is</span>
            </div>
            <h2 ref={headRef} style={{ fontFamily: 'var(--font-manrope)', fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, color: 'var(--cream)', margin: '0 0 27px 0', lineHeight: 1.12, letterSpacing: '-0.055em' }}>
              <span className="tc-h2-nowrap">High-precision execution</span><br />
              — not &ldquo;help.&rdquo;
            </h2>
            <p ref={bodyRef} style={{ fontFamily: 'var(--font-manrope)', fontSize: '16px', fontWeight: 400, color: '#bcafaf', lineHeight: 1.77, margin: 0, maxWidth: '490px' }}>
              Deep contract fluency, proactive communication and clean documentation — from executed contract through closing.
              <span style={{ display: 'block', marginTop: '12px' }}>Agent negotiations, lender underwriting and title or attorney work remain with their respective professionals.</span>
            </p>
          </div>

          {/* Right — 1.15fr, rule list */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.19)' }}>
            {WHAT_CARDS.map((card, i) => (
              <div
                key={i}
                ref={el => { cardsRef.current[i] = el }}
                style={{
                  display:             'grid',
                  gridTemplateColumns: '38px 1fr',
                  gap:                 '20px',
                  padding:             '26px 0',
                  borderBottom:        '1px solid rgba(255,255,255,0.13)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', color: '#bcafaf' }}>{card.num}</span>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-manrope)', fontSize: '18px', fontWeight: 600, color: 'var(--cream)', margin: '0 0 9px 0', lineHeight: 1.3, letterSpacing: '-0.03em' }}>{card.title}</h3>
                  <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '13px', fontWeight: 400, color: '#bcafaf', lineHeight: 1.77, margin: 0 }}>{card.body}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
      </div>{/* tc-section-pad */}
    </section>
  )
}

const FOR_ITEMS = [
  "You close consistent volume and want an operator — not 'help.'",
  "Deadlines, documentation, and your name matter.",
  "You want fewer fires, fewer surprises, fewer emergencies.",
  "You respect process — systems beat heroics.",
]

const NOT_ITEMS = [
  "You're shopping for the cheapest TC.",
  "You want last-minute saves without a process.",
  "Deadlines are 'flexible suggestions.'",
  "You want chaos absorbed instead of eliminated.",
]

const HOW_ITEMS = [
  "I run the file proactively.",
  "Communication stays documented and professional.",
  "Risks are escalated early.",
  "Everything is verified and logged.",
]

const DONT_ITEMS = [
  "Follow up indefinitely without clear ownership.",
  "Cut corners for speed.",
  "Absorb chaos from ignored deadlines.",
  "Operate in gray areas.",
]

// ─── Panel 3 — Scope ──────────────────────────────────────────────────────────
function P3Scope({ onOpen }: { onOpen: () => void }) {
  const sectionRef  = useRef<HTMLElement>(null)
  const leftRef     = useRef<HTMLDivElement>(null)
  const itemsRef    = useRef<(HTMLDivElement | null)[]>([])
  const noteRef     = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.fromTo(leftRef.current,
      { opacity: 0, x: -40 },
      { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none reverse' },
      }
    )

    const items = itemsRef.current.filter(Boolean) as HTMLDivElement[]
    gsap.fromTo(items,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.65, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none reverse' },
      }
    )

    gsap.fromTo(noteRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.4,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 60%', toggleActions: 'play none none reverse' },
      }
    )
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} data-panel="3" style={{ background: '#363231', position: 'relative' }}>
      {/* Background image — covers top header area */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/scope-tc-services.jpg"
        alt=""
        style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: 'clamp(360px, 44vh, 500px)', width: '100%',
          objectFit: 'cover', objectPosition: 'top center',
          zIndex: 0, pointerEvents: 'none', opacity: 0.31,
        }}
      />
      {/* Directional overlay */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: 'clamp(360px, 44vh, 500px)',
        background: 'linear-gradient(90deg, #252222dd, #25222290)',
        zIndex: 1, pointerEvents: 'none',
      }} />
      {/* Bottom fade into section bg */}
      <div style={{
        position: 'absolute', top: 'calc(clamp(360px, 44vh, 500px) - 140px)',
        left: 0, right: 0, height: '140px',
        background: 'linear-gradient(to bottom, transparent, #363231)',
        zIndex: 2, pointerEvents: 'none',
      }} />

      {/* Wrap */}
      <div style={{ maxWidth: '1220px', margin: '0 auto', padding: '0 6.5%', position: 'relative', zIndex: 5 }}>

        {/* Scope-top: 115px top, 54px bottom */}
        <div ref={leftRef} style={{ paddingTop: '115px', paddingBottom: '54px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '13px', marginBottom: '28px' }}>
            <div style={{ width: '32px', height: '1px', background: '#bcafaf', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.23em', color: '#bcafaf', textTransform: 'uppercase' }}>02 / Scope</span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-manrope)', fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, color: 'var(--cream)', margin: '0 0 27px 0', lineHeight: 1.12, letterSpacing: '-0.055em' }}>
            The outcome is a quiet closing.
          </h2>
          <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '15px', fontWeight: 400, color: '#bcafaf', lineHeight: 1.77, margin: '0 0 28px 0', maxWidth: '600px' }}>
            You&apos;re hiring control of deadlines, documentation and clear communication — handled like it matters.
          </p>
          <button
            onClick={onOpen}
            className="btn-teal"
            style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.19em', textTransform: 'uppercase', padding: '0 30px', minHeight: '48px', border: 'none' }}
          >
            Request Availability
          </button>
        </div>

        {/* 4-col card grid */}
        <div className="tc-cards4">
          {SCOPE_ITEMS.map((item, i) => (
            <div
              key={i}
              ref={el => { itemsRef.current[i] = el }}
              style={{ padding: '26px', background: '#32302f' }}
            >
              <div style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.13em', textTransform: 'uppercase', color: '#bcafaf' }}>
                {item.num} / {item.label}
              </div>
              <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '13px', fontWeight: 400, color: '#bcafaf', lineHeight: 1.77, margin: '13px 0 0' }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {/* Pullquote */}
        <div ref={noteRef} style={{ borderLeft: '2px solid #bcafaf', paddingLeft: '22px', marginTop: '28px', maxWidth: '560px' }}>
          <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '17px', fontWeight: 400, color: 'var(--cream)', lineHeight: 1.65, margin: 0 }}>
            &ldquo;This is designed to reduce fires — not absorb them.<br /><span style={{ display: 'inline-block', marginTop: '10px' }}>Prevention is the product.&rdquo;</span>
          </p>
        </div>

        {/* Bottom spacer */}
        <div style={{ height: '90px' }} />

      </div>
    </section>
  )
}

// ─── Panel 4 — Service Area ───────────────────────────────────────────────────
function P3bServiceArea() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.fromTo(contentRef.current,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none reverse' },
      }
    )
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} data-panel="4" style={{ background: '#292727', position: 'relative' }}>
      <div className="tc-section-pad">
        <div ref={contentRef} style={{ maxWidth: '1220px', margin: '0 auto', padding: '0 6.5%' }}>

          <div style={{ display: 'flex', alignItems: 'center', gap: '13px', marginBottom: '28px' }}>
            <div style={{ width: '32px', height: '1px', background: '#bcafaf', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.23em', color: '#bcafaf', textTransform: 'uppercase' }}>03 / Where</span>
          </div>

          <h2 style={{ fontFamily: 'var(--font-manrope)', fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, color: 'var(--cream)', margin: '0 0 27px 0', lineHeight: 1.12, letterSpacing: '-0.055em' }}>
            Licensed throughout Florida.
          </h2>

          <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '16px', fontWeight: 400, color: '#bcafaf', lineHeight: 1.77, margin: 0, maxWidth: '600px' }}>
            I&apos;m licensed to work throughout Florida. Most of my clients are in Miami-Dade, Broward and Palm Beach counties, but my service is remote, so I&apos;m not restricted to a particular location or office.
          </p>

        </div>
      </div>
    </section>
  )
}

// ─── Panel 5 — Operating Map ──────────────────────────────────────────────────
const MILESTONES = [
  { num: '01', title: 'Effective Date',   body: 'Anchor the timeline to the executed agreement.'              },
  { num: '02', title: 'Escrow',           body: 'Monitor deposit requirements and dates.'                     },
  { num: '03', title: 'Loan Application', body: 'Track the application milestone when financing applies.'     },
  { num: '04', title: 'Inspections',      body: 'Track the contractual inspection window.'                    },
  { num: '05', title: 'HOA Application',  body: 'Monitor association application requirements where applicable.' },
  { num: '06', title: 'Appraisal',        body: 'Track valuation progress when applicable.'                   },
  { num: '07', title: 'Title',            body: 'Follow title and closing-party requests.'                    },
  { num: '08', title: 'Loan Approval',    body: 'Monitor financing approval and contract deadlines.'          },
  { num: '09', title: 'Survey',           body: 'Track survey delivery or related requests.'                  },
  { num: '10', title: 'Clear to Close',   body: 'Monitor lender readiness for closing.'                      },
  { num: '11', title: 'Walkthrough',      body: 'Track final walkthrough scheduling and readiness.'           },
  { num: '12', title: 'Closing',          body: 'Confirm final coordination and file completion.'             },
]

function POperatingMap() {
  const sectionRef = useRef<HTMLElement>(null)
  const headRef    = useRef<HTMLDivElement>(null)
  const itemsRef   = useRef<(HTMLDivElement | null)[]>([])

  useGSAP(() => {
    gsap.fromTo(headRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none reverse' },
      }
    )

    const items = itemsRef.current.filter(Boolean) as HTMLDivElement[]
    gsap.fromTo(items,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 60%', toggleActions: 'play none none reverse' },
      }
    )
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} data-panel="5" style={{ background: '#EFE8E2', color: '#363231', position: 'relative' }}>
      <div style={{ paddingTop: '116px', paddingBottom: '108px' }}>
        <div style={{ maxWidth: '1220px', margin: '0 auto', padding: '0 6.5%' }}>

          {/* Eyebrow — cognac */}
          <div ref={headRef} style={{ display: 'flex', alignItems: 'center', gap: '13px', marginBottom: '28px' }}>
            <div style={{ width: '32px', height: '1px', background: '#8B5E3C', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.23em', color: '#8B5E3C', textTransform: 'uppercase' }}>04 / The Operating Map</span>
          </div>

          {/* Protocol intro: h2 left, empty right */}
          <div className="tc-protocol-intro">
            <div>
              <h2 style={{ fontFamily: 'var(--font-manrope)', fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, color: '#363231', margin: 0, lineHeight: 1.12, letterSpacing: '-0.055em' }}>
                One contract.<br />Twelve protocols.<br /><span style={{ color: '#8B5E3C' }}>No guessing.</span>
              </h2>
            </div>
            <div />
          </div>

          {/* 3-col milestone border grid */}
          <div className="tc-mile-grid">
            {MILESTONES.map((m, i) => (
              <div key={i} ref={el => { itemsRef.current[i] = el }} className="tc-mile">
                <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '11px', fontWeight: 500, color: '#8B5E3C', flexShrink: 0, lineHeight: 1 }}>{m.num}</span>
                <div>
                  <strong style={{ display: 'block', fontFamily: 'var(--font-manrope)', fontSize: '16px', fontWeight: 600, letterSpacing: '-0.02em', color: '#363231', lineHeight: 1.2 }}>{m.title}</strong>
                  <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '12px', lineHeight: 1.6, color: '#665f5b', margin: '9px 0 0' }}>{m.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Explanatory paragraphs */}
          <div className="tc-protocol-explanation">
            <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '15px', lineHeight: 1.75, color: '#665f5b', margin: '0 0 14px' }}>
              Every transaction has its own complications. My contract-to-close operating map gives the process a consistent sequence, so the right deadlines, documents and people stay visible.
            </p>
            <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '13px', lineHeight: 1.75, color: '#77706b', margin: 0 }}>
              This is a typical milestone sequence, not twelve identical tasks on every file. Cash deals, condos, HOA properties and financing terms change what applies. A working protocol refined over thousands of closings. The full operating method is a separate story — and potentially a future teaching framework.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

// ─── Panel 6 — Fit Matters ────────────────────────────────────────────────────
function P4FitMatters() {
  const sectionRef  = useRef<HTMLElement>(null)
  const leftRef     = useRef<HTMLDivElement>(null)
  const forItemsRef = useRef<(HTMLDivElement | null)[]>([])
  const notItemsRef = useRef<(HTMLDivElement | null)[]>([])

  useGSAP(() => {
    gsap.fromTo(leftRef.current,
      { opacity: 0, x: -40 },
      { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none reverse' },
      }
    )

    const allItems = [...forItemsRef.current, ...notItemsRef.current].filter(Boolean) as HTMLDivElement[]
    gsap.fromTo(allItems,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 60%', toggleActions: 'play none none reverse' },
      }
    )
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} data-panel="6" style={{ position: 'relative' }}>

      {/* Background image — protected, do not modify */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/clausevault-bg-71.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', zIndex: 0, filter: 'brightness(0.25) saturate(0.6)' }} />

      {/* Teal overlay */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'rgba(17,75,77,0.85)' }} />

      {/* Content */}
      <div className="tc-section-pad" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: '1220px', margin: '0 auto', padding: '0 6.5%' }}>

          {/* Eyebrow */}
          <div ref={leftRef} style={{ display: 'flex', alignItems: 'center', gap: '13px', marginBottom: '28px' }}>
            <div style={{ width: '32px', height: '1px', background: '#bcafaf', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.23em', color: '#bcafaf', textTransform: 'uppercase' }}>05 / Fit Matters</span>
          </div>

          <h2 style={{ fontFamily: 'var(--font-manrope)', fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, color: 'var(--cream)', lineHeight: 1.12, margin: '0 0 24px 0', letterSpacing: '-0.055em' }}>
            This isn&apos;t for everyone — on purpose.
          </h2>

          <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '15px', fontWeight: 400, color: '#bcafaf', lineHeight: 1.77, margin: 0 }}>
            This works best when expectations, communication, and responsibility are clear.
          </p>

          {/* Pullquote — iron border */}
          <div style={{ borderLeft: '2px solid #bcafaf', paddingLeft: '22px', marginTop: '28px', maxWidth: '560px' }}>
            <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '17px', fontWeight: 400, color: 'var(--cream)', lineHeight: 1.65, margin: 0 }}>
              &ldquo;If the first list felt like relief — and the second made you uncomfortable — we&apos;re probably a fit.&rdquo;
            </p>
          </div>

          {/* Fit grid — 2 equal cols, 22px gap */}
          <div className="fit-grid-responsive" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '22px', marginTop: '40px' }}>

            {/* This is for you if */}
            <div ref={el => { forItemsRef.current[0] = el }} style={{ padding: '33px', background: '#ffffff0b', border: '1px solid #ffffff20' }}>
              <div style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#bcafaf', marginBottom: '0' }}>
                This is for you if
              </div>
              <ol style={{ listStyle: 'decimal', listStylePosition: 'outside', paddingLeft: '23px', margin: '15px 0 0' }}>
                {FOR_ITEMS.map((text, i) => (
                  <li key={i} style={{ fontFamily: 'var(--font-manrope)', fontSize: '14px', fontWeight: 500, color: 'var(--cream)', lineHeight: 1.55, padding: '19px 0', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
                    {text}
                  </li>
                ))}
              </ol>
            </div>

            {/* This is not for you if */}
            <div ref={el => { notItemsRef.current[0] = el }} style={{ padding: '33px', background: '#ffffff0b', border: '1px solid #ffffff20' }}>
              <div style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#bcafaf', marginBottom: '0' }}>
                This is not for you if
              </div>
              <ol style={{ listStyle: 'decimal', listStylePosition: 'outside', paddingLeft: '23px', margin: '15px 0 0' }}>
                {NOT_ITEMS.map((text, i) => (
                  <li key={i} style={{ fontFamily: 'var(--font-manrope)', fontSize: '14px', fontWeight: 500, color: 'var(--cream)', lineHeight: 1.55, padding: '19px 0', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
                    {text}
                  </li>
                ))}
              </ol>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

// ─── Panel 6 — Rules ─────────────────────────────────────────────────────────
function P5Rules() {
  const rulesRef        = useRef<HTMLElement>(null)
  const rulesContentRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.fromTo(rulesContentRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: rulesRef.current, start: 'top 65%', toggleActions: 'play none none reverse' },
      }
    )
  }, { scope: rulesRef })

  return (
    <section ref={rulesRef} data-panel="7" style={{ background: '#292727', position: 'relative' }}>
      <div className="tc-section-pad">
        <div ref={rulesContentRef} style={{ maxWidth: '1220px', margin: '0 auto', padding: '0 6.5%' }}>

          {/* Eyebrow */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '13px', marginBottom: '28px' }}>
            <div style={{ width: '32px', height: '1px', background: '#bcafaf', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.23em', color: '#bcafaf', textTransform: 'uppercase' }}>06 / Rules + Capacity</span>
          </div>

          <h2 style={{ fontFamily: 'var(--font-manrope)', fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, color: 'var(--cream)', margin: 0, lineHeight: 1.12, letterSpacing: '-0.055em' }}>
            Structure is the advantage.
          </h2>

          {/* 2-col rules grid */}
          <div className="tc-rules-grid">

            {/* How I Work */}
            <div>
              <div style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#bcafaf', marginBottom: '18px' }}>How I Work</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {HOW_ITEMS.map((item, i) => (
                  <li key={i} style={{ display: 'flex', gap: '10px', fontFamily: 'var(--font-manrope)', fontSize: '15px', fontWeight: 400, color: '#d5cfca', lineHeight: 1.6, padding: '9px 0' }}>
                    <span style={{ color: '#bcafaf', flexShrink: 0 }}>—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What I Don't Do */}
            <div>
              <div style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#bcafaf', marginBottom: '18px' }}>What I Don&apos;t Do</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {DONT_ITEMS.map((item, i) => (
                  <li key={i} style={{ display: 'flex', gap: '10px', fontFamily: 'var(--font-manrope)', fontSize: '15px', fontWeight: 400, color: '#d5cfca', lineHeight: 1.6, padding: '9px 0' }}>
                    <span style={{ color: '#bcafaf', flexShrink: 0 }}>—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Capacity footnote */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.16)', marginTop: '35px', paddingTop: '22px' }}>
            <div style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#bcafaf', marginBottom: '14px' }}>Capacity</div>
            <div className="tc-capacity-text">
              <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '16px', fontWeight: 400, color: '#bcafaf', lineHeight: 1.77, margin: 0 }}>
                I cap active files to protect quality, speed, and accuracy. New clients are accepted by timing + fit. When capacity is full, inquiries are waitlisted — not rushed.
              </p>
              <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '12px', fontWeight: 400, color: 'rgba(239,235,226,0.4)', lineHeight: 1.8, margin: '20px 0 0 0' }}>
                Operating hours: Monday through Friday, 9:00 a.m. to 5:30 p.m. Eastern. Weekends and federal holidays observed.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

// ─── Panel 8 — FAQ ───────────────────────────────────────────────────────────
const FAQ_ITEMS = [
  {
    q: 'What does a real estate transaction coordinator actually do?',
    a: "A real estate transaction coordinator manages the administrative contract-to-close process after a contract is executed: critical dates, document organization, written follow-up and communication with the parties involved. I don\u2019t replace your role as the agent. I keep the process moving behind it.",
  },
  {
    q: 'How much does a transaction coordinator cost in South Florida?',
    a: "My contract-to-close coordination starts at $595 for transactions under $500,000, with tiered pricing based on sale price and a $200 dual-side add-on. The complete current rate card is displayed in the new-client intake form. My pricing reflects a direct, licensed, fit-based service rather than a one-size-fits-all marketplace fee.",
  },
  {
    q: 'Are you a licensed Florida real estate professional?',
    a: "Yes. I am a Florida-licensed real estate professional with more than 20 years in South Florida real estate and more than 3,000 closings supported. My transaction coordination work is defined by the agreed service scope; your agency relationship with your client stays yours.",
  },
  {
    q: 'Do you provide transaction coordination throughout Florida?',
    a: "I\u2019m licensed to work throughout Florida. Most of my clients are in Miami-Dade, Broward and Palm Beach counties, but my service is remote, so I\u2019m not restricted to a particular location or office.",
  },
  {
    q: 'When should I bring you into a transaction?',
    a: "Once you\u2019re accepted as a client and have completed onboarding, loop me in when the contract is fully executed and all relevant documents are delivered. During onboarding, you\u2019ll receive a welcome package with clear instructions on how we work together and how to submit each new file.",
  },
  {
    q: "What\u2019s the difference between hiring a transaction coordinator and a real estate assistant?",
    a: "A real estate assistant may cover a wide range of daily administrative tasks. I\u2019m a licensed real estate professional and independent contractor providing specialized, on-demand contract-to-close coordination. My focus is on deadlines, documents, follow-up and accountability, not general administrative assistance.",
  },
  {
    q: 'How do you support contract negotiations and changes?',
    a: "I support the negotiation process with the appropriate paperwork, including preparing and tracking addenda that document agreed changes. The agent remains responsible for negotiating terms, client decisions and all verbal communication. I help ensure the resulting paperwork is accurate, executed and organized.",
  },
  {
    q: 'How do we get started, and do you accept every new client?',
    a: "Start with the new-client intake. I review your transaction volume, working style and service fit, then schedule a discovery call when appropriate. Onboarding comes before your first file. I limit active capacity, so inquiries may be waitlisted rather than rushed.",
  },
]

function P6FAQ() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.fromTo(contentRef.current,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none reverse' },
      }
    )
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} data-panel="8" style={{ background: '#EFE8E2', position: 'relative' }}>
      <div className="tc-section-pad">
        <div ref={contentRef} style={{ maxWidth: '820px', margin: '0 auto', padding: '0 6.5%' }}>

          {/* Eyebrow */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '13px', marginBottom: '28px' }}>
            <div style={{ width: '32px', height: '1px', background: '#8B5E3C', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.23em', color: '#8B5E3C', textTransform: 'uppercase' }}>07 / Questions Agents Ask</span>
          </div>

          {/* H2 — two lines, second line in cognac */}
          <h2 style={{ fontFamily: 'var(--font-manrope)', fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, color: '#363231', margin: '0 0 24px 0', lineHeight: 1.12, letterSpacing: '-0.055em' }}>
            Frequently asked questions.<br />
            <span style={{ color: '#8B5E3C' }}>Actually answered.</span>
          </h2>

          {/* Intro paragraph */}
          <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '15px', fontWeight: 400, color: '#665f5b', lineHeight: 1.77, margin: '0 0 32px 0', maxWidth: '680px' }}>
            Practical answers about Florida transaction coordination, the scope of my work and how my process differs from general administrative help.
          </p>

          {/* Accordion */}
          {FAQ_ITEMS.map((item, i) => (
            <details
              key={i}
              style={{
                borderBottom: '1px solid #c8bfbb',
                padding:      '23px 0',
                ...(i === 0 ? { borderTop: '1px solid #c8bfbb' } : {}),
              }}
            >
              <summary style={{
                display:        'flex',
                justifyContent: 'space-between',
                alignItems:     'flex-start',
                gap:            '18px',
                cursor:         'pointer',
                listStyle:      'none',
              }}>
                <span style={{
                  fontFamily: 'var(--font-manrope)',
                  fontSize:   '17px',
                  fontWeight: 600,
                  color:      '#363231',
                  lineHeight: 1.3,
                }}>
                  {item.q}
                </span>
                <span className="faq-icon faq-icon--ivory" style={{ flexShrink: 0, lineHeight: 1, marginTop: '2px' }} />
              </summary>
              <p style={{
                fontFamily: 'var(--font-manrope)',
                fontSize:   '15px',
                fontWeight: 400,
                color:      '#665f5b',
                lineHeight: 1.77,
                margin:     0,
                padding:    '17px 25px 0 0',
              }}>
                {item.a}
              </p>
            </details>
          ))}

        </div>
      </div>
    </section>
  )
}

// ─── Field Notes Reading ──────────────────────────────────────────────────────
type ArticlePreview = { slug: string; section: string; title: string }

const FIELD_NOTES_FALLBACK: ArticlePreview[] = [
  { section: 'Communication', title: '"We\'re Looking Good" Is Not a Status Update',              slug: 'were-looking-good-is-not-a-status-update' },
  { section: 'Operations',    title: 'Hiring an Assistant Doesn\'t Automatically Give You Your Time Back', slug: 'hiring-an-assistant' },
  { section: 'Clients',       title: 'The Most Expensive Client Is Sometimes the One You\'re Afraid to Lose', slug: 'the-most-expensive-client' },
]

function PFieldNotesReading() {
  const [articles, setArticles] = useState<ArticlePreview[]>(FIELD_NOTES_FALLBACK)

  useEffect(() => {
    fetch('/api/field-notes-preview')
      .then(r => r.ok ? r.json() : null)
      .then((data: ArticlePreview[] | null) => { if (data?.length) setArticles(data) })
      .catch(() => { /* keep fallback */ })
  }, [])

  return (
    <section style={{ background: '#292727', position: 'relative' }}>
      <div className="tc-section-pad">
        <div style={{ maxWidth: '1220px', margin: '0 auto', padding: '0 6.5%' }}>

          {/* Eyebrow */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '13px', marginBottom: '28px' }}>
            <div style={{ width: '32px', height: '1px', background: '#bcafaf', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.23em', color: '#bcafaf', textTransform: 'uppercase' }}>08 / From Field Notes</span>
          </div>

          {/* Heading row — h2 left, links right */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px' }}>
            <h2 style={{ fontFamily: 'var(--font-manrope)', fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, color: 'var(--cream)', margin: 0, lineHeight: 1.12, letterSpacing: '-0.055em' }}>
              From the trenches.
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', flexShrink: 0 }}>
              <a
                href="/field-notes"
                style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#bcafaf', textDecoration: 'none', whiteSpace: 'nowrap', transition: 'color 0.18s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--cream)')}
                onMouseLeave={e => (e.currentTarget.style.color = '#bcafaf')}
              >
                All Articles →
              </a>
              <a
                href="/field-notes"
                style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#bcafaf', textDecoration: 'none', whiteSpace: 'nowrap', transition: 'color 0.18s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--cream)')}
                onMouseLeave={e => (e.currentTarget.style.color = '#bcafaf')}
              >
                Field Notes →
              </a>
            </div>
          </div>

          {/* 3-col article grid — left border separators */}
          <div className="tc-articles-grid">
            {articles.map((article, i) => (
              <a
                key={article.slug}
                href={`/field-notes/${article.slug}`}
                style={{
                  display:        'block',
                  padding:        '27px 24px',
                  borderLeft:     i === 0 ? 'none' : '1px solid rgba(255,255,255,0.14)',
                  textDecoration: 'none',
                }}
              >
                <div style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#bcafaf' }}>
                  {article.section}
                </div>
                <h3 style={{ fontFamily: 'var(--font-manrope)', fontSize: '17px', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.35, margin: '18px 0 0', letterSpacing: '-0.02em' }}>
                  {article.title}
                </h3>
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

// ─── Final CTA ────────────────────────────────────────────────────────────────
function P6CTA({ onOpen }: { onOpen: () => void }) {
  const ctaSectionRef = useRef<HTMLElement>(null)
  const ctaRef        = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.fromTo(ctaRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out',
        scrollTrigger: { trigger: ctaSectionRef.current, start: 'top 65%', toggleActions: 'play none none reverse' },
      }
    )
  }, { scope: ctaSectionRef })

  return (
    <section ref={ctaSectionRef} style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background photograph — protected, do not modify */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/clausevault-bg-71.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', filter: 'brightness(0.35) saturate(0.7)', zIndex: 0 }} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(to bottom, rgba(42,40,39,0.4) 0%, rgba(42,40,39,0.75) 100%)' }} />

      {/* Content */}
      <div style={{ paddingTop: '125px', paddingBottom: '125px', position: 'relative', zIndex: 2 }}>
        <div ref={ctaRef} style={{ maxWidth: '750px', margin: '0 auto', padding: '0 6.5%', textAlign: 'center' }}>

          {/* Eyebrow — centered */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '13px', marginBottom: '23px' }}>
            <div style={{ width: '32px', height: '1px', background: '#bcafaf', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.23em', color: '#bcafaf', textTransform: 'uppercase' }}>09 / Next Step</span>
            <div style={{ width: '32px', height: '1px', background: '#bcafaf', flexShrink: 0 }} />
          </div>

          <h2 style={{ fontFamily: 'var(--font-manrope)', fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, color: 'var(--cream)', margin: '0 0 23px 0', lineHeight: 1.12, letterSpacing: '-0.055em' }}>
            If you read this and nodded, let&apos;s find out if we&apos;re a fit.
          </h2>

          <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '15px', fontWeight: 400, color: '#bcafaf', lineHeight: 1.77, margin: '0 auto 28px', maxWidth: '520px' }}>
            Tell me about your monthly volume, market, transaction types and ideal start timeframe. I&apos;ll confirm fit quickly — and respect everyone&apos;s time.
          </p>

          <button
            onClick={onOpen}
            className="btn-inverted"
            style={{ fontFamily: 'var(--font-ibm-plex-mono)', fontSize: '10px', letterSpacing: '0.19em', textTransform: 'uppercase', padding: '0 30px', minHeight: '48px', border: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            Request Availability →
          </button>

        </div>
      </div>
    </section>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function TCServicesPage() {
  const [activePanel, setActivePanel] = useState(0)
  const activePanelRef                = useRef(0)
  const panelEls                      = useRef<(HTMLElement | null)[]>([])
  const [modalOpen, setModalOpen]     = useState(false)
  const [mounted, setMounted]         = useState(false)
  const lastFocusRef                  = useRef<HTMLElement | null>(null)
  const modalCloseRef                 = useRef<HTMLButtonElement>(null)

  function openModal() {
    lastFocusRef.current = document.activeElement as HTMLElement
    setModalOpen(true)
  }

  useEffect(() => setMounted(true), [])
  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [modalOpen])
  useEffect(() => {
    if (!modalOpen) return
    const handle = (e: KeyboardEvent) => { if (e.key === 'Escape') setModalOpen(false) }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [modalOpen])

  // Focus close button on open; restore focus to trigger element on close.
  useEffect(() => {
    if (modalOpen) {
      modalCloseRef.current?.focus()
    } else {
      lastFocusRef.current?.focus()
      lastFocusRef.current = null
    }
  }, [modalOpen])

  // Tab / Shift+Tab focus trap while modal is open.
  useEffect(() => {
    if (!modalOpen) return
    const trapFocus = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const panel = document.querySelector<HTMLElement>('[role="dialog"]')
      if (!panel) return
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), ' +
          'select:not([disabled]), textarea:not([disabled]), ' +
          '[tabindex]:not([tabindex="-1"])'
        )
      ).filter(el => el.offsetParent !== null)
      if (focusable.length === 0) return
      const first = focusable[0]
      const last  = focusable[focusable.length - 1]
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus() }
      } else {
        if (document.activeElement === last)  { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', trapFocus)
    return () => window.removeEventListener('keydown', trapFocus)
  }, [modalOpen])

  useEffect(() => {
    document.documentElement.classList.add('cinema')
    return () => document.documentElement.classList.remove('cinema')
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      const nodes = document.querySelectorAll('[data-panel]')
      const kills: ScrollTrigger[] = []

      nodes.forEach((node, i) => {
        panelEls.current[i] = node as HTMLElement
        const st = ScrollTrigger.create({
          trigger: node,
          start:   'top 50%',
          end:     'bottom 50%',
          onEnter: () => {
            activePanelRef.current = i
            setActivePanel(i)
            gsap.to('html', { backgroundColor: BG[i], duration: 0.6, ease: 'power2.out' })
          },
          onEnterBack: () => {
            activePanelRef.current = i
            setActivePanel(i)
            gsap.to('html', { backgroundColor: BG[i], duration: 0.6, ease: 'power2.out' })
          },
        })
        kills.push(st)
      })

      ScrollTrigger.refresh()
      return () => kills.forEach(k => k.kill())
    }, 150)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        const next = Math.min(activePanelRef.current + 1, 8)
        panelEls.current[next]?.scrollIntoView({ behavior: 'smooth' })
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        const prev = Math.max(activePanelRef.current - 1, 0)
        panelEls.current[prev]?.scrollIntoView({ behavior: 'smooth' })
      }
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [])

  return (
    <>
      <Cursor />
      <ProgressBar />
      <CinemaNav />
      <SocialBar />
      <PanelIndex activePanel={activePanel} panelEls={panelEls.current} total={9} />

      <main style={{ margin: 0, padding: 0, display: 'block', gap: 0 }}>
        <P1Hero onOpen={openModal} />
        <P1bCredibility />
        <div className="border-t border-white/[0.06] mx-16" />
        <P2WhatThisIs />
        <div className="border-t border-white/[0.06] mx-16" />
        <P3Scope onOpen={openModal} />
        <P3bServiceArea />
        <POperatingMap />
        <P4FitMatters />
        <P5Rules />
        <P6FAQ />
        <PFieldNotesReading />
        <P6CTA onOpen={openModal} />
      </main>
      <Footer />

      {mounted && modalOpen && createPortal(
        <div
          className={modalStyles.overlay}
          onClick={e => { if (e.target === e.currentTarget) setModalOpen(false) }}
        >
          <div className={modalStyles.panel} role="dialog" aria-modal="true" aria-label="TC Intake Form">
            <button
              ref={modalCloseRef}
              type="button"
              onClick={() => setModalOpen(false)}
              className={modalStyles.closeBtn}
              aria-label="Close"
            >
              ×
            </button>
            <div className={modalStyles.panelInner}>
              <TCIntakeForm />
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  )
}
