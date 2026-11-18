'use client'
import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const VIDEOS = [
  '/videos/hero-bg-06.mp4',
  '/videos/hero-bg-07.mp4',
  '/videos/hero-bg-08.mp4',
  '/videos/hero-bg-09.mp4',
  '/videos/hero-bg-10.mp4',
]

const CYCLE_MS  = 7000
const FADE_SECS = 0.8

export default function P1Intro() {
  const sectionRef = useRef<HTMLElement>(null)
  const eyebrowRef = useRef<HTMLParagraphElement>(null)
  const line1Ref   = useRef<HTMLSpanElement>(null)
  const line2Ref   = useRef<HTMLSpanElement>(null)
  const bodyRef    = useRef<HTMLDivElement>(null)

  // Two video elements for seamless crossfade
  const videoRefA  = useRef<HTMLVideoElement>(null)
  const videoRefB  = useRef<HTMLVideoElement>(null)
  const activeSlot = useRef<0 | 1>(0)
  const vidIdx     = useRef(0)

  const [reducedMotion, setReducedMotion] = useState(false)
  const reducedMotionRef = useRef(false)

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq     = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = (e: MediaQueryList | MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches
      setReducedMotion(e.matches)
    }
    update(mq)
    mq.addEventListener('change', update as (e: MediaQueryListEvent) => void)
    return () => mq.removeEventListener('change', update as (e: MediaQueryListEvent) => void)
  }, [])

  // Pause/resume on reducedMotion toggle
  useEffect(() => {
    const active = activeSlot.current === 0 ? videoRefA.current : videoRefB.current
    if (!active) return
    if (reducedMotion) active.pause()
    else active.play().catch(() => {})
  }, [reducedMotion])

  // Text entrance animation
  useEffect(() => {
    const line1   = line1Ref.current
    const line2   = line2Ref.current
    const eyebrow = eyebrowRef.current
    const body    = bodyRef.current
    if (!line1 || !line2 || !eyebrow || !body) return

    gsap.set([line1, line2], { y: '110%' })
    gsap.set([eyebrow, body], { opacity: 0 })

    gsap.to([line1, line2], {
      y: '0%', duration: 0.9, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', stagger: 0.06, delay: 0.2,
    })
    gsap.to(eyebrow, { opacity: 1, duration: 0.7, delay: 0.6 })
    gsap.to(body,    { opacity: 1, duration: 0.7, delay: 0.9 })
  }, [])

  // Video cycling — crossfade every CYCLE_MS
  useEffect(() => {
    const elA = videoRefA.current
    const elB = videoRefB.current
    if (!elA || !elB) return

    gsap.set(elA, { opacity: 1 })
    gsap.set(elB, { opacity: 0 })
    activeSlot.current = 0
    vidIdx.current     = 0

    elA.src = VIDEOS[0]
    elA.load()
    if (!reducedMotionRef.current) elA.play().catch(() => {})

    const advance = () => {
      if (reducedMotionRef.current) return
      const nextIdx  = (vidIdx.current + 1) % VIDEOS.length
      const nextSlot = activeSlot.current === 0 ? 1 : 0
      const showEl   = nextSlot === 0 ? elA : elB
      const hideEl   = activeSlot.current === 0 ? elA : elB

      showEl.src = VIDEOS[nextIdx]
      showEl.load()
      showEl.play().catch(() => {})

      gsap.to(hideEl, { opacity: 0, duration: FADE_SECS, ease: 'power2.inOut' })
      gsap.to(showEl, { opacity: 1, duration: FADE_SECS, ease: 'power2.inOut' })

      vidIdx.current     = nextIdx
      activeSlot.current = nextSlot as 0 | 1
    }

    const timer = setInterval(advance, CYCLE_MS)
    return () => {
      clearInterval(timer)
      elA.pause()
      elB.pause()
    }
  }, [])

  const videoStyle = {
    position:       'absolute' as const,
    inset:          0,
    width:          '100%',
    height:         '100%',
    objectFit:      'cover'   as const,
    objectPosition: 'center',
    zIndex:         0,
    pointerEvents:  'none'    as const,
    filter:         'brightness(0.42) saturate(0.72)',
  }

  return (
    <section
      ref={sectionRef}
      id="top"
      data-panel="0"
      style={{
        background:    '#151219',
        height:        '100vh',
        minHeight:     '780px',
        display:       'flex',
        flexDirection: 'column',
        position:      'relative',
        overflow:      'hidden',
      }}
    >
      {/* Video slot A — starts visible */}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <video ref={videoRefA} muted playsInline loop poster="/videos/hero-bg-poster.jpg" style={videoStyle} />

      {/* Video slot B — starts hidden; loaded with next clip before each crossfade */}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <video ref={videoRefB} muted playsInline loop style={{ ...videoStyle, opacity: 0 }} />

      {/* Left-heavy gradient — darkens text area on left, reveals portrait on right */}
      <div style={{
        position:      'absolute',
        inset:         0,
        zIndex:        1,
        background:    'linear-gradient(to right, rgba(21,18,25,0.82) 0%, rgba(21,18,25,0.68) 30%, rgba(21,18,25,0.32) 55%, rgba(21,18,25,0.06) 76%, transparent 90%)',
        pointerEvents: 'none',
      }} />

      {/* Subtle video-ground gradient — softens video edge at section bottom (z:1, below portrait) */}
      <div style={{
        position:      'absolute',
        left:          0, right: 0, bottom: 0,
        height:        '28%',
        zIndex:        1,
        background:    'linear-gradient(to top, rgba(21,18,25,0.75) 0%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* Portrait photograph — right side, hidden on mobile via .hero-portrait-right */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-1.png"
        alt=""
        className="hero-portrait-right"
        style={{
          position:       'absolute',
          right:          '0px',
          top:            0,
          height:         '100%',
          width:          '55%',
          objectFit:      'contain',
          objectPosition: 'bottom right',
          zIndex:         2,
        }}
      />

      {/* Portrait bottom-fade — blends legs seamlessly into #151219 (z:3, above portrait, below text) */}
      <div style={{
        position:      'absolute',
        left:          0, right: 0, bottom: 0,
        height:        '62%',
        zIndex:        3,
        background:    'linear-gradient(to top, #151219 0%, rgba(21,18,25,0.92) 12%, rgba(21,18,25,0.70) 28%, rgba(21,18,25,0.38) 46%, rgba(21,18,25,0.12) 62%, transparent 76%)',
        pointerEvents: 'none',
      }} />

      {/* Transparent overlay — prevents right-click save on portrait */}
      <div className="img-protect-overlay" />

      {/* Text content — bottom-left, gutter clears fixed SocialBar */}
      <div style={{
        flex:          1,
        display:       'flex',
        alignItems:    'flex-end',
        paddingBottom: '180px',
        paddingTop:    '160px',
        position:      'relative',
        zIndex:        10,
      }}>
        <div className="hp-hero-pad">
          <div style={{ maxWidth: '520px' }}>

            <p
              ref={eyebrowRef}
              className="hp-eyebrow"
              style={{ color: '#F7F5F2', marginBottom: '28px', opacity: 0 }}
            >
              REAL ESTATE TRANSACTION COORDINATOR · SOUTH FLORIDA
            </p>

            <h1 style={{ margin: 0 }}>
              <span style={{ overflow: 'hidden', display: 'block' }}>
                <span ref={line1Ref} className="hp-heading" style={{ color: '#f4f0eb', display: 'block' }}>
                  You own the deal.
                </span>
              </span>
              <span style={{ overflow: 'hidden', display: 'block' }}>
                <span ref={line2Ref} className="hp-heading" style={{ color: '#f4f0eb', display: 'block' }}>
                  I own the process.
                </span>
              </span>
            </h1>

            <div ref={bodyRef} style={{ opacity: 0 }}>
              <p
                className="hp-body"
                style={{ color: '#BEB8B3', maxWidth: '480px', marginTop: '32px' }}
              >
                Transaction coordination for South Florida agents who&apos;d rather be selling.
                Once under contract, I keep every date, document and update on track until closing day.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '32px' }}>
                <a href="/tc-services" className="hp-btn-primary">EXPLORE TC SERVICES ↗</a>
                <a href="/about" className="hp-btn-secondary">ABOUT ME ↗</a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
