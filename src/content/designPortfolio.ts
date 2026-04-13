/**
 * Design 포트폴리오 — 카테고리: 온라인 / 오프라인 / 인쇄물
 * 이미지는 `public/images/portfolio/...` 에 두고 아래 경로와 맞춥니다.
 */

export type PortfolioCat = 'online' | 'offline' | 'print'

export type DesignSlide = {
  id: string
  cat: PortfolioCat
  catLabel: string
  title: string
  sub?: string
  /** 그룹: 2장(1×2) · 4장(가로 4열) */
  layout: 'single' | 'group'
  images: string[]
  /**
   * layout=group 일 때만
   * split-main-stacked: [0] 왼쪽 큰 이미지, [1]~[3] 오른쪽 세로 스택(전체 높이는 왼쪽 열에 맞춤)
   */
  groupVariant?: 'split-main-stacked'
}

const BASE = '/images/portfolio'

export const DESIGN_CAT_ROWS: {
  cat: PortfolioCat
  label: string
  desc: string
}[] = [
  {
    cat: 'online',
    label: '온라인',
    desc: '네이버 플레이스 콘텐츠 및 온라인 광고 소재 제작',
  },
  {
    cat: 'offline',
    label: '오프라인',
    desc: '오프라인 홍보물 시안 제작(판촉물, 지하철,버스 광고물 등)',
  },
  {
    cat: 'print',
    label: '인쇄물',
    desc: '원내안내물 및 소모유인물 제작',
  },
]

/** 온라인 — `public/images/portfolio/online` 실제 파일명과 동기화 */
const onlineSlides: DesignSlide[] = [
  {
    id: 'online-naver-a',
    cat: 'online',
    catLabel: 'ONLINE',
    layout: 'group',
    images: [`${BASE}/online/naver_01.png`, `${BASE}/online/naver_02.png`],
    title: '네이버 플레이스 썸네일',
  },
  {
    id: 'online-naver-b',
    cat: 'online',
    catLabel: 'ONLINE',
    layout: 'group',
    images: [`${BASE}/online/naver_03.png`, `${BASE}/online/naver_04.png`],
    title: '네이버 플레이스 썸네일',
  },
  {
    id: 'online-carrot-a',
    cat: 'online',
    catLabel: 'ONLINE',
    layout: 'group',
    images: [`${BASE}/online/carrot_01.png`, `${BASE}/online/carrot_02.png`,],
    title: '당근마켓 광고 소재 • 심의용 / 미심의용',
  },
  {
    id: 'online-carrot-b',
    cat: 'online',
    catLabel: 'ONLINE',
    layout: 'single',
    images: [`${BASE}/online/carrot_03.png`],
    title: '당근마켓 광고 소재 • 심의용',
  },
  {
    id: 'online-01',
    cat: 'online',
    catLabel: 'ONLINE',
    layout: 'single',
    images: [`${BASE}/online/online_01.jpg`],
    title: '메타 광고 소재 • 심의용',
  },
]

/** 오프라인 — `public/images/portfolio/offline` 실제 파일명과 동기화 */
const offlineSlides: DesignSlide[] = [
  {
    id: 'offline-1',
    cat: 'offline',
    catLabel: 'OFFLINE',
    layout: 'group',
    images: [`${BASE}/offline/offline1.png`, `${BASE}/offline/offline1_1.png`],
    title: '오프라인 판촉물(부채)',
  },
  {
    id: 'offline-2',
    cat: 'offline',
    catLabel: 'OFFLINE',
    layout: 'group',
    groupVariant: 'split-main-stacked',
    images: [
      `${BASE}/offline/offline2.png`,
      `${BASE}/offline/offline3.png`,
      `${BASE}/offline/offline3_1.png`,
      `${BASE}/offline/offline3_2.png`,
    ],
    title: '오프라인 판촉물(각티슈,물티슈)',
  },
  {
    id: 'offline-4',
    cat: 'offline',
    catLabel: 'OFFLINE',
    layout: 'group',
    images: [
      `${BASE}/offline/offline4.png`,
      `${BASE}/offline/offline4_1.png`,
      `${BASE}/offline/offline4_2.png`,
      `${BASE}/offline/offline4_3.png`,
    ],
    title: '오프라인 광고물(실내/외 엑스배너)',
  },
  {
    id: 'offline-5',
    cat: 'offline',
    catLabel: 'OFFLINE',
    layout: 'group',
    images: [
      `${BASE}/offline/offline5.png`,
      `${BASE}/offline/offline5_2.png`,
      `${BASE}/offline/offline5_3.png`,
    ],
    title: '오프라인 광고물(전단지[양면], 지하철 포스터)',
  },
  {
    id: 'offline-6',
    cat: 'offline',
    catLabel: 'OFFLINE',
    layout: 'single',
    images: [`${BASE}/offline/offline7.png`],
    title: '오프라인 광고물(현수막)',
  },
]

/** 인쇄물 — `public/images/portfolio/print` 실제 파일명과 동기화 */
const printSlides: DesignSlide[] = [
  {
    id: 'print-1',
    cat: 'print',
    catLabel: 'PRINT',
    layout: 'group',
    images: [`${BASE}/print/print1.png`, `${BASE}/print/print1_1.png`],
    title: '소모유인물(초진환자문진표)',
  },
  {
    id: 'print-2',
    cat: 'print',
    catLabel: 'PRINT',
    layout: 'group',
    images: [`${BASE}/print/print2.png`, `${BASE}/print/print2_1.png`],
    title: '소모유인물(환자발급용 예약증)',
  },
  {
    id: 'print-4',
    cat: 'print',
    catLabel: 'PRINT',
    layout: 'group',
    images: [`${BASE}/print/print4.png`, `${BASE}/print/print4_1.png`],
    title: '소모유인물(수술 동의서)',
  },
  {
    id: 'print-5',
    cat: 'print',
    catLabel: 'PRINT',
    layout: 'group',
    images: [`${BASE}/print/print5.png`, `${BASE}/print/print5_1.png`],
    title: '소모유인물(치료 동의서)',
  },
  {
    id: 'print-6',
    cat: 'print',
    catLabel: 'PRINT',
    layout: 'single',
    images: [`${BASE}/print/print6.png`],
    title: '원내안내물(견인치료 주의사항)',
  },
]

export const DESIGN_SLIDES: DesignSlide[] = [
  ...onlineSlides,
  ...offlineSlides,
  ...printSlides,
]
