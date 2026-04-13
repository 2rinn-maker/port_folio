import { useLayoutEffect } from 'react'

/** 새로고침·최초 진입 시 항상 상단(HERO)부터 보이도록 — 브라우저 스크롤 복원 비활성 */
export default function HomeScrollReset() {
  useLayoutEffect(() => {
    try {
      window.history.scrollRestoration = 'manual'
    } catch {
      /* ignore */
    }
    window.scrollTo(0, 0)
  }, [])
  return null
}
