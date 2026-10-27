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

function ArticleCard({ a, index }: { a: ArticleMeta; index: number }) {
  const date = new Date(a.publishedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })

  return (
    <a
      href={`/field-notes/${a.slug}`}
      style={{
        display:        'block',
        textDecoration: 'none',
        padding:        '36px 40px',
        borderTop:      '0.5px solid rgba(239,235,226,0.1)',
        transition:     'background 0.2s',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,235,226,0.03)' }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '24px' }}>
        <div style={{ flex: 1 }}>
          {a.section && (
            <div style={{
              fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono))',
              fontSize:      '9px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color:         'var(--teal-mid)',
              marginBottom:  '10px',
            }}>
              {a.section}
            </div>
          )}
          <h3 style={{
            fontFamily:    'var(--font-manrope, var(--font-cormorant))',
            fontSize:      'clamp(18px, 2vw, 26px)',
            fontWeight:    600,
            color:         'var(--cream)',
            letterSpacing: '-0.02em',
            lineHeight:    1.2,
            margin:        '0 0 12px 0',
          }}>
            {a.title}
          </h3>
          {a.archiveDescription && (
            <p style={{
              fontFamily: 'var(--font-ibm-plex-mono, var(--font-dm-mono))',
              fontSize:   '12px',
              lineHeight: 1.7,
              color:      'rgba(239,235,226,0.45)',
              margin:     0,
              maxWidth:   '480px',
            }}>
              {a.archiveDescription}
            </p>
          )}
        </div>
        <div style={{
          fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono))',
          fontSize:      '10px',
          letterSpacing: '0.1em',
          color:         'rgba(239,235,226,0.3)',
          flexShrink:    0,
          paddingTop:    '2px',
        }}>
          {date}
        </div>
      </div>
    </a>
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
      data-panel="6"
      style={{
        background:    '#363231',
        minHeight:     '100vh',
        padding:       '120px 10vw',
        borderTop:     '0.5px solid rgba(239,235,226,0.06)',
        display:       'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* Eyebrow */}
      <div ref={eyebrowRef} style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '40px', opacity: 0 }}>
        <div style={{ width: '40px', height: '0.5px', background: 'var(--teal-mid)', flexShrink: 0 }} />
        <span style={{
          fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono))',
          fontSize:      '10px',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color:         'var(--teal-mid)',
        }}>
          Field Notes
        </span>
      </div>

      {/* Header row */}
      <div ref={headRef} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0', opacity: 0 }}>
        <h2 style={{
          fontFamily:    'var(--font-manrope, var(--font-cormorant))',
          fontSize:      'clamp(32px, 4vw, 56px)',
          fontWeight:    700,
          color:         'var(--cream)',
          letterSpacing: '-0.03em',
          lineHeight:    1.05,
          margin:        0,
        }}>
          From the field.
        </h2>
        <a
          href="/field-notes"
          style={{
            fontFamily:     'var(--font-ibm-plex-mono, var(--font-dm-mono))',
            fontSize:       '10px',
            letterSpacing:  '0.16em',
            textTransform:  'uppercase',
            color:          'rgba(239,235,226,0.5)',
            textDecoration: 'none',
            flexShrink:     0,
            transition:     'color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--cream)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(239,235,226,0.5)')}
        >
          All articles →
        </a>
      </div>

      {/* Article list */}
      <div ref={listRef} style={{ marginTop: '32px', opacity: 0 }}>
        {latest.length > 0 ? (
          latest.map((a, i) => <ArticleCard key={a.slug} a={a} index={i} />)
        ) : (
          <div style={{
            borderTop:  '0.5px solid rgba(239,235,226,0.1)',
            padding:    '48px 0',
            fontFamily: 'var(--font-ibm-plex-mono, var(--font-dm-mono))',
            fontSize:   '12px',
            color:      'rgba(239,235,226,0.3)',
          }}>
            No articles published yet.
          </div>
        )}
        <div style={{
          borderBottom: '0.5px solid rgba(239,235,226,0.1)',
        }} />
      </div>
    </section>
  )
}
