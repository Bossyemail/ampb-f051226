'use client'
import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import TCIntakeForm from './TCIntakeForm'
import modalStyles from './TCIntakeModal.module.css'

/* Five links shown inline on desktop */
const DESKTOP_LINKS = [
  { label: 'TC Services',  href: '/tc-services'  },
  { label: 'CloseAdmin',   href: '/closeadmin'   },
  { label: 'Snarkletter',  href: '/snarkletter'  },
  { label: 'Field Notes',  href: '/field-notes'  },
  { label: 'About',        href: '/about'        },
]

/* Dropdown always shows all five */
const DROPDOWN_LINKS = DESKTOP_LINKS

export default function CinemaNav() {
  const [menuOpen, setMenuOpen]   = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [mounted, setMounted]     = useState(false)

  const menuPinnedRef = useRef(false)
  const isPointerRef  = useRef(false)
  const headerRef     = useRef<HTMLDivElement>(null)

  // Focus management for TC modal
  const lastFocusRef  = useRef<HTMLElement | null>(null)
  const modalCloseRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMounted(true)
    isPointerRef.current =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches
  }, [])

  // External open-tc-intake event (fired by hero CTA etc.)
  useEffect(() => {
    const handle = () => {
      lastFocusRef.current = document.activeElement as HTMLElement
      setModalOpen(true)
    }
    window.addEventListener('open-tc-intake', handle)
    return () => window.removeEventListener('open-tc-intake', handle)
  }, [])

  // Focus close button on open; restore on close
  useEffect(() => {
    if (modalOpen) {
      modalCloseRef.current?.focus()
    } else {
      lastFocusRef.current?.focus()
      lastFocusRef.current = null
    }
  }, [modalOpen])

  // Escape closes modal
  useEffect(() => {
    if (!modalOpen) return
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') setModalOpen(false) }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [modalOpen])

  // Focus trap inside modal
  useEffect(() => {
    if (!modalOpen) return
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const panel = document.querySelector<HTMLElement>('[role="dialog"]')
      if (!panel) return
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),' +
          'textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'
        )
      ).filter(el => el.offsetParent !== null)
      if (!focusable.length) return
      const first = focusable[0], last = focusable[focusable.length - 1]
      if (e.shiftKey) { if (document.activeElement === first) { e.preventDefault(); last.focus() } }
      else            { if (document.activeElement === last)  { e.preventDefault(); first.focus() } }
    }
    window.addEventListener('keydown', trap)
    return () => window.removeEventListener('keydown', trap)
  }, [modalOpen])

  // Body scroll lock when modal open
  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [modalOpen])

  // Escape closes dropdown
  useEffect(() => {
    if (!menuOpen) return
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { menuPinnedRef.current = false; setMenuOpen(false) }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [menuOpen])

  // Click outside header closes dropdown
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        menuPinnedRef.current = false
        setMenuOpen(false)
      }
    }
    document.addEventListener('click', h)
    return () => document.removeEventListener('click', h)
  }, [])

  const openModal = (trigger: HTMLElement) => {
    lastFocusRef.current = trigger
    menuPinnedRef.current = false
    setMenuOpen(false)
    setModalOpen(true)
  }

  const handleToggleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    const next = !menuPinnedRef.current
    menuPinnedRef.current = next
    setMenuOpen(next)
  }

  const handleToggleMouseEnter = () => {
    if (isPointerRef.current) setMenuOpen(true)
  }

  const handleHeaderMouseLeave = () => {
    if (isPointerRef.current && !menuPinnedRef.current) setMenuOpen(false)
  }

  const closeDropdown = () => {
    menuPinnedRef.current = false
    setMenuOpen(false)
  }

  return (
    <>
      {/* Gradient scrim — keeps hero text legible */}
      <div style={{
        position:      'fixed',
        top:           0, left: 0, right: 0,
        height:        '140px',
        background:    'linear-gradient(to bottom, rgba(21,18,25,0.65) 0%, transparent 100%)',
        zIndex:        499,
        pointerEvents: 'none',
      }} />

      {/* Fixed header shell */}
      <div
        ref={headerRef}
        onMouseLeave={handleHeaderMouseLeave}
        style={{
          position: 'fixed',
          top:      0, left: 0, right: 0,
          zIndex:   500,
          padding:  '14px 30px 0',
        }}
      >
        {/* ── Pill nav ── */}
        <nav
          aria-label="Main navigation"
          style={{
            maxWidth:            '1200px',
            margin:              '0 auto',
            display:             'flex',
            alignItems:          'center',
            justifyContent:      'space-between',
            gap:                 '16px',
            background:          'rgba(17,75,77,0.95)',
            backdropFilter:      'blur(20px)',
            WebkitBackdropFilter:'blur(20px)',
            borderRadius:        '9999px',
            padding:             '0 28px 0 36px',
            height:              '52px',
            border:              '1px solid rgba(255,255,255,0.18)',
            boxShadow:           '0 8px 32px rgba(0,0,0,0.35)',
          }}
        >
          {/* Logo */}
          <a
            href="/"
            className="hp-nav-link"
            style={{ color: '#f4f0eb', fontSize: '12px', fontWeight: 600, letterSpacing: '0.2em', flexShrink: 0 }}
          >
            AYLEN MONTENEGRO
          </a>

          {/* Desktop links — hidden below 1024px */}
          <div
            className="hp-nav-desktop-links"
            style={{ gap: '24px', alignItems: 'center', marginLeft: 'auto', marginRight: '16px' }}
          >
            {DESKTOP_LINKS.map(l => (
              <a
                key={l.label}
                href={l.href}
                className="hp-eyebrow"
                style={{ color: '#eee9e3', textDecoration: 'none', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#d9cddd')}
                onMouseLeave={e => (e.currentTarget.style.color = '#eee9e3')}
              >
                {l.label.toUpperCase()}
              </a>
            ))}
          </div>

          {/* Right controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginLeft: 'auto' }}
               className="lg:ml-0">
            {/* Work With Me — hidden on mobile */}
            <button
              type="button"
              className="hp-btn-primary hp-btn-primary--sm hp-nav-work-with-me"
              onClick={e => openModal(e.currentTarget)}
              style={{ lineHeight: 1 }}
            >
              WORK WITH ME
            </button>

            {/* Hamburger */}
            <button
              type="button"
              className="hp-nav-hamburger"
              aria-expanded={menuOpen}
              aria-controls="hp-menu-panel"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              onClick={handleToggleClick}
              onMouseEnter={handleToggleMouseEnter}
              style={{
                width: '40px', height: '40px',
                display: 'grid', placeItems: 'center',
                background: 'none', border: 'none',
                color: '#eee9e3', cursor: 'pointer',
                transition: 'opacity 0.15s',
                flexShrink: 0,
              }}

            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h11" />
              </svg>
            </button>
          </div>
        </nav>

        {/* ── Dropdown panel ── */}
        {menuOpen && (
          <div
            id="hp-menu-panel"
            style={{
              maxWidth:            '1450px',
              margin:              '8px auto 0',
              background:          'rgba(17,75,77,0.95)',
              backdropFilter:      'blur(20px)',
              WebkitBackdropFilter:'blur(20px)',
              borderRadius:        '26px',
              padding:             '28px',
              boxShadow:           '0 8px 32px rgba(0,0,0,0.35)',
              border:              '1px solid rgba(255,255,255,0.12)',
            }}
          >
            <div style={{
              display:             'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap:                 '24px 36px',
            }}>
              {DROPDOWN_LINKS.map(l => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={closeDropdown}
                  className="hp-nav-link"
                  style={{ color: '#f4f0eb', textDecoration: 'none' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#d9cddd')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#f4f0eb')}
                >
                  {l.label.toUpperCase()}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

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
            >×</button>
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
