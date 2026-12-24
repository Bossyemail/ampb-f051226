'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import type { ArticleMeta } from '@/lib/field-notes'

gsap.registerPlugin(ScrollTrigger, useGSAP)

interface Props {
  articles: ArticleMeta[]
}

function ArticleCard({ a }: { a: ArticleMeta }) {
  const date = new Date(a.publishedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })

  return (
    <div style={{ borderTop: '1px solid #b9aeb8', paddingTop: '28px' }}>
      {/* Category label */}
      {a.section && (
        <div style={{
          fontFamily:    'var(--font-ibm-plex-mono, monospace)',
          fontSize:      '9px',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color:         '#6B6460',
          marginBottom:  '14px',
        }}>
          {a.section}
        </div>
      )}

      {/* Title */}
      <h3 style={{
        fontFamily:    'var(--font-manrope, sans-serif)',
        fontSize:      'clamp(17px, 1.6vw, 21px)',
        fontWeight:    700,
        color:         '#241e28',
        letterSpacing: '-0.03em',
        lineHeight:    1.2,
        margin:        '0 0 16px 0',
      }}>
        {a.title}
      </h3>

      {/* Archive description */}
      {a.archiveDescription && (
        <p style={{
          fontFamily: 'var(--font-manrope, sans-serif)',
          fontSize:   '14px',
          lineHeight: 1.8,
          color:      'rgba(36,30,40,0.6)',
          margin:     '0 0 20px 0',
          fontStyle:  'normal',
        }}>
          {a.archiveDescription}
        </p>
      )}

      {/* Date */}
      <div style={{
        fontFamily:    'var(--font-ibm-plex-mono, monospace)',
        fontSize:      '9px',
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color:         'rgba(36,30,40,0.38)',
        marginBottom:  '20px',
      }}>
        {date}
      </div>

      {/* READ ARTICLE link */}
      <a
        href={`/field-notes/${a.slug}`}
        className="hp-linkline"
        style={{
          fontFamily:        'var(--font-ibm-plex-mono, monospace)',
          fontSize:          '10px',
          letterSpacing:     '0.14em',
          textTransform:     'uppercase',
          color:             '#241e28',
          paddingBottom:     '6px',
          borderBottomColor: '#241e28',
          textDecoration:    'none',
          display:           'inline-block',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderBottomColor = '#6B6460'; e.currentTarget.style.color = '#6B6460' }}
        onMouseLeave={e => { e.currentTarget.style.borderBottomColor = '#241e28'; e.currentTarget.style.color = '#241e28' }}
      >
        READ ARTICLE ↗
      </a>
    </div>
  )
}

export default function PFieldNotes({ articles }: Props) {
  const sectionRef = useRef<HTMLElement>(null)
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const headRef    = useRef<HTMLDivElement>(null)
  const listRef    = useRef<HTMLDivElement>(null)

  const latest = articles.slice(0, 3)

  useGSAP(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()

    mm.add('(max-width: 768px)', () => {
      gsap.set([eyebrowRef.current, headRef.current, listRef.current], { opacity: 1, y: 0 })
    })

    mm.add('(min-width: 769px)', () => {
      gsap.fromTo(eyebrowRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
      gsap.fromTo(headRef.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.1,
          scrollTrigger: { trigger: section, start: 'top 68%' } }
      )
      gsap.fromTo(listRef.current,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.25,
          scrollTrigger: { trigger: section, start: 'top 65%' } }
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      id="field-notes"
      data-panel="5"
      style={{ background: '#eee9e3', color: '#241e28' }}
    >
      <div className="hp-container" style={{ paddingTop: '120px', paddingBottom: '120px' }}>

        {/* Eyebrow */}
        <div ref={eyebrowRef} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px', opacity: 0 }}>
          <div style={{ width: '32px', height: '1px', background: '#114B4D', flexShrink: 0 }} />
          <span style={{
            fontFamily:    'var(--font-ibm-plex-mono, monospace)',
            fontSize:      '10px',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color:         '#114B4D',
          }}>
            05 — Field Notes
          </span>
        </div>

        {/* Header row: heading + BROWSE link */}
        <div ref={headRef} style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '32px', flexWrap: 'wrap', marginBottom: '56px', opacity: 0 }}>

          {/* Left: heading + supporting line */}
          <div>
            <h2 style={{
              fontFamily:    'var(--font-manrope, sans-serif)',
              fontSize:      'clamp(32px, 4.1vw, 48px)',
              fontWeight:    700,
              color:         '#241e28',
              letterSpacing: '-0.06em',
              lineHeight:    1.1,
              margin:        '0 0 12px 0',
            }}>
              What the work teaches you.
            </h2>
            <p style={{
              fontFamily:    'var(--font-manrope, sans-serif)',
              fontSize:      'clamp(16px, 1.4vw, 18px)',
              fontWeight:    500,
              color:         '#6B6460',
              margin:        0,
              letterSpacing: '-0.01em',
            }}>
              Notes from inside the transaction.
            </p>
          </div>

          {/* Right: BROWSE FIELD NOTES link */}
          <div style={{ flexShrink: 0, paddingBottom: '4px' }}>
            <a
              href="/field-notes"
              className="hp-linkline"
              style={{
                fontFamily:        'var(--font-ibm-plex-mono, monospace)',
                fontSize:          '10px',
                letterSpacing:     '0.14em',
                textTransform:     'uppercase',
                color:             '#241e28',
                paddingBottom:     '8px',
                borderBottomColor: '#241e28',
                textDecoration:    'none',
                whiteSpace:        'nowrap',
                display:           'inline-block',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderBottomColor = '#6B6460'; e.currentTarget.style.color = '#6B6460' }}
              onMouseLeave={e => { e.currentTarget.style.borderBottomColor = '#241e28'; e.currentTarget.style.color = '#241e28' }}
            >
              BROWSE FIELD NOTES ↗
            </a>
          </div>
        </div>

        {/* Three-column article grid */}
        <div
          ref={listRef}
          style={{
            display:             'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap:                 '48px',
            opacity:             0,
          }}
          className="hp-field-notes-grid"
        >
          {latest.length > 0
            ? latest.map(a => <ArticleCard key={a.slug} a={a} />)
            : (
              <div style={{
                gridColumn:    '1 / -1',
                borderTop:     '1px solid #b9aeb8',
                padding:       '48px 0',
                fontFamily:    'var(--font-ibm-plex-mono, monospace)',
                fontSize:      '11px',
                letterSpacing: '0.1em',
                color:         'rgba(36,30,40,0.4)',
              }}>
                No articles published yet.
              </div>
            )
          }
        </div>

      </div>
    </section>
  )
}
