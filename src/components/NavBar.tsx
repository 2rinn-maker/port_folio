import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '../content/sectionNav'
import { useActiveSectionIndex } from '../contexts/ActiveSectionContext'

export default function NavBar() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const active = useActiveSectionIndex()

  useEffect(() => {
    if (!isHome) {
      document.body.classList.remove('has-side-nav')
      return
    }
    document.body.classList.add('has-side-nav')
    return () => document.body.classList.remove('has-side-nav')
  }, [isHome])

  const handleClick = (idx: number) => {
    document.getElementById(`sec-${idx}`)?.scrollIntoView({ behavior: 'smooth' })
  }

  if (!isHome) return null

  return (
    <nav className="side-nav" id="sideNav" aria-label="섹션 이동">
      <span className="side-nav__scroll-label">SCROLL</span>

      <div className="side-nav__track">
        <div className="side-nav__track-line" aria-hidden />

        {NAV_ITEMS.map((item) => (
          <a
            key={item.idx}
            href={`#sec-${item.idx}`}
            className={`side-nav__item ${active === item.idx ? 'active' : ''}`}
            data-idx={item.idx}
            data-label={item.label}
            onClick={(e) => {
              e.preventDefault()
              handleClick(item.idx)
            }}
          >
            <div className="side-nav__dot" aria-hidden />
            <span className="side-nav__pill">{item.label}</span>
          </a>
        ))}
      </div>

      <span className="side-nav__portfolio-label">PORTFOLIO</span>
    </nav>
  )
}
