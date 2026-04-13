import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { transitionSection, viewportOnce } from '../lib/motion'

type TabId = 'sa' | 'brand'

type HospitalData = {
  id: string
  name: string
  path: string
  period: string
  tags: string[]
  approach: string
  chartData: Array<{ month: string; views?: number; calls?: number; mapShare?: number }>
  // 차트에서 하이라이트할 구간 (성과가 가장 잘 나온 구간)
  highlightRange?: { start: string; end: string; label: string }
  kpis: Array<{ label: string; value: string }>
  insight: string
}

const HOSPITALS: HospitalData[] = [
  {
    id: 'jungang',
    name: '중앙탑정형외과의원',
    path: '/work/jungang',
    period: '2024.12 ~ 2025.11',
    tags: ['Naver Place SEO', 'Place Ranking', '스마트콜', '플레이스광고'],
    approach:
      '개원 직후 플레이스 유입의 94%가 병원명 직접 검색에 집중된 구조였습니다. 신규 환자가 병원을 발견할 수 있는 경로가 사실상 없는 상태에서, 지역 탐색 의도가 있는 키워드에 예산을 집중하는 방향으로 플레이스 광고를 전면 재편했습니다. 단순 노출량을 늘리는 것이 아닌, 신대방삼거리역·상도동 정형외과 등 실제 검색 수요가 있는 키워드에서 상위 노출을 확보하고 블로그·지도와 연동해 유입 채널을 다층화했습니다. 광고 집행 초기부터 오가닉 유입 구조를 함께 설계한 덕분에, 이후 조회수가 안정화된 구간에서도 전화 문의는 꾸준히 증가했습니다.',
    chartData: [
      { month: '24.12', views: 8388, calls: 72 },
      { month: '25.1', views: 17205, calls: 113 },
      { month: '25.2', views: 14262, calls: 125 },
      { month: '25.3', views: 10567, calls: 207 },
      { month: '25.4', views: 10659, calls: 217 },
      { month: '25.5', views: 4320, calls: 225 },
      { month: '25.6', views: 3569, calls: 235 },
      { month: '25.7', views: 3727, calls: 216 },
      { month: '25.8', views: 3220, calls: 215 },
      { month: '25.9', views: 3296, calls: 214 },
      { month: '25.10', views: 4195, calls: 229 },
      { month: '25.11', views: 4100, calls: 239 },
    ],
    // 조회수 안정화 이후에도 전화 문의가 꾸준히 우상향한 구간 강조
    highlightRange: { start: '25.3', end: '25.11', label: '오가닉 전환 안정 구간' },
    kpis: [
      { label: '핵심 키워드 평균 순위', value: '2위' },
      { label: '전화 문의 성장', value: '3.4배' },
      { label: '전화 연결 성공률', value: '92%' },
      { label: '오가닉 유입 유지', value: '13개월' },
    ],
    insight:
      '이 케이스의 핵심은 조회수가 아닌 전화 문의의 흐름입니다. 플레이스 조회수가 피크 이후 안정화된 구간에서도 전화 문의는 오히려 증가했습니다. 광고 집행 초기에 오가닉 유입 구조를 함께 설계한 결과로, 단기 퍼포먼스에 그치지 않고 유입 구조 자체를 바꾼 것이 이 프로젝트의 실질적인 성과입니다.',
  },
  {
    id: 'magok',
    name: '마곡베스트정형외과의원',
    path: '/work/magok',
    // 동일 월간보고서: 플레이스 월간 유입 + 네이버 스마트콜 「총 통화 수」(6/16 가입 이후 월별). 25.6은 6월 중순~말 구간 포함.
    period: '2025.06 ~ 2025.12',
    tags: ['Naver Place SEO', 'Place Ranking', '스마트콜', '당근광고'],
    approach:
      '마곡·방화·공항동은 단일 지역명으로는 커버리지가 부족한 복합 상권입니다. 신방화역·마곡동·공항동 정형외과 키워드를 각각 최적화해 권역 전반에서 상위 노출을 확보하는 멀티-구역 전략을 수립했습니다. 플레이스 광고가 닿지 않는 생활권 이용자를 잡기 위해 당근 검색 및 피드 광고를 병행했고, 브랜드명과 지역명 유입이 고르게 분포되도록 키워드 구조를 설계했습니다. 네이버 스마트콜로 실제 통화·매장 연결까지 같은 보고서에서 월별로 함께 추적했습니다. 하반기 재집행 이후 플레이스 월간 유입은 12월 14,045건까지 확대되었고, 스마트콜 월간 통화는 10월 379건까지 올라 유입과 문의가 함께 움직이는 흐름을 확인했습니다.',
    chartData: [
      { month: '25.6', views: 4025, calls: 150 },
      { month: '25.7', views: 6750, calls: 335 },
      { month: '25.8', views: 6261, calls: 342 },
      { month: '25.9', views: 6047, calls: 331 },
      { month: '25.10', views: 7982, calls: 379 },
      { month: '25.11', views: 9733, calls: 309 },
      { month: '25.12', views: 14045, calls: 348 },
    ],
    highlightRange: { start: '25.10', end: '25.12', label: '하반기 유입 회복·고점 구간' },
    kpis: [
      { label: '핵심 키워드 순위', value: '1위' },
      { label: '플레이스 유입 증가(9→12월)', value: '+132%' },
      { label: '월간 유입 최고(12월)', value: '14,045건' },
      { label: '스마트콜 월간 통화(피크)', value: '379건' },
    ],
    insight:
      '3개 권역을 단일 전략이 아닌 권역별 키워드로 나눠 공략한 것이 핵심 판단이었습니다. 하반기 재집행 이후 플레이스 월간 유입이 빠르게 회복·성장한 것은 앞서 구축한 키워드 구조와 오가닉 기반이 살아 있었기 때문입니다. 그래프의 유입은 월간보고서 「플레이스 조회수」, 통화는 같은 보고서의 네이버 스마트콜 「총 통화 수」로 맞췄습니다. 스마트콜은 2025년 6월 16일 기능 시작 이후 월별로 집계되며, 6월 수치는 해당 월 전체가 아닌 가입 이후 구간이 포함됩니다.',
  },
  {
    id: 'hyeonjae',
    name: '형인재한의원',
    path: '/work/hyeonjae',
    period: '2025.12 ~ 2026.02 (2월 19일까지 집계)',
    tags: ['브랜드 포지셔닝', '카페 콘텐츠', '마케팅 가이드라인', 'Naver Place'],
    approach:
      '형인재한의원은 기존 "다이어트 한의원"이 주는 공장형 이미지를 벗어나, 검사 기반으로 체계적으로 진행하는 다이어트 전문 한의원으로 포지셔닝하는 것이 필요하다고 판단했습니다. 고급 인바디·혈액 검사·피부 분석 장비를 단순 장비 홍보가 아닌 "데이터로 설계하는 다이어트"라는 새로운 카테고리로 재해석했습니다. 병원명을 전면에 내세우기보다 카페에 "다이어트 한의원 고르는 기준이 바뀌고 있다"는 메시지를 단계적으로 심어 소비자의 선택 기준을 형인재 쪽으로 이동시키는 구조로 접근했습니다. 인플루언서·체험단·카페 성과를 통합 시트로 관리하며 톤앤매너·금지 표현·후기 요청 방식을 정리한 전용 마케팅 가이드라인을 제작해 운영팀이 동일한 포지셔닝을 일관되게 실행할 수 있는 체계까지 구축했습니다.',
    // 플레이스 성과 보고서: 유입 채널(%) 중 네이버 지도 — 25.12 / 26.1 / 26.2(2/19까지)
    chartData: [
      { month: '25.12', mapShare: 31.97 },
      { month: '26.1', mapShare: 18.62 },
      { month: '26.2', mapShare: 37.37 },
    ],
    kpis: [
      { label: '유입 채널 믹스 개선', value: '↓37%p' },
      { label: '지도 키워드 유입 증가', value: '+31%p' },
      { label: '강남역한의원 순위', value: 'Top10' },
      { label: '플레이스 유입 (1월)', value: '10,908건' },
    ],
    insight:
      '이 프로젝트의 핵심은 카테고리 경쟁에서 벗어나는 것이었습니다. "다이어트 한의원" 안에서 싸우는 대신 "검사 기반 맞춤 다이어트"라는 포지셔닝을 직접 설계해 소비자의 선택 기준 자체를 바꿨습니다. 병원명 단일 검색 의존도가 74%에서 37%로 낮아진 것은 광고 효율이 아닌 브랜드 콘텐츠가 만든 구조 변화입니다. 플레이스 성과 보고서 기준 네이버 지도 유입 비중은 월별로 변동하며, 지도·검색 기반 탐색이 함께 늘어나는 흐름을 그래프로 확인할 수 있습니다. 마케팅 가이드라인과 통합 성과 시트를 직접 제작해 단발성 캠페인이 아닌 지속 가능한 운영 체계를 구축한 것이 이 케이스의 실질적 성과입니다.',
  },
]

const PERFORMANCE_HOSPITALS = HOSPITALS.filter((h) => h.id !== 'hyeonjae')
const HYEONJAE_BRAND = HOSPITALS.find((h) => h.id === 'hyeonjae')!

const BRAND_KPIS = [
  { label: '유입 채널 믹스 개선', value: '↓37%p' },
  { label: '지도 키워드 유입 증가', value: '+31%p' },
  { label: '강남역한의원 순위', value: 'Top10' },
  { label: '플레이스 유입 (1월)', value: '10,908건' },
]

function scrollToId(id: string) {
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function parseKpiValue(raw: string) {
  const match = raw.match(/^([^0-9-]*)(-?\d+(?:\.\d+)?)(.*)$/)
  if (!match) return null
  return {
    prefix: match[1],
    number: Number(match[2]),
    suffix: match[3],
    decimals: (match[2].split('.')[1] || '').length,
  }
}

const KPI_VALUE_GRADIENT =
  'linear-gradient(120deg, #8ec5ff 0%, #4f8dff 45%, #2563EB 100%)'

function KpiValue({ value, gradient = false }: { value: string; gradient?: boolean }) {
  const parsed = parseKpiValue(value)
  const [display, setDisplay] = useState(parsed ? 0 : Number.NaN)

  useEffect(() => {
    if (!parsed) return
    const target = parsed.number
    const duration = 1100
    const start = performance.now()
    let raf = 0
    const run = (time: number) => {
      const progress = Math.min((time - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(target * eased)
      if (progress < 1) raf = requestAnimationFrame(run)
    }
    raf = requestAnimationFrame(run)
    return () => cancelAnimationFrame(raf)
  }, [parsed?.number])

  const textValue = parsed
    ? `${parsed.prefix}${display.toFixed(parsed.decimals).replace(/\.0+$/, '')}${parsed.suffix}`
    : value

  const grad = gradient ? KPI_VALUE_GRADIENT : 'none'

  return (
    <p
      className="work-kpi-value"
      style={{
        fontSize: 'clamp(28px, 3vw, 40px)',
        fontWeight: 900,
        color: gradient ? 'transparent' : 'white',
        lineHeight: 1,
        fontFamily: 'var(--font-en)',
        marginTop: '4px',
        background: grad,
        backgroundClip: gradient ? 'text' : 'border-box',
        WebkitBackgroundClip: gradient ? 'text' : 'border-box',
      }}
    >
      {textValue}
    </p>
  )
}

const CHART_METRIC_VIEWS = '월간 유입수'
const CHART_METRIC_CALLS = '월간 통화수'
const CHART_METRIC_MAP = '네이버 지도 유입 비중'

const tooltipFormatter = (value: any, name: any) => {
  const n = String(name)
  if (n.includes('지도') || n.includes('비중')) {
    return [`${Number(value ?? 0).toFixed(1)}%`, n]
  }
  return [`${Number(value ?? 0).toLocaleString()}건`, n]
}

const tickFill = 'rgba(255,255,255,0.72)'
const chartMarginBase = { top: 8, right: 12, left: 8, bottom: 4 }

function formatYAxisTick(v: number) {
  if (!Number.isFinite(v)) return ''
  if (v >= 10000) return `${Math.round(v / 1000)}k`
  if (v >= 1000) return `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k`
  return String(v)
}

function formatPercentAxisTick(v: number) {
  if (!Number.isFinite(v)) return ''
  return `${Math.round(v)}%`
}

export default function WorkSection() {
  const [chartCompact, setChartCompact] = useState(false)
  const [activeTab, setActiveTab] = useState<TabId>('sa')
  const [activeHospital, setActiveHospital] = useState(PERFORMANCE_HOSPITALS[0].id)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const apply = () => setChartCompact(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])
  const selected = useMemo(
    () =>
      PERFORMANCE_HOSPITALS.find((h) => h.id === activeHospital) ?? PERFORMANCE_HOSPITALS[0],
    [activeHospital]
  )

  const hasCallsSeries = useMemo(
    () => selected.chartData.some((d) => d.calls !== undefined),
    [selected.chartData]
  )

  const tickFs = chartCompact ? 10 : 11

  const workLineChartMargin = useMemo(
    () => ({
      ...chartMarginBase,
      top: chartCompact ? 4 : chartMarginBase.top + 6,
      bottom: chartCompact ? 26 : 30,
      left: chartCompact ? 2 : chartMarginBase.left + 4,
      right: hasCallsSeries ? (chartCompact ? 40 : 36) : chartMarginBase.right + 4,
    }),
    [hasCallsSeries, chartCompact]
  )

  const brandChartMargin = useMemo(
    () => ({
      ...chartMarginBase,
      top: chartCompact ? 4 : chartMarginBase.top + 6,
      bottom: chartCompact ? 26 : 30,
      left: chartCompact ? 2 : chartMarginBase.left + 4,
      right: chartMarginBase.right + 4,
    }),
    [chartCompact]
  )

  const brandMapData = HYEONJAE_BRAND.chartData

  useEffect(() => {
    const hero = document.getElementById('sec-0')
    const workSa = document.getElementById('work-sa')
    const workBrand = document.getElementById('work-brand')
    if (!hero || !workSa || !workBrand) return

    const syncTabFromScroll = () => {
      const heroRect = hero.getBoundingClientRect()
      const atFirstScreen =
        window.scrollY < 140 ||
        (heroRect.top >= -120 && heroRect.bottom > window.innerHeight * 0.38)
      if (atFirstScreen) {
        setActiveTab('sa')
        return
      }

      const saRect = workSa.getBoundingClientRect()
      const brandRect = workBrand.getBoundingClientRect()
      const anchorY = window.innerHeight * 0.4

      if (brandRect.top <= anchorY && brandRect.bottom > 72) {
        setActiveTab('brand')
        return
      }
      if (saRect.top <= anchorY && saRect.bottom > 72) {
        setActiveTab('sa')
        return
      }
    }

    window.addEventListener('scroll', syncTabFromScroll, { passive: true })
    syncTabFromScroll()
    return () => window.removeEventListener('scroll', syncTabFromScroll)
  }, [])

  return (
    <section
      id="sec-2"
      style={{
        background: 'var(--bg)',
        padding: 'var(--section-y) 0',
        boxSizing: 'border-box',
        fontFamily: 'var(--font-body)',
      }}
    >
      <div className="work-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={transitionSection}
          style={{ marginBottom: '16px' }}
        >
          <p
            className="work-section-eyebrow"
            style={{
              color: 'rgba(37,99,235,0.6)',
              fontSize: '13px',
              letterSpacing: '0.2em',
              marginBottom: '12px',
              fontFamily: 'var(--font-en)',
            }}
          >
            ㅡ MARKETING RESULTS
          </p>
          <h2
            className="work-section-title"
            style={{
              color: 'var(--blue)',
              fontSize: 'clamp(36px,4vw,52px)',
              fontWeight: 700,
              lineHeight: 1.15,
              fontFamily: 'var(--font-ko)',
            }}
          >
            마케팅 인사이트
          </h2>
          <p
            className="work-section-lead"
            style={{
              color: 'rgba(18,46,107,0.62)',
              fontSize: '16px',
              marginTop: '12px',
              lineHeight: 1.6,
              fontFamily: 'var(--font-body)',
            }}
          >
            플레이스·퍼포먼스 등 실제 집행 지표를 바탕으로, 전략 수립부터 실행·최적화까지의 흐름과 판단 근거를 요약했습니다.
          </p>
          <div className="work-hero-tabs" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
            <button
              type="button"
              onClick={() => {
                setActiveTab('sa')
                scrollToId('work-sa')
              }}
              style={{
                background: activeTab === 'sa' ? '#2563EB' : '#ffffff',
                border: '1px solid',
                borderColor: '#2563EB',
                borderRadius: '999px',
                padding: '10px 24px',
                color: activeTab === 'sa' ? 'white' : '#2563EB',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              01 PERFORMANCE (SA)
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('brand')
                scrollToId('work-brand')
              }}
              style={{
                background: activeTab === 'brand' ? '#2563EB' : '#ffffff',
                border: '1px solid',
                borderColor: '#2563EB',
                borderRadius: '999px',
                padding: '10px 24px',
                color: activeTab === 'brand' ? 'white' : '#2563EB',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              02 BRAND STRATEGY
            </button>
          </div>
        </motion.div>

        {/* ── PERFORMANCE (SA) ── */}
        <motion.section
          id="work-sa"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={transitionSection}
        >
          <article
            className="work-dark-card"
            style={{
              background: '#1B1D22',
              borderRadius: '16px',
              padding: 'var(--card-pad)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {/* 헤더 */}
            <div
              className="work-sa-header-wrap"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ minWidth: 0 }}>
                <h3 className="work-card-title" style={{ color: 'white', fontSize: '28px', fontWeight: 700, fontFamily: 'var(--font-ko)' }}>
                  01 PERFORMANCE (SA)
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '6px', fontSize: '14px' }}>
                  {selected.name} · {selected.period}
                </p>
              </div>
              <div className="work-sa-hospital-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'flex-end' }}>
                {PERFORMANCE_HOSPITALS.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setActiveHospital(h.id)}
                    style={{
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '999px',
                      padding: '8px 16px',
                      fontSize: '13px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      background:
                        selected.id === h.id ? '#2563EB' : 'rgba(255,255,255,0.08)',
                      color:
                        selected.id === h.id ? 'white' : 'rgba(255,255,255,0.6)',
                    }}
                  >
                    {h.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 태그 */}
            <div className="work-card-tags" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '14px' }}>
              {selected.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: 'rgba(255,255,255,0.7)',
                    fontSize: '12px',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Approach */}
            <p
              className="work-eyebrow-label"
              style={{
                marginTop: '22px',
                color: 'rgba(255,255,255,0.4)',
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-en)',
              }}
            >
              Approach
            </p>
            <p className="work-body-copy" style={{ marginTop: '10px', color: 'rgba(255,255,255,0.7)', fontSize: '15px', lineHeight: 1.8 }}>
              {selected.approach}
            </p>

            {/* 차트 */}
            <div
              className="work-line-chart"
              style={{
                marginTop: '24px',
                background: 'rgba(255,255,255,0.04)',
                borderRadius: '12px',
                height: '300px',
                padding: '12px 16px 14px',
                boxSizing: 'border-box',
                border: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {selected.chartData.length > 0 && (
                <>
                  <p
                    style={{
                      flexShrink: 0,
                      margin: '0 0 6px 2px',
                      fontSize: '11px',
                      lineHeight: 1.55,
                      color: 'rgba(255,255,255,0.48)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {hasCallsSeries ? (
                      <>
                        <span style={{ color: 'rgba(147,197,253,0.95)' }}>가로</span> 월별 ·{' '}
                        <span style={{ color: 'rgba(147,197,253,0.95)' }}>좌측 세로</span> {CHART_METRIC_VIEWS} ·{' '}
                        <span style={{ color: 'rgba(94,234,212,0.9)' }}>우측 세로</span> {CHART_METRIC_CALLS}
                      </>
                    ) : (
                      <>
                        <span style={{ color: 'rgba(147,197,253,0.95)' }}>가로</span> 월별 ·{' '}
                        <span style={{ color: 'rgba(147,197,253,0.95)' }}>세로</span> {CHART_METRIC_VIEWS}
                      </>
                    )}
                  </p>
                  <div style={{ flex: 1, minHeight: 0, width: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={selected.chartData} margin={workLineChartMargin}>
                    <defs>
                      <linearGradient id="workSaViewsFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563EB" stopOpacity={0.28} />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      stroke="rgba(255,255,255,0.08)"
                      strokeDasharray="4 4"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: tickFill, fontSize: tickFs }}
                      tickLine={false}
                      tickMargin={chartCompact ? 6 : 10}
                      axisLine={{ stroke: 'rgba(255,255,255,0.2)' }}
                      stroke="rgba(255,255,255,0.35)"
                      minTickGap={chartCompact ? 6 : 28}
                      interval="preserveStartEnd"
                      angle={chartCompact ? -22 : 0}
                      textAnchor={chartCompact ? 'end' : 'middle'}
                      height={chartCompact ? 46 : undefined}
                    />
                    <YAxis
                      yAxisId="views"
                      width={chartCompact ? 48 : 56}
                      tickFormatter={formatYAxisTick}
                      tick={{ fill: tickFill, fontSize: tickFs }}
                      tickLine={false}
                      axisLine={{ stroke: 'rgba(255,255,255,0.2)' }}
                      stroke="rgba(255,255,255,0.35)"
                    />
                    {hasCallsSeries && (
                      <YAxis
                        yAxisId="calls"
                        orientation="right"
                        width={chartCompact ? 40 : 44}
                        tickFormatter={(v) => (Number.isFinite(v) ? String(Math.round(v)) : '')}
                        tick={{ fill: 'rgba(34,184,205,0.85)', fontSize: tickFs }}
                        tickLine={false}
                        axisLine={{ stroke: 'rgba(34,184,205,0.35)' }}
                        stroke="rgba(34,184,205,0.45)"
                      />
                    )}
                    <Tooltip
                      contentStyle={{
                        background: 'rgba(15,17,23,0.97)',
                        border: '1px solid rgba(255,255,255,0.14)',
                        borderRadius: '8px',
                        color: 'white',
                        fontSize: '13px',
                      }}
                      labelStyle={{ color: 'rgba(255,255,255,0.75)' }}
                      formatter={tooltipFormatter}
                    />
                    {selected.highlightRange && (
                      <ReferenceArea
                        yAxisId="views"
                        x1={selected.highlightRange.start}
                        x2={selected.highlightRange.end}
                        fill="rgba(37,99,235,0.08)"
                        stroke="rgba(37,99,235,0.25)"
                        strokeWidth={1}
                        label={{
                          value: selected.highlightRange.label,
                          position: 'insideTopRight',
                          fill: 'rgba(37,99,235,0.6)',
                          fontSize: 10,
                          fontFamily: 'var(--font-en)',
                        }}
                      />
                    )}
                    <Area
                      yAxisId="views"
                      type="natural"
                      dataKey="views"
                      stroke="none"
                      fill="url(#workSaViewsFill)"
                      isAnimationActive
                      animationDuration={1000}
                      animationEasing="ease-out"
                    />
                    <Line
                      yAxisId="views"
                      type="natural"
                      dataKey="views"
                      stroke="#2563EB"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      dot={false}
                      activeDot={{ r: 5, strokeWidth: 0, fill: '#93C5FD' }}
                      name={CHART_METRIC_VIEWS}
                      isAnimationActive
                      animationDuration={1000}
                      animationEasing="ease-out"
                    />
                    {hasCallsSeries && (
                      <Line
                        yAxisId="calls"
                        type="natural"
                        dataKey="calls"
                        stroke="#22B8CD"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        dot={false}
                        activeDot={{ r: 5, strokeWidth: 0, fill: '#5EEAD4' }}
                        name={CHART_METRIC_CALLS}
                        strokeDasharray="5 3"
                        connectNulls
                        isAnimationActive
                        animationDuration={1000}
                        animationEasing="ease-out"
                      />
                    )}
                  </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </>
              )}
            </div>

            {/* 범례 */}
            {hasCallsSeries && (
              <div
                className="work-chart-legend"
                style={{
                  display: 'flex',
                  gap: '20px',
                  marginTop: '12px',
                  fontSize: '12px',
                  color: 'rgba(255,255,255,0.5)',
                  fontFamily: 'var(--font-en)',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '20px', height: '2px', background: '#2563EB', display: 'inline-block' }} />
                  {CHART_METRIC_VIEWS}
                  <span style={{ opacity: 0.6 }}>· 좌측</span>
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span
                    style={{
                      width: '20px',
                      height: '2px',
                      background: '#22B8CD',
                      display: 'inline-block',
                      borderTop: '2px dashed #22B8CD',
                    }}
                  />
                  {CHART_METRIC_CALLS}
                  <span style={{ opacity: 0.6 }}>· 우측</span>
                </span>
              </div>
            )}

            {/* KPI 박스 */}
            <div
              className="work-sa-kpi-grid"
              style={{
                marginTop: '18px',
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '12px',
              }}
            >
              {selected.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="work-kpi-cell"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '12px',
                    padding: '24px',
                  }}
                >
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>{kpi.label}</p>
                  <KpiValue value={kpi.value} gradient />
                </div>
              ))}
            </div>

            {/* Insight */}
            <p
              className="work-eyebrow-label"
              style={{
                marginTop: '24px',
                color: 'rgba(255,255,255,0.4)',
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-en)',
              }}
            >
              Insight
            </p>
            <p className="work-body-copy" style={{ marginTop: '10px', color: 'rgba(255,255,255,0.7)', fontSize: '15px', lineHeight: 1.8 }}>
              {selected.insight}
            </p>
          </article>
        </motion.section>

        {/* ── BRAND STRATEGY ── */}
        <motion.section
          id="work-brand"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={transitionSection}
          style={{ marginTop: '16px' }}
        >
          <article
            className="work-dark-card"
            style={{
              background: '#1B1D22',
              borderRadius: '16px',
              padding: 'var(--card-pad)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <h3 className="work-card-title" style={{ color: 'white', fontSize: '28px', fontWeight: 700, fontFamily: 'var(--font-ko)' }}>02 BRAND STRATEGY</h3>
            <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '6px', fontSize: '14px' }}>
              {HYEONJAE_BRAND.name} · {HYEONJAE_BRAND.period}
            </p>

            {/* 태그 */}
            <div className="work-card-tags" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '14px' }}>
              {HYEONJAE_BRAND.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: 'rgba(255,255,255,0.7)',
                    fontSize: '12px',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Approach */}
            <p
              className="work-eyebrow-label"
              style={{
                marginTop: '22px',
                color: 'rgba(255,255,255,0.4)',
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-en)',
              }}
            >
              Approach
            </p>
            <p className="work-body-copy" style={{ marginTop: '10px', color: 'rgba(255,255,255,0.7)', fontSize: '15px', lineHeight: 1.8 }}>
              {HYEONJAE_BRAND.approach}
            </p>

            {/* 차트 — 네이버 지도 유입 비중 (플레이스 유입 채널 %) */}
            <div
              className="work-line-chart work-brand-chart"
              style={{
                marginTop: '24px',
                background: 'rgba(255,255,255,0.04)',
                borderRadius: '12px',
                height: '300px',
                padding: '12px 16px 14px',
                boxSizing: 'border-box',
                border: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {brandMapData.length > 0 && (
                <>
                  <p
                    style={{
                      flexShrink: 0,
                      margin: '0 0 6px 2px',
                      fontSize: '11px',
                      lineHeight: 1.55,
                      color: 'rgba(255,255,255,0.48)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    <span style={{ color: 'rgba(52,211,153,0.95)' }}>가로</span> 월별 ·{' '}
                    <span style={{ color: 'rgba(52,211,153,0.95)' }}>세로</span> {CHART_METRIC_MAP} (플레이스 유입 채널 기준)
                  </p>
                  <div style={{ flex: 1, minHeight: 0, width: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={brandMapData} margin={brandChartMargin}>
                        <defs>
                          <linearGradient id="workBrandMapFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#34D399" stopOpacity={0.32} />
                            <stop offset="100%" stopColor="#34D399" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid
                          stroke="rgba(255,255,255,0.08)"
                          strokeDasharray="4 4"
                          vertical={false}
                        />
                        <XAxis
                          dataKey="month"
                          tick={{ fill: tickFill, fontSize: tickFs }}
                          tickLine={false}
                          tickMargin={chartCompact ? 6 : 10}
                          axisLine={{ stroke: 'rgba(255,255,255,0.2)' }}
                          stroke="rgba(255,255,255,0.35)"
                          minTickGap={chartCompact ? 8 : 28}
                          interval="preserveStartEnd"
                          angle={chartCompact ? -18 : 0}
                          textAnchor={chartCompact ? 'end' : 'middle'}
                          height={chartCompact ? 44 : undefined}
                        />
                        <YAxis
                          width={chartCompact ? 44 : 48}
                          domain={[0, 50]}
                          tickFormatter={formatPercentAxisTick}
                          tick={{ fill: 'rgba(52,211,153,0.95)', fontSize: tickFs }}
                          tickLine={false}
                          axisLine={{ stroke: 'rgba(52,211,153,0.35)' }}
                          stroke="rgba(52,211,153,0.45)"
                        />
                        <Tooltip
                          contentStyle={{
                            background: 'rgba(15,17,23,0.97)',
                            border: '1px solid rgba(255,255,255,0.14)',
                            borderRadius: '8px',
                            color: 'white',
                            fontSize: '13px',
                          }}
                          labelStyle={{ color: 'rgba(255,255,255,0.75)' }}
                          formatter={tooltipFormatter}
                        />
                        <Area
                          type="natural"
                          dataKey="mapShare"
                          stroke="none"
                          fill="url(#workBrandMapFill)"
                          isAnimationActive
                          animationDuration={1000}
                          animationEasing="ease-out"
                        />
                        <Line
                          type="natural"
                          dataKey="mapShare"
                          stroke="#34D399"
                          strokeWidth={2.5}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          dot={false}
                          activeDot={{ r: 5, strokeWidth: 0, fill: '#6EE7B7' }}
                          name={CHART_METRIC_MAP}
                          isAnimationActive
                          animationDuration={1000}
                          animationEasing="ease-out"
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </>
              )}
            </div>

            <div
              className="work-chart-legend work-chart-legend--single"
              style={{
                display: 'flex',
                gap: '20px',
                marginTop: '12px',
                fontSize: '12px',
                color: 'rgba(255,255,255,0.5)',
                fontFamily: 'var(--font-en)',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span
                  style={{
                    width: '20px',
                    height: '2px',
                    background: '#34D399',
                    display: 'inline-block',
                  }}
                />
                {CHART_METRIC_MAP}
              </span>
            </div>

            {/* KPI 박스 */}
            <div
              className="work-brand-kpi-grid"
              style={{
                marginTop: '24px',
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '12px',
              }}
            >
              {BRAND_KPIS.map((kpi) => (
                <div
                  key={kpi.label}
                  className="work-kpi-cell"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '12px',
                    padding: '24px',
                  }}
                >
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>{kpi.label}</p>
                  <KpiValue value={kpi.value} gradient />
                </div>
              ))}
            </div>

            {/* Insight */}
            <p
              className="work-eyebrow-label"
              style={{
                marginTop: '24px',
                color: 'rgba(255,255,255,0.4)',
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-en)',
              }}
            >
              Insight
            </p>
            <p className="work-body-copy" style={{ marginTop: '10px', color: 'rgba(255,255,255,0.7)', fontSize: '15px', lineHeight: 1.8 }}>
              {HYEONJAE_BRAND.insight}
            </p>
          </article>
        </motion.section>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .work-section-eyebrow {
            font-size: 11px !important;
            letter-spacing: 0.14em !important;
            margin-bottom: 8px !important;
          }
          .work-section-title {
            font-size: clamp(24px, 6.5vw, 34px) !important;
            line-height: 1.18 !important;
          }
          .work-section-lead {
            font-size: 13px !important;
            margin-top: 8px !important;
          }
          .work-hero-tabs {
            flex-direction: column;
            align-items: stretch;
            margin-top: 16px !important;
            gap: 8px !important;
          }
          .work-hero-tabs button {
            width: 100%;
            min-height: 40px;
            padding-top: 9px;
            padding-bottom: 9px;
            padding-left: 14px;
            padding-right: 14px;
            font-size: 12px !important;
            box-sizing: border-box;
          }
          .work-card-title {
            font-size: clamp(17px, 4.8vw, 22px) !important;
            line-height: 1.25 !important;
          }
          .work-kpi-value {
            font-size: clamp(22px, 5.5vw, 30px) !important;
          }
          .work-sa-header-wrap {
            flex-direction: column;
            align-items: stretch !important;
          }
          .work-sa-hospital-row {
            justify-content: flex-start !important;
          }
          .work-sa-hospital-row button {
            min-height: 36px;
            padding-left: 10px;
            padding-right: 10px;
            font-size: 12px !important;
          }
          .work-chart-legend {
            flex-wrap: wrap;
            gap: 10px 18px !important;
          }
          .work-sa-kpi-grid,
          .work-brand-kpi-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .work-kpi-cell {
            padding: 16px 14px !important;
          }
          .work-line-chart,
          .work-brand-chart {
            height: 300px !important;
            min-height: 260px !important;
            margin-top: 18px !important;
            padding: 11px 12px 13px !important;
          }
          .work-dark-card {
            border-radius: 14px !important;
            padding: 14px 12px !important;
          }
          .work-card-tags {
            margin-top: 10px !important;
          }
          .work-eyebrow-label {
            margin-top: 16px !important;
          }
          .work-body-copy {
            margin-top: 8px !important;
          }
          .work-sa-kpi-grid,
          .work-brand-kpi-grid {
            margin-top: 14px !important;
          }
        }
        @media (max-width: 480px) {
          .work-section-title {
            font-size: clamp(22px, 6.5vw, 28px) !important;
          }
          .work-hero-tabs button {
            font-size: 11px !important;
            min-height: 38px;
          }
          .work-kpi-value {
            font-size: clamp(20px, 6vw, 26px) !important;
          }
          .work-sa-kpi-grid,
          .work-brand-kpi-grid {
            grid-template-columns: 1fr !important;
          }
          .work-kpi-cell {
            padding: 12px 10px !important;
          }
          .work-kpi-cell p:first-child {
            font-size: 11px !important;
          }
          .work-line-chart,
          .work-brand-chart {
            height: 270px !important;
            min-height: 240px !important;
            margin-top: 16px !important;
            padding: 10px 10px 12px !important;
          }
          .work-dark-card {
            border-radius: 12px !important;
            padding: 12px 10px !important;
          }
        }
      `}</style>
    </section>
  )
}
