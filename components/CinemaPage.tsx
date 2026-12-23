'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Cursor      from '@/components/Cursor'
import ProgressBar from '@/components/ProgressBar'
import CinemaNav   from '@/components/CinemaNav'
import PanelIndex  from '@/components/PanelIndex'
import SocialBar   from '@/components/SocialBar'
import Footer      from '@/components/Footer'

import P1Intro        from '@/components/panels/P1Intro'
import PService       from '@/components/panels/PService'
import PExperience    from '@/components/panels/PExperience'
import P7Testimonials from '@/components/panels/P7Testimonials'
import P8About        from '@/components/panels/P8About'
import PCloseAdmin    from '@/components/panels/PCloseAdmin'
import PFieldNotes    from '@/components/panels/PFieldNotes'
import PSnarkletter   from '@/components/panels/PSnarkletter'
import PSearchSection from '@/components/panels/PSearchSection'
import P8CTA          from '@/components/panels/P7CTA'

import type { ArticleMeta } from '@/lib/field-notes'

gsap.registerPlugin(ScrollTrigger)

const BG = [
  '#151219', // 0  P1 Intro
  '#151219', // 1  PService
  '#eee9e3', // 2  PExperience
  '#302d2c', // 3  P7 Testimonials
  '#eee9e3', // 4  P8 About
  '#eee9e3', // 5  PFieldNotes
  '#151219', // 6  PCloseAdmin
  '#eee9e3', // 7  PSnarkletter
  '#302d2c', // 8  PSearchSection / Plainly
  '#114B4D', // 9  P7 CTA
]

const TOTAL_PANELS = BG.length

interface Props {
  articles: ArticleMeta[]
}

export default function CinemaPage({ articles }: Props) {
  const [activePanel, setActivePanel] = useState(0)
  const activePanelRef                = useRef(0)
  const panelEls                      = useRef<(HTMLElement | null)[]>([])

  // cursor: none on the html element
  useEffect(() => {
    document.documentElement.classList.add('cinema')
    return () => document.documentElement.classList.remove('cinema')
  }, [])

  // Panel tracking + bg colour transitions
  // Small delay lets child ScrollTrigger pins register first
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

  // Arrow key navigation
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      const active = document.activeElement
      if (active && active !== document.body && active !== document.documentElement) return
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        const next = Math.min(activePanelRef.current + 1, TOTAL_PANELS - 1)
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
      <PanelIndex activePanel={activePanel} panelEls={panelEls.current} total={TOTAL_PANELS} />

      <div>
        <P1Intro />
        <PService />
        <PExperience />
        <P7Testimonials />
        <P8About />
        <PFieldNotes articles={articles} />
        <PCloseAdmin />
        <PSnarkletter />
        <PSearchSection />
        <P8CTA />
      </div>
      <Footer easterEgg />
    </>
  )
}
