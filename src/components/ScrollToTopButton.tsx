import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ChevronUp } from 'lucide-react'

const SHOW_AFTER = 480

export default function ScrollToTopButton() {
  const { pathname } = useLocation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (pathname !== '/') return

    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  if (pathname !== '/') return null

  return (
    <button
      type="button"
      className="scroll-to-top-btn"
      aria-label="맨 위로 이동"
      data-cursor="TOP"
      onClick={() => {
        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
      }}
      style={{
        position: 'fixed',
        right: 'max(16px, env(safe-area-inset-right))',
        bottom: 'max(20px, env(safe-area-inset-bottom))',
        zIndex: 199,
        touchAction: 'manipulation',
        borderRadius: '50%',
        border: '1px solid rgba(37, 99, 235, 0.35)',
        background: 'rgba(255, 255, 255, 0.96)',
        boxShadow: '0 4px 20px rgba(37, 99, 235, 0.12), 0 1px 3px rgba(15, 23, 42, 0.06)',
        color: '#2563EB',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transform: visible ? 'translateY(0)' : 'translateY(8px)',
        transition:
          'opacity 0.28s cubic-bezier(0.16, 1, 0.3, 1), transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          '0 6px 24px rgba(37, 99, 235, 0.2), 0 2px 6px rgba(15, 23, 42, 0.08)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          '0 4px 20px rgba(37, 99, 235, 0.12), 0 1px 3px rgba(15, 23, 42, 0.06)'
      }}
    >
      <ChevronUp size={22} strokeWidth={2.5} aria-hidden />
    </button>
  )
}
