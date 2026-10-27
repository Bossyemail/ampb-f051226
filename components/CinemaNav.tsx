'use client'
import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import TCIntakeForm from './TCIntakeForm'
import modalStyles from './TCIntakeModal.module.css'

const LINKS = [
  { label: 'TC Services',     href: '/tc-services'  },
  { label: 'CloseAdmin',      href: '/closeadmin'   },
  { label: 'Client Reviews',  href: '#reviews'      },
  { label: 'Field Notes',     href: '/field-notes'  },
  { label: 'About',           href: '/about'        },
]

export default function CinemaNav() {
  const [isMobile, setIsMobile]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [mounted, setMounted]     = useState(false)

  // Focus management: track the triggering element; ref to the close button
  const lastFocusRef  = useRef<HTMLElement | null>(null)
  const modalCloseRef = useRef<HTMLButtonElement>(null)

  useEffect(() => setMounted(true), [])

  // Allow external components (hero CTA, final CTA) to open this modal via custom event.
  useEffect(() => {
    const handleOpen = () => {
      lastFocusRef.current = document.activeElement as HTMLElement
      setModalOpen(true)
    }
    window.addEventListener('open-tc-intake', handleOpen)
    return () => window.removeEventListener('open-tc-intake', handleOpen)
  }, [])

  // Focus close button when modal opens; restore focus to trigger when it closes.
  useEffect(() => {
    if (modalOpen) {
      modalCloseRef.current?.focus()
    } else {
      lastFocusRef.current?.focus()
      lastFocusRef.current = null
    }
  }, [modalOpen])

  // Escape key closes the modal
  useEffect(() => {
    if (!modalOpen) return
    const handle = (e: KeyboardEvent) => { if (e.key === 'Escape') setModalOpen(false) }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [modalOpen])

  // Focus trap: cycle Tab/Shift+Tab within the dialog while the modal is open.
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
    document.body.style.overflow = modalOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [modalOpen])

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 900)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const handle = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [menuOpen])

  return (
    <>
      {/* Gradient scrim — keeps hero text legible behind the pill */}
      <div style={{
        position:      'fixed',
        top:           0,
        left:          0,
        right:         0,
        height:        '110px',
        background:    'linear-gradient(to bottom, rgba(20,18,17,0.55) 0%, transparent 100%)',
        zIndex:        499,
        pointerEvents: 'none',
      }} />

      {/* ── Pill nav ── */}
      <nav
        className="cinema-nav"
        aria-label="Main navigation"
        style={{
          position:        'fixed',
          top:             '18px',
          left:            '50%',
          transform:       'translateX(-50%)',
          zIndex:          500,
          display:         'flex',
          alignItems:      'center',
          gap:             '4px',
          background:      'rgba(17,75,77,0.82)',
          backdropFilter:  'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          borderRadius:    '9999px',
          padding:         isMobile ? '0 8px 0 20px' : '0 6px 0 24px',
          height:          '48px',
          boxShadow:       '0 2px 24px rgba(0,0,0,0.28)',
          border:          '0.5px solid rgba(239,235,226,0.12)',
          whiteSpace:      'nowrap',
        }}
      >
        {/* Logo */}
        <a
          href="/"
          style={{
            fontFamily:     'var(--font-ibm-plex-mono, var(--font-dm-mono))',
            fontSize:       '11px',
            fontWeight:     500,
            color:          'var(--cream)',
            letterSpacing:  '0.18em',
            textTransform:  'uppercase',
            textDecoration: 'none',
            flexShrink:     0,
            marginRight:    isMobile ? '0' : '8px',
          }}
        >
          AM
        </a>

        {isMobile ? (
          /* Mobile: hamburger */
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            style={{
              background:     'none',
              border:         'none',
              color:          'var(--cream)',
              fontSize:       '22px',
              cursor:         'pointer',
              padding:        '0 8px',
              lineHeight:     1,
              minWidth:       '44px',
              height:         '44px',
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'center',
            }}
          >
            ☰
          </button>
        ) : (
          /* Desktop: links + CTA */
          <>
            {LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  fontFamily:     'var(--font-ibm-plex-mono, var(--font-dm-mono))',
                  fontSize:       '10px',
                  letterSpacing:  '0.14em',
                  textTransform:  'uppercase',
                  color:          'rgba(239,235,226,0.65)',
                  textDecoration: 'none',
                  padding:        '0 14px',
                  height:         '48px',
                  display:        'flex',
                  alignItems:     'center',
                  transition:     'color 0.2s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--cream)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(239,235,226,0.65)')}
              >
                {link.label}
              </a>
            ))}

            <button
              type="button"
              onClick={e => {
                lastFocusRef.current = e.currentTarget
                setModalOpen(true)
              }}
              style={{
                fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono))',
                fontSize:      '10px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                background:    'var(--cream)',
                color:         'var(--teal)',
                border:        'none',
                borderRadius:  '9999px',
                padding:       '9px 20px',
                cursor:        'pointer',
                fontWeight:    500,
                marginLeft:    '6px',
                transition:    'background 0.2s ease, color 0.2s ease',
                flexShrink:    0,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#fff'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--cream)'
              }}
            >
              Work With Me
            </button>
          </>
        )}
      </nav>

      {/* TC Intake Modal — all focus-trap / Escape / scroll-lock logic preserved */}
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

      {/* Mobile full-screen overlay */}
      {menuOpen && (
        <div style={{
          position:       'fixed',
          inset:          0,
          background:     'rgba(17,75,77,0.97)',
          zIndex:         600,
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          justifyContent: 'center',
          gap:            '12px',
        }}>
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            style={{
              position:   'absolute',
              top:        '24px',
              right:      '28px',
              background: 'none',
              border:     'none',
              color:      'var(--cream)',
              fontSize:   '22px',
              cursor:     'pointer',
              padding:    '8px',
              lineHeight: 1,
            }}
          >
            ✕
          </button>

          {LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily:     'var(--font-cormorant)',
                fontSize:       '40px',
                fontWeight:     300,
                color:          'var(--cream)',
                textDecoration: 'none',
                letterSpacing:  '-0.01em',
                opacity:        0.85,
                transition:     'opacity 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '0.85')}
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={e => {
              lastFocusRef.current = e.currentTarget
              setMenuOpen(false)
              setModalOpen(true)
            }}
            style={{
              fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono))',
              fontSize:      '11px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              background:    'var(--cream)',
              color:         'var(--teal)',
              border:        'none',
              borderRadius:  '9999px',
              padding:       '14px 36px',
              cursor:        'pointer',
              fontWeight:    500,
              marginTop:     '16px',
            }}
          >
            Work With Me
          </button>
        </div>
      )}
    </>
  )
}
