/**
 * Framer Motion 공통 — 섹션 인·아코디언·호버 등에서 동일한 “무게감” 유지
 */
/** 스크롤 인: 끝 구간이 길게 감속 (ease-out expo 류) */
export const easeOutReveal = [0.16, 1, 0.3, 1] as const

/** 짧은 인터랙션(호버 등) */
export const easeOutSnappy = [0.22, 1, 0.36, 1] as const

export const viewportOnce = { once: true, margin: '-60px' } as const

export const transitionSection = {
  duration: 0.7,
  ease: easeOutReveal,
} as const

export const transitionHero = {
  duration: 0.75,
  ease: easeOutReveal,
} as const

export const transitionFooter = {
  duration: 0.65,
  ease: easeOutReveal,
} as const

/** 경력 상세 펼침 — height:auto 대신 maxHeight로 레이아웃 튐 완화 */
export const transitionAccordion = {
  duration: 0.52,
  ease: easeOutReveal,
} as const
