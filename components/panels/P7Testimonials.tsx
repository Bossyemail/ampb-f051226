'use client'
import { useState, useCallback, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

type Review = { quote: string; attr: string }
type Accent = { border: string; text: string }

// Four brand accents — cycled by card position + column offset
const ACCENTS: Accent[] = [
  { border: '#5F9EA0', text: '#5F9EA0' },  // muted teal
  { border: '#B9A3C8', text: '#B9A3C8' },  // muted lavender
  { border: '#8B5E3C', text: '#C48F6A' },  // warm cognac (lighter text for readability)
  { border: '#114B4D', text: '#7BBFC1' },  // deep teal border / lighter teal text
]

const BG = '#302d2c'

// ─── COL1 — Cat 1 (8), Cat 2 (3), Cat 3 (3) ────────────────────────────────
const COL1: Review[] = [
  { quote: 'She is not just a transaction coordinator — she is the reason closings happen smoothly.', attr: 'Rosa P. · The Poler Group' },
  { quote: 'The closer behind the closer.', attr: 'Nathalys F. · Coldwell Banker' },
  { quote: '8 years, 500+ deals. We now trust Aylen with every single transaction — always professional, always reliable.', attr: 'Sergio G. · Coldwell Banker' },
  { quote: "She has never missed a deadline. I've learned so much from her.", attr: 'Andres C. · Coldwell Banker' },
  { quote: "She should charge more. Agents, buyers and sellers are all in GREAT hands with Aylen. MAKE TC\u2019S GREAT AGAIN!", attr: 'Lourdes F. · VP of Lending' },
  { quote: 'Rare to find true support in this town. Our luxury business moves fast and Aylen does not miss a beat. This is why she is on every deal we do.', attr: 'Laura C. & Seth C. · Luxury Specialists' },
  { quote: "Working with Aylen has been an absolute standout experience. She brings a rare combination of precision, professionalism, and genuine care to every contract she handles. Reliable, proactive, and consistently excellent \u2014 she\u2019s an asset to any team.", attr: 'Maria R. · Closing Agent' },
  { quote: "Smooth 4-week closing wouldn\u2019t have happened without her.", attr: 'Maggie S. · Coldwell Banker' },
  { quote: 'Working with Aylen has been a game-changer for my business.', attr: 'Maria T. · Keller Williams' },
  { quote: "I\u2019ve told her she should charge more because of her expertise, professionalism and ability to prevent and solve problems.", attr: 'Lourdes F. · VP of Lending' },
  { quote: '10 years in the business and I am truly grateful that I met her. Reliable, trustworthy, knowledgeable.', attr: 'Sofia S. · Coldwell Banker' },
  { quote: 'Aylen went above and beyond to help us find the perfect home. We signed during our lunch break and funded before end of day.', attr: 'Happy Buyer' },
  { quote: 'She turned what could have been overwhelming into a smooth, stress-free process.', attr: 'Relieved Seller' },
  { quote: 'I needed to sell my home quickly. Aylen made it happen \u2014 we closed in just 30 days.', attr: 'Relieved Seller' },
]

// ─── COL2 — Cat 1 first (8), Cat 2 (5), Cat 3 (1) ──────────────────────────
const COL2: Review[] = [
  { quote: 'She is the heartbeat of every transaction \u2014 meticulous, proactive, always several steps ahead.', attr: 'Rosa P. · The Poler Group' },
  { quote: "I\u2019ve worked with many TCs but Aylen and her team are by far the best I\u2019ve ever partnered with.", attr: 'Sergio G. · Coldwell Banker' },
  { quote: 'Working with Aylen and the TC desk has been an absolute pleasure. She is proactive in foreseeing potential issues before they arise and handles them swiftly, ensuring every deal moves forward without a hitch.', attr: 'Jason B. · KW Coral Gables' },
  { quote: 'Her dedication to her work makes it a smooth transaction. Documentation always has all signatures and initials.', attr: 'Yudy S. · Coldwell Banker' },
  { quote: 'Aylen is incredibly efficient, knowledgeable, and professional, consistently managing each transaction with precision.', attr: 'Daniele G. · Coldwell Banker' },
  { quote: "Her consistency is unmatched. She\u2019s always ahead of every deadline.", attr: 'Drusso C. · Coldwell Banker' },
  { quote: 'Aylen consistently delivers the highest standard of service ensuring smooth and impeccable transactions.', attr: 'Rachel I. · Coldwell Banker' },
  { quote: 'I would not dream of doing any deals without Aylen by my side.', attr: 'Gisell S. · Coldwell Banker' },
  { quote: 'Fast, sharp, and always on top of the details.', attr: 'Robert R. · Attorney' },
  { quote: 'World-class communication skills, unwavering professionalism, exceptional level of organization.', attr: 'Rachel I. · Coldwell Banker' },
  { quote: 'She anticipates needs before they arise and resolves challenges before they become problems.', attr: 'Judith L. · Coldwell Banker' },
  { quote: 'Working with Aylen has transformed how I handle my real estate business.', attr: 'Andres E. · Coldwell Banker' },
  { quote: 'She is an absolute powerhouse always on top of everything. What most teams need multiple people for, Aylen does all on her own.', attr: 'Mia C. · Coldwell Banker' },
  { quote: 'Back in 2009 when the market was in the toilet she found me a home for $25,000. Our family still lives here today.', attr: 'Happy Buyer' },
]

// ─── COL3 — Cat 1 (4), Cat 2 (5), Cat 3 (5) ────────────────────────────────
const COL3: Review[] = [
  { quote: 'Working with you as a Transaction Coordinator has been an absolute game-changer \u2014 you stay ahead of every timeline and communicate with precision. Your involvement makes each transaction smoother, more efficient, and consistently stress-free.', attr: 'Melissa V. · Escrow Officer' },
  { quote: 'She keeps the chaos under control and saves me more times than I can count.', attr: 'Nathalys F. · Coldwell Banker' },
  { quote: 'Having her oversee the details gives me complete peace of mind.', attr: 'Claudia W. · Coldwell Banker' },
  { quote: 'Communication is key in real estate and you go above and beyond to keep all parties informed.', attr: 'Debbie W. · Coldwell Banker' },
  { quote: 'She is someone I can truly trust every single day. I would work with Aylen 11 out of 10 times.', attr: 'Chase C. · Coldwell Banker' },
  { quote: 'She was professional, precise, knowledgeable and kept us all on the ball.', attr: 'Maggie S. · Coldwell Banker' },
  { quote: 'She has the patience of a saint and her knowledge spans everything from A to Z.', attr: 'Chase C. · Coldwell Banker' },
  { quote: 'A crucial asset to our real estate team. Five stars all the way.', attr: 'Edner F. · Coldwell Banker' },
  { quote: 'Aylen is reliable, knowledgeable, and always willing to go the extra mile to ensure everything gets done efficiently and correctly. An incredible asset to any team.', attr: 'Shannon S. · Escrow Support Specialist' },
  { quote: 'She stuck with us for a whole year through probate and foreclosure delays and never let us lose sight of the goal.', attr: 'Grateful Homebuyer' },
  { quote: "Other people wouldn\u2019t even return our calls. Aylen not only answered but answered every single question we threw her way.", attr: 'Denise M. · Happy Buyer' },
  { quote: 'Aylen made it happen \u2014 sold the inherited Coral Gables home in under 30 days. Fast, smooth, and done.', attr: 'Satisfied Seller' },
  { quote: "Timing wasn\u2019t on our side \u2014 market went wild \u2014 but Aylen stuck with us and we got the dream pool and tiki hut.", attr: 'Happy Seller & Buyer' },
  { quote: "She made everything smooth and stress-free. We couldn\u2019t have done it without her.", attr: 'Ms. Palmer · Happy Buyer' },
]

// Archive: Cat1 (20) → Cat2 (13) → Cat3 (9) = 42
const ALL_REVIEWS: Review[] = [
  ...COL1.slice(0, 8),
  ...COL2.slice(0, 8),
  ...COL3.slice(0, 4),
  ...COL1.slice(8, 11),
  ...COL2.slice(8, 13),
  ...COL3.slice(4, 9),
  ...COL1.slice(11),
  COL2[13],
  ...COL3.slice(9),
]

// ─── ReviewCard ──────────────────────────────────────────────────────────────

function ReviewCard({ r, accent }: { r: Review; accent: Accent }) {
  return (
    <div style={{
      width:        '100%',
      flexShrink:   0,
      borderRadius: '2px',
      border:       '0.5px solid rgba(239,235,226,0.08)',
      borderLeft:   `2px solid ${accent.border}`,
      background:   'rgba(239,235,226,0.04)',
      padding:      '20px 20px 20px 18px',
    }}>
      <p style={{
        fontFamily: 'var(--font-manrope, sans-serif)',
        fontSize:   '15px',
        fontStyle:  'normal',
        fontWeight: 400,
        lineHeight: 1.65,
        color:      'var(--cream, #f4f0eb)',
        margin:     '0 0 12px 0',
      }}>
        &ldquo;{r.quote}&rdquo;
      </p>
      <div style={{
        fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono), monospace)',
        fontSize:      '9px',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color:         accent.text,
        marginTop:     '8px',
      }}>
        {r.attr}
      </div>
    </div>
  )
}

// ─── ScrollColumn ────────────────────────────────────────────────────────────

function ScrollColumn({ reviews, duration, paused, colOffset }: {
  reviews:   Review[]
  duration:  number
  paused:    boolean
  colOffset: number
}) {
  const [mounted, setMounted]  = useState(false)
  const trackRef  = useRef<HTMLDivElement>(null)
  const origRef   = useRef<HTMLDivElement>(null)
  const tweenRef  = useRef<gsap.core.Tween | null>(null)
  const pausedRef = useRef(paused)
  const distRef   = useRef(0)

  useEffect(() => { setMounted(true) }, [])
  useEffect(() => { pausedRef.current = paused }, [paused])

  useEffect(() => {
    if (!mounted) return
    const track = trackRef.current
    const orig  = origRef.current
    if (!track || !orig) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let canceled = false

    const startTween = () => {
      tweenRef.current?.kill()
      gsap.set(track, { y: 0 })
      distRef.current = orig.offsetHeight
      tweenRef.current = gsap.to(track, {
        y:        -distRef.current,
        duration,
        ease:     'none',
        repeat:   -1,
        paused:   pausedRef.current,
      })
    }

    let roInitialFired = false
    let debounceTimer: ReturnType<typeof setTimeout>
    const ro = new ResizeObserver(() => {
      if (!roInitialFired) { roInitialFired = true; return }
      clearTimeout(debounceTimer)
      debounceTimer = setTimeout(() => {
        if (!canceled && orig.offsetHeight !== distRef.current) startTween()
      }, 150)
    })

    const setup = () => {
      if (canceled) return
      startTween()
      ro.observe(orig)
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(setup)
    } else {
      setup()
    }

    return () => {
      canceled = true
      tweenRef.current?.kill()
      ro.disconnect()
      clearTimeout(debounceTimer)
    }
  }, [mounted]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!tweenRef.current) return
    paused ? tweenRef.current.pause() : tweenRef.current.resume()
  }, [paused])

  return (
    <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
      <div ref={trackRef} style={{ display: 'flex', flexDirection: 'column' }}>
        <div ref={origRef} style={{ display: 'flex', flexDirection: 'column', gap: '18px', paddingBottom: '18px' }}>
          {reviews.map((r, i) => (
            <ReviewCard key={`a-${i}`} r={r} accent={ACCENTS[(i + colOffset) % ACCENTS.length]} />
          ))}
        </div>
        {mounted && (
          <div aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', gap: '18px', paddingBottom: '18px' }}>
            {reviews.map((r, i) => (
              <ReviewCard key={`b-${i}`} r={r} accent={ACCENTS[(i + colOffset) % ACCENTS.length]} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Archive overlay ─────────────────────────────────────────────────────────

function ArchiveOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      style={{
        position:   'fixed',
        inset:      0,
        zIndex:     1000,
        background: 'rgba(21,18,25,0.97)',
        overflowY:  'auto',
        padding:    '80px 24px 80px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '48px' }}>
          <div>
            <p style={{
              fontFamily:    'var(--font-ibm-plex-mono, monospace)',
              fontSize:      '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color:         '#D3C0D6',
              margin:        '0 0 8px',
            }}>
              03 — What Agents Say
            </p>
            <h2 style={{
              fontFamily:    'var(--font-manrope, sans-serif)',
              fontSize:      'clamp(24px, 3vw, 36px)',
              fontWeight:    700,
              color:         '#f4f0eb',
              letterSpacing: '-0.03em',
              margin:        0,
            }}>
              All 42 reviews
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close archive"
            style={{
              background:    'none',
              border:        '1px solid rgba(239,235,226,0.3)',
              color:         '#f4f0eb',
              fontFamily:    'var(--font-ibm-plex-mono, monospace)',
              fontSize:      '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              padding:       '10px 20px',
              cursor:        'pointer',
              borderRadius:  0,
              flexShrink:    0,
            }}
          >
            CLOSE ✕
          </button>
        </div>

        {/* Cards grid */}
        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap:                 '16px',
        }}>
          {ALL_REVIEWS.map((r, i) => (
            <ReviewCard key={i} r={r} accent={ACCENTS[i % ACCENTS.length]} />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Main section ────────────────────────────────────────────────────────────

export default function P7Testimonials() {
  const [paused,       setPaused]       = useState(false)
  const [archiveOpen,  setArchiveOpen]  = useState(false)
  const [mounted,      setMounted]      = useState(false)
  const toggle = useCallback(() => setPaused(p => !p), [])

  useEffect(() => {
    setMounted(true)
    const t = setTimeout(() => ScrollTrigger.refresh(), 200)
    return () => clearTimeout(t)
  }, [])

  const sectionRef  = useRef<HTMLElement>(null)
  const eyebrowRef  = useRef<HTMLDivElement>(null)
  const voices42Ref = useRef<HTMLSpanElement>(null)
  const verdictRef  = useRef<HTMLSpanElement>(null)
  const columnsRef  = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()

    mm.add('(max-width: 768px)', () => {
      gsap.set(eyebrowRef.current,  { opacity: 1, y: 0 })
      gsap.set([voices42Ref.current, verdictRef.current], { y: 0 })
      gsap.set(columnsRef.current,  { opacity: 1, y: 0 })
    })

    mm.add('(min-width: 769px)', () => {
      gsap.fromTo(eyebrowRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 70%' } }
      )
      gsap.fromTo(voices42Ref.current,
        { y: '105%' },
        { y: 0, duration: 0.9, ease: 'cubic-bezier(0.16,1,0.3,1)',
          scrollTrigger: { trigger: section, start: 'top 70%' } }
      )
      gsap.fromTo(verdictRef.current,
        { y: '105%' },
        { y: 0, duration: 0.9, ease: 'cubic-bezier(0.16,1,0.3,1)', delay: 0.12,
          scrollTrigger: { trigger: section, start: 'top 70%' } }
      )
      gsap.fromTo(columnsRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 60%' } }
      )
    })
  }, { scope: sectionRef })

  return (
    <>
      <section
        ref={sectionRef}
        id="reviews"
        data-panel="3"
        onClick={toggle}
        title={paused ? 'Click to resume' : 'Click to pause'}
        style={{
          background:    BG,
          cursor:        'pointer',
          position:      'relative',
          display:       'flex',
          flexDirection: 'column',
          paddingBottom: '72px',
          gap:           '32px',
        }}
      >
        {/* Top gradient fade */}
        <div style={{
          position:      'absolute',
          top: 0, left: 0, right: 0,
          height:        '120px',
          background:    'linear-gradient(to bottom, var(--black, #151219) 0%, transparent 100%)',
          zIndex:        2,
          pointerEvents: 'none',
        }} />

        {/* Bottom gradient fade */}
        <div style={{
          position:      'absolute',
          bottom: 0, left: 0, right: 0,
          height:        '120px',
          background:    `linear-gradient(to top, ${BG} 0%, transparent 100%)`,
          zIndex:        2,
          pointerEvents: 'none',
        }} />

        {/* Transition fade into P8About */}
        <div style={{
          position:      'absolute',
          bottom: 0, left: 0, right: 0,
          height:        '300px',
          background:    `linear-gradient(to bottom, transparent 0%, ${BG} 100%)`,
          zIndex:        20,
          pointerEvents: 'none',
        }} />

        {/* Header */}
        <div
          className="testimonials-header"
          style={{
            flexShrink: 0, zIndex: 3, position: 'relative',
            paddingTop: '96px', paddingLeft: '80px', paddingRight: '6%',
          }}
        >
          {/* Flex row: left = eyebrow/heading/sentence · right = button */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '40px', flexWrap: 'wrap' }}>

            {/* Left block */}
            <div style={{ flex: 1, minWidth: '260px' }}>
              <div ref={eyebrowRef} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px', opacity: 0 }}>
                <div style={{ width: '32px', height: '1px', background: '#D3C0D6', flexShrink: 0 }} />
                <span style={{
                  fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono))',
                  fontSize:      '10px',
                  letterSpacing: '0.22em',
                  color:         '#D3C0D6',
                  textTransform: 'uppercase',
                }}>
                  03 — What agents say
                </span>
              </div>

              <h2 style={{
                fontFamily:    'var(--font-manrope, sans-serif)',
                fontSize:      'clamp(32px, 4vw, 56px)',
                fontWeight:    700,
                color:         'var(--cream, #f4f0eb)',
                letterSpacing: '-0.055em',
                lineHeight:    1,
                margin:        '0 0 16px 0',
                display:       'flex',
                flexWrap:      'wrap',
                gap:           '0.25em',
              }}>
                <span style={{ overflow: 'hidden', display: 'inline-block' }}>
                  <span ref={voices42Ref} style={{ display: 'inline-block', transform: 'translateY(105%)' }}>
                    42 voices.
                  </span>
                </span>
                {' '}
                <span style={{ overflow: 'hidden', display: 'inline-block' }}>
                  <span ref={verdictRef} style={{ display: 'inline-block', transform: 'translateY(105%)' }}>
                    One verdict.
                  </span>
                </span>
              </h2>

              <p style={{
                fontFamily:    'var(--font-manrope, sans-serif)',
                fontSize:      '14px',
                fontWeight:    400,
                color:         'rgba(244,240,235,0.55)',
                margin:        0,
                letterSpacing: '0.01em',
              }}>
                Real feedback from agents who&apos;ve sat at the closing table with me.
              </p>
            </div>

            {/* Right block — VIEW ALL button */}
            <div style={{ flexShrink: 0, paddingBottom: '3px' }}>
              <button
                type="button"
                onClick={e => { e.stopPropagation(); setArchiveOpen(true) }}
                style={{
                  background:    'transparent',
                  border:        '1px solid rgba(188,175,175,0.5)',
                  color:         '#BCAFAF',
                  fontFamily:    'var(--font-ibm-plex-mono, monospace)',
                  fontSize:      '10px',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  padding:       '11px 22px',
                  cursor:        'pointer',
                  borderRadius:  0,
                  transition:    'border-color 0.2s, color 0.2s',
                  whiteSpace:    'nowrap',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#BCAFAF'
                  e.currentTarget.style.color = '#f4f0eb'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(188,175,175,0.5)'
                  e.currentTarget.style.color = '#BCAFAF'
                }}
              >
                VIEW ALL 42 REVIEWS ↗
              </button>
            </div>

          </div>
        </div>

        {/* Columns — explicit height creates the compact viewport */}
        <div
          ref={columnsRef}
          className="section-pad-inner"
          style={{
            display:     'flex',
            gap:         '24px',
            height:      'clamp(320px, 42vh, 460px)',
            overflow:    'hidden',
            position:    'relative',
            zIndex:      1,
            opacity:     0,
            marginTop:   '32px',
            paddingLeft: '80px', paddingRight: '6%',
          }}
        >
          {/* Column-level top fade */}
          <div style={{
            position:      'absolute',
            top: 0, left: 0, right: 0,
            height:        '120px',
            background:    `linear-gradient(to bottom, ${BG} 0%, transparent 100%)`,
            zIndex:        10,
            pointerEvents: 'none',
          }} />

          <ScrollColumn reviews={COL1} duration={100} paused={paused} colOffset={0} />
          <div className="mobile-hide" style={{ flex: 1, overflow: 'hidden' }}>
            <ScrollColumn reviews={COL2} duration={78}  paused={paused} colOffset={1} />
          </div>
          <div className="mobile-hide" style={{ flex: 1, overflow: 'hidden' }}>
            <ScrollColumn reviews={COL3} duration={62}  paused={paused} colOffset={2} />
          </div>
        </div>
      </section>

      {/* Archive overlay — portal, does not affect cinema scroll */}
      {mounted && archiveOpen && createPortal(
        <ArchiveOverlay onClose={() => setArchiveOpen(false)} />,
        document.body
      )}
    </>
  )
}
