import { Briefcase, LineChart, Mail, Palette, User } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '../content/sectionNav'
import { useActiveSectionIndex } from '../contexts/ActiveSectionContext'

const ICONS = [User, Briefcase, LineChart, Palette, Mail] as const

export default function MobileBottomNav() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const active = useActiveSectionIndex()

  if (!isHome) return null

  const go = (idx: number) => {
    document.getElementById(`sec-${idx}`)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="mobile-bottom-nav" aria-label="섹션 이동">
      {NAV_ITEMS.map((item, i) => {
        const Icon = ICONS[i]
        const isOn = active === item.idx
        return (
          <button
            key={item.idx}
            type="button"
            className={`mobile-bottom-nav__item ${isOn ? 'mobile-bottom-nav__item--active' : ''}`}
            onClick={() => go(item.idx)}
            aria-current={isOn ? 'true' : undefined}
            aria-label={item.label}
          >
            <Icon
              className="mobile-bottom-nav__icon"
              size={22}
              strokeWidth={isOn ? 2.35 : 2}
              aria-hidden
            />
            <span className="mobile-bottom-nav__label">{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
