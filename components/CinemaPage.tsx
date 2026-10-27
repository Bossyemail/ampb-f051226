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
  '#363231', // 0  P1 Intro
  '#114B4D', // 1  PService
  '#363231', // 2  PExperience
  '#363231', // 3  P7 Testimonials
  '#363231', // 4  P8 About
  '#8B5E3C', // 5  PCloseAdmin
  '#363231', // 6  PFieldNotes
  '#363231', // 7  PSnarkletter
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

      <main>
        <P1Intro />
        <PService />
        <PExperience />
        <P7Testimonials />
        <P8About />
        <PCloseAdmin />
        <PFieldNotes articles={articles} />
        <PSnarkletter />
        <PSearchSection />
        <P8CTA />
      </main>
      <Footer easterEgg />
    </>
  )
}
