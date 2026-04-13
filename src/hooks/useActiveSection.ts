import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { SECTION_IDS } from '../content/sectionNav'

/** 메인 페이지 섹션 스크롤 스파이 — 사이드 네비·모바일 하단 네비 공통 */
export function useActiveSection() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (!isHome) return

    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    )

    const sectionTop = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY

    const getActiveSection = () => {
      const last = sections.length - 1
      if (last < 0) return 0

      const scrollBottom = window.scrollY + window.innerHeight
      const docH = document.documentElement.scrollHeight
      if (scrollBottom >= docH - 12) {
        return last
      }

      const threshold = window.scrollY + window.innerHeight * 0.4
      let a = 0
      sections.forEach((sec, i) => {
        if (sectionTop(sec) <= threshold) a = i
      })
      return a
    }

    const onScroll = () => setActive(getActiveSection())
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  return { active, isHome }
}
