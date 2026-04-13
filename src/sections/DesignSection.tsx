import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { DESIGN_CAT_ROWS, DESIGN_SLIDES, type PortfolioCat } from '../content/designPortfolio'
import { transitionSection, viewportOnce } from '../lib/motion'

/** 슬라이드 자동 전환 간격 (ms) */
const AUTO_SLIDE_MS = 5000
/** 카테고리 순서 (마지막 슬라이드 후 다음 탭으로 이동) */
const CAT_ORDER: PortfolioCat[] = ['online', 'offline', 'print']

export default function DesignSection() {
  const [activeCat, setActiveCat] = useState<PortfolioCat>('online')
  const [slideIdx, setSlideIdx] = useState(0)
  /** 수동 조작 시 자동 타이머만 리셋 */
  const [autoEpoch, setAutoEpoch] = useState(0)
  /** 데스크톱만 자동 슬라이드 — 모바일은 비활성 */
  const [autoSlideOk, setAutoSlideOk] = useState(false)
  const catBtnRefs = useRef<Partial<Record<PortfolioCat, HTMLButtonElement | null>>>({})
  const catTrackRef = useRef<HTMLDivElement | null>(null)
  /** 최초 마운트에서 카테고리 scrollIntoView로 페이지가 아래로 밀리지 않게 */
  const skipCatTrackScroll = useRef(true)
  const swipeX = useRef<number | null>(null)
  /** 모바일: 시안 위 일시 안내 (몇 초 후 자동 사라짐) */
  const [swipeHintOn, setSwipeHintOn] = useState(false)
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null)

  const filtered = useMemo(
    () => DESIGN_SLIDES.filter((item) => item.cat === activeCat),
    [activeCat],
  )

  const n = filtered.length

  const resetAutoTimer = useCallback(() => {
    setAutoEpoch((e) => e + 1)
  }, [])

  useEffect(() => {
    setSlideIdx(0)
  }, [activeCat])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 901px)')
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setAutoSlideOk(mq.matches && !mqReduce.matches)
    apply()
    mq.addEventListener('change', apply)
    mqReduce.addEventListener('change', apply)
    return () => {
      mq.removeEventListener('change', apply)
      mqReduce.removeEventListener('change', apply)
    }
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)')
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let hideTimer: ReturnType<typeof setTimeout> | undefined
    const sync = () => {
      if (hideTimer) clearTimeout(hideTimer)
      hideTimer = undefined
      if (!mq.matches || mqReduce.matches) {
        setSwipeHintOn(false)
        return
      }
      setSwipeHintOn(true)
      hideTimer = setTimeout(() => setSwipeHintOn(false), 4200)
    }
    sync()
    mq.addEventListener('change', sync)
    mqReduce.addEventListener('change', sync)
    return () => {
      mq.removeEventListener('change', sync)
      mqReduce.removeEventListener('change', sync)
      if (hideTimer) clearTimeout(hideTimer)
    }
  }, [])

  const openLightbox = useCallback((src: string, title: string) => {
    setLightbox({ src, title })
    setSwipeHintOn(false)
  }, [])

  const closeLightbox = useCallback(() => setLightbox(null), [])

  useEffect(() => {
    if (!lightbox) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox, closeLightbox])

  const slideMove = (dir: number) => {
    if (n <= 0) return
    setSwipeHintOn(false)
    resetAutoTimer()
    setSlideIdx((i) => (i + dir + n) % n)
  }

  const goToCategory = (cat: PortfolioCat) => {
    setSwipeHintOn(false)
    resetAutoTimer()
    setActiveCat(cat)
  }

  /* activeCat을 deps에 넣지 않음 — 인터벌이 카테고리 바뀔 때마다 리셋되며 모바일에서 이중 활성처럼 보이던 문제 방지 */
  useEffect(() => {
    if (n <= 0 || !autoSlideOk) return
    const id = window.setInterval(() => {
      setSlideIdx((current) => {
        if (current < n - 1) return current + 1
        setActiveCat((cat) => CAT_ORDER[(CAT_ORDER.indexOf(cat) + 1) % CAT_ORDER.length])
        return 0
      })
    }, AUTO_SLIDE_MS)
    return () => window.clearInterval(id)
  }, [n, autoEpoch, autoSlideOk])

  useLayoutEffect(() => {
    const track = catTrackRef.current
    const btn = catBtnRefs.current[activeCat]
    if (!track || !btn) return

    if (skipCatTrackScroll.current) {
      skipCatTrackScroll.current = false
      return
    }

    if (!window.matchMedia('(max-width: 900px)').matches) return

    const btnLeft = btn.offsetLeft
    const btnW = btn.offsetWidth
    const tw = track.clientWidth
    const maxScroll = Math.max(0, track.scrollWidth - tw)
    const target = btnLeft - tw / 2 + btnW / 2
    track.scrollTo({
      left: Math.min(maxScroll, Math.max(0, target)),
      behavior: 'smooth',
    })
  }, [activeCat])

  const portfolioThumb = (src: string, title: string) => (
    <button
      type="button"
      className="portfolio__thumb-btn"
      onClick={(e) => {
        e.stopPropagation()
        openLightbox(src, title)
      }}
      aria-label={`${title} 원본 이미지 보기`}
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
        onError={(e) => {
          e.currentTarget.style.display = 'none'
        }}
      />
    </button>
  )

  return (
    <section
      id="sec-3"
      style={{
        background: '#FFFFFF',
        padding: 'var(--section-y) 0',
        boxSizing: 'border-box',
        fontFamily: 'var(--font-body)',
      }}
    >
      <div className="work-wrap design-section-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={transitionSection}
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
            ㅡ DESIGN PORTFOLIO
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
            마케팅 크리에이티브 산출물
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
            온·오프라인 채널별로 기획·제작에 참여한 크리에이티브 산출 사례를 유형별로 정리했습니다.
          </p>
        </motion.div>

        <div className="design-portfolio-grid">
          <div className="portfolio__categories">
            <div className="portfolio__cat-track" ref={catTrackRef}>
              <div className="portfolio__cat-line" aria-hidden />
              {DESIGN_CAT_ROWS.map((row) => (
                <button
                  key={row.cat}
                  ref={(el) => {
                    catBtnRefs.current[row.cat] = el
                  }}
                  type="button"
                  className={`portfolio__cat-item ${activeCat === row.cat ? 'active' : ''}`}
                  data-cat={row.cat}
                  onClick={() => goToCategory(row.cat)}
                >
                  <div className="portfolio__cat-dot" aria-hidden />
                  <div className="portfolio__cat-text">
                    <span className="portfolio__cat-label">{row.label}</span>
                    <span className="portfolio__cat-desc">{row.desc}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div
            className="portfolio__slider-wrap"
            onTouchStart={(e) => {
              swipeX.current = e.touches[0].clientX
            }}
            onTouchEnd={(e) => {
              if (swipeX.current == null || n <= 1) {
                swipeX.current = null
                return
              }
              const dx = e.changedTouches[0].clientX - swipeX.current
              swipeX.current = null
              if (Math.abs(dx) < 44) return
              if (dx > 0) slideMove(-1)
              else slideMove(1)
            }}
          >
            <div className="portfolio__slider" id="portfolioSlider">
              {n === 0 ? (
                <div className="portfolio__slide active">
                  <div className="portfolio__slide-img" style={{ background: '#f1f5f9' }} />
                  <div className="portfolio__slide-info">
                    <span className="portfolio__slide-cat">—</span>
                    <h3 className="portfolio__slide-title">표시할 항목이 없습니다</h3>
                    <p className="portfolio__slide-sub">다른 카테고리를 선택해 주세요.</p>
                  </div>
                </div>
              ) : (
                filtered.map((item, i) => {
                  const prev = (slideIdx - 1 + n) % n
                  const cls =
                    i === slideIdx ? 'active' : i === prev ? 'prev' : ''
                  return (
                    <div
                      key={item.id}
                      className={`portfolio__slide ${cls}`}
                      data-cat={item.cat}
                      data-cursor="VIEW"
                    >
                      {item.layout === 'group' ? (
                        item.groupVariant === 'split-main-stacked' &&
                        item.images.length >= 4 ? (
                          <div className="portfolio__slide-group portfolio__slide-group--split-main">
                            <div className="portfolio__slide-group-main">
                              {portfolioThumb(item.images[0], item.title)}
                            </div>
                            <div className="portfolio__slide-group-stack">
                              {item.images.slice(1, 4).map((src) => (
                                <div
                                  key={src}
                                  className="portfolio__slide-group-cell"
                                >
                                  {portfolioThumb(src, item.title)}
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div
                            className={`portfolio__slide-group${
                              item.images.length >= 4
                                ? ' portfolio__slide-group--row4'
                                : item.images.length === 3
                                  ? ' portfolio__slide-group--row3'
                                  : ''
                            }`}
                          >
                            {item.images.map((src) => (
                              <div
                                key={src}
                                className="portfolio__slide-group-cell"
                              >
                                {portfolioThumb(src, item.title)}
                              </div>
                            ))}
                          </div>
                        )
                      ) : (
                        <div className="portfolio__slide-img">
                          {item.images[0] ? portfolioThumb(item.images[0], item.title) : null}
                        </div>
                      )}
                      <div className="portfolio__slide-info">
                        <span className="portfolio__slide-cat">{item.catLabel}</span>
                        <h3 className="portfolio__slide-title">{item.title}</h3>
                        {item.sub ? (
                          <p className="portfolio__slide-sub">{item.sub}</p>
                        ) : null}
                      </div>
                    </div>
                  )
                })
              )}
            </div>
            <div className="portfolio__slider-toolbar">
              <div className="portfolio__slider-controls">
                <button
                  type="button"
                  className="portfolio__prev"
                  aria-label="이전"
                  onClick={() => slideMove(-1)}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="portfolio__next"
                  aria-label="다음"
                  onClick={() => slideMove(1)}
                >
                  →
                </button>
              </div>
              <p className="portfolio__hint-desktop">
                좌우 화살표 버튼으로 작업물을 확인할 수 있습니다.
              </p>
            </div>
            {swipeHintOn && n > 0 ? (
              <div className="portfolio__swipe-hint-overlay" role="status">
                좌우로 밀어 작업물을 확인할 수 있습니다.
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {lightbox
        ? createPortal(
            <div
              className="portfolio-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={lightbox.title ? `${lightbox.title} 원본` : '원본 이미지'}
              onClick={closeLightbox}
            >
              <button
                type="button"
                className="portfolio-lightbox__close"
                aria-label="닫기"
                onClick={(e) => {
                  e.stopPropagation()
                  closeLightbox()
                }}
              >
                ×
              </button>
              <figure className="portfolio-lightbox__figure" onClick={(e) => e.stopPropagation()}>
                <img
                  src={lightbox.src}
                  alt=""
                  className="portfolio-lightbox__img"
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
              </figure>
            </div>,
            document.body,
          )
        : null}

      <style>{`
        .design-section-inner {
          padding-top: clamp(36px, 4vw, 52px);
          padding-bottom: clamp(36px, 4vw, 52px);
          box-sizing: border-box;
        }
        .design-portfolio-grid {
          display: grid;
          grid-template-columns: minmax(240px, 320px) 1fr;
          gap: clamp(36px, 4vw, 52px);
          align-items: start;
          margin-top: clamp(20px, 2.5vw, 28px);
        }
        .portfolio__categories {
          display: flex;
          flex-direction: column;
          width: 100%;
          max-width: 320px;
          flex-shrink: 0;
        }
        .portfolio__cat-track {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding-left: 8px;
        }
        .portfolio__cat-line {
          position: absolute;
          left: 12px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: rgba(37, 99, 255, 0.12);
          border-radius: 99px;
        }
        .portfolio__cat-item {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 18px 0;
          cursor: pointer;
          position: relative;
          z-index: 1;
          background: none;
          border: none;
          font: inherit;
          text-align: left;
          width: 100%;
        }
        .portfolio__cat-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #fff;
          border: 2px solid rgba(37, 99, 255, 0.2);
          flex-shrink: 0;
          margin-top: 5px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .portfolio__cat-text {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .portfolio__cat-label {
          font-size: 16px;
          font-weight: 700;
          color: #8892a4;
          letter-spacing: -0.02em;
          transition: color 0.25s;
        }
        .portfolio__cat-desc {
          font-size: 12px;
          color: rgba(136, 146, 164, 0.75);
          line-height: 1.55;
          max-width: 280px;
          transition: color 0.25s;
        }
        .portfolio__cat-item.active .portfolio__cat-dot,
        .portfolio__cat-item:hover .portfolio__cat-dot {
          background: #2563ff;
          border-color: #2563ff;
          box-shadow: 0 0 0 4px rgba(37, 99, 255, 0.14);
        }
        .portfolio__cat-item.active .portfolio__cat-label,
        .portfolio__cat-item:hover .portfolio__cat-label {
          color: #2563ff;
          font-weight: 700;
        }
        .portfolio__cat-item.active .portfolio__cat-desc,
        .portfolio__cat-item:hover .portfolio__cat-desc {
          color: rgba(37, 99, 255, 0.6);
        }

        .portfolio__slider-wrap {
          position: relative;
          /* 미디어(가변 비율) + 하단 텍스트 — 최소 높이만 고정 */
          min-height: 420px;
          height: auto;
        }
        .portfolio__slider {
          position: relative;
          width: 100%;
          min-height: 380px;
          overflow: hidden;
          border-radius: 16px;
          isolation: isolate;
        }
        .portfolio__slide {
          position: absolute;
          left: 0;
          right: 0;
          top: 0;
          border-radius: 16px;
          overflow: hidden;
          background: #ffffff;
          box-shadow: 0 4px 24px rgba(15, 23, 42, 0.06);
          /* 2D만 사용 — rotateY 제거로 스와이프가 덜 어색하게 */
          transition:
            transform 0.55s cubic-bezier(0.22, 1, 0.4, 1),
            opacity 0.45s cubic-bezier(0.33, 1, 0.68, 1);
          opacity: 0;
          transform: translateX(20px) scale(0.985);
          pointer-events: none;
          will-change: transform, opacity;
        }
        .portfolio__slide.active {
          opacity: 1;
          transform: translateX(0) scale(1);
          pointer-events: all;
          z-index: 2;
          position: relative;
          will-change: auto;
        }
        /* 이전 슬라이드 미리보기 제거 — 뒤 레이어 비침 방지 */
        .portfolio__slide.prev {
          opacity: 0;
          transform: translateX(-14px) scale(0.99);
          z-index: 0;
        }
        /* 비율 다른 이미지: 영역 안에서 contain + 가운데 */
        .portfolio__slide-img {
          width: 100%;
          min-height: 220px;
          max-height: min(52vh, 400px);
          height: min(52vh, 400px);
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 10px 12px;
          box-sizing: border-box;
          background: #f1f5f9;
        }
        .portfolio__thumb-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          min-height: 0;
          margin: 0;
          padding: 0;
          border: none;
          background: transparent;
          cursor: zoom-in;
          border-radius: inherit;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
        }
        .portfolio__thumb-btn:focus-visible {
          outline: 2px solid #2563ff;
          outline-offset: 2px;
        }
        .portfolio__slide-img .portfolio__thumb-btn img,
        .portfolio__slide-group-main .portfolio__thumb-btn img,
        .portfolio__slide-group-cell .portfolio__thumb-btn img {
          max-width: 100%;
          max-height: 100%;
          width: auto;
          height: auto;
          object-fit: contain;
          object-position: center;
          display: block;
          pointer-events: none;
          user-select: none;
        }
        .portfolio__slide-group {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-auto-rows: 1fr;
          gap: 8px;
          width: 100%;
          min-height: 220px;
          max-height: min(52vh, 400px);
          height: min(52vh, 400px);
          box-sizing: border-box;
          /* gap 구간이 투명하면 뒤쪽 슬라이드가 비침 → 배경으로 막음 */
          background: #f1f5f9;
        }
        /* 왼쪽 offline2 | 오른쪽 offline3·3_1·3_2 세로 스택 (행 높이 동일) */
        .portfolio__slide-group--split-main {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          align-items: stretch;
          min-height: 260px;
          max-height: min(50vh, 440px);
          height: min(50vh, 440px);
          box-sizing: border-box;
          background: #f1f5f9;
        }
        .portfolio__slide-group-main {
          min-width: 0;
          min-height: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6px;
          background: #f1f5f9;
          border-radius: 8px;
          overflow: hidden;
        }
        .portfolio__slide-group-stack {
          min-width: 0;
          min-height: 0;
          display: flex;
          flex-direction: column;
          gap: 6px;
          height: 100%;
        }
        .portfolio__slide-group-stack .portfolio__slide-group-cell {
          flex: 1 1 0;
          min-height: 0;
        }
        /* 3장 가로 1열: 5 | 5_2 | 5_3 */
        .portfolio__slide-group--row3 {
          grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-template-rows: 1fr;
          min-height: 260px;
          max-height: min(50vh, 440px);
          height: min(50vh, 440px);
        }
        /* 4장 가로 1열 */
        .portfolio__slide-group--row4 {
          grid-template-columns: repeat(4, minmax(0, 1fr));
          grid-template-rows: 1fr;
          min-height: 260px;
          max-height: min(50vh, 440px);
          height: min(50vh, 440px);
        }
        .portfolio__slide-group-cell {
          min-width: 0;
          min-height: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6px;
          background: #f1f5f9;
          border-radius: 8px;
          overflow: hidden;
        }
        .portfolio__slide-info {
          padding: 16px 20px;
          background: #fff;
        }
        .portfolio__slide-cat {
          font-size: 10px;
          font-weight: 600;
          color: #2563ff;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          font-family: var(--font-en), system-ui, sans-serif;
        }
        .portfolio__slide-title {
          font-size: 16px;
          font-weight: 700;
          color: #0a0a14;
          margin: 4px 0 2px;
          font-family: var(--font-ko), sans-serif;
        }
        .portfolio__slide-sub {
          font-size: 11px;
          color: #8892a4;
          font-family: var(--font-body);
        }
        .portfolio__slider-toolbar {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          margin-top: 14px;
          padding: 0 4px;
          box-sizing: border-box;
        }
        .portfolio__slider-controls {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          pointer-events: auto;
        }
        .portfolio__hint-desktop {
          margin: 0;
          padding: 0 8px;
          text-align: center;
          font-size: 12px;
          line-height: 1.5;
          color: rgba(37, 99, 235, 0.55);
          font-family: var(--font-body);
          letter-spacing: -0.02em;
        }
        .portfolio__prev,
        .portfolio__next {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1.5px solid rgba(37, 99, 255, 0.38);
          background: rgba(255, 255, 255, 0.97);
          color: #2563ff;
          font-size: 17px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
          box-shadow:
            0 4px 16px rgba(15, 23, 42, 0.12),
            0 0 0 1px rgba(255, 255, 255, 0.9) inset;
          flex-shrink: 0;
        }
        .portfolio__prev:hover,
        .portfolio__next:hover {
          background: #2563ff;
          color: #fff;
          border-color: #2563ff;
          box-shadow: 0 6px 20px rgba(37, 99, 255, 0.35);
        }

        .portfolio__swipe-hint-overlay {
          position: absolute;
          top: 14px;
          left: 0;
          right: 0;
          z-index: 12;
          width: max-content;
          max-width: calc(100% - 32px);
          margin-left: auto;
          margin-right: auto;
          padding: 8px 4px;
          border-radius: 0;
          background: transparent;
          color: rgba(59, 130, 246, 0.58);
          font-size: 13px;
          font-weight: 500;
          line-height: 1.45;
          text-align: center;
          font-family: var(--font-body);
          letter-spacing: -0.02em;
          border: none;
          box-shadow: none;
          text-shadow:
            0 0 12px rgba(255, 255, 255, 0.95),
            0 1px 2px rgba(255, 255, 255, 0.8);
          pointer-events: none;
          animation: portfolioSwipeHintIn 0.45s ease-out both;
        }
        @keyframes portfolioSwipeHintIn {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .portfolio__swipe-hint-overlay {
            animation: none;
            opacity: 1;
          }
        }

        .portfolio-lightbox {
          position: fixed;
          inset: 0;
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: max(12px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));
          background: rgba(15, 23, 42, 0.92);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          box-sizing: border-box;
          overscroll-behavior: contain;
        }
        .portfolio-lightbox__close {
          position: absolute;
          top: max(10px, env(safe-area-inset-top));
          right: max(10px, env(safe-area-inset-right));
          width: 44px;
          height: 44px;
          min-width: 44px;
          min-height: 44px;
          padding: 0;
          border: none;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.14);
          color: #fff;
          font-size: 26px;
          line-height: 1;
          font-weight: 400;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          touch-action: manipulation;
        }
        .portfolio-lightbox__close:hover {
          background: rgba(255, 255, 255, 0.22);
        }
        .portfolio-lightbox__figure {
          margin: 0;
          max-width: min(96vw, 1400px);
          max-height: min(88dvh, 88vh);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .portfolio-lightbox__img {
          max-width: 100%;
          max-height: min(88dvh, 88vh);
          width: auto;
          height: auto;
          object-fit: contain;
          display: block;
        }
        @media (max-width: 900px) {
          .portfolio-lightbox__figure {
            max-width: 100%;
          }
          .portfolio-lightbox__img {
            max-height: min(82dvh, 82vh);
          }
        }

        @media (max-width: 900px) {
          .portfolio__slider-toolbar {
            display: none !important;
          }
          .design-portfolio-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }
          .portfolio__categories {
            max-width: none;
            width: 100%;
          }
          /* 모바일: PC와 동일 도트·라인·라벨 — 가로 1열, 세부 설명 없음 */
          .portfolio__cat-track {
            position: relative;
            display: flex;
            flex-direction: row;
            align-items: flex-start;
            justify-content: space-between;
            gap: 4px;
            padding: 4px 8px 8px;
            padding-left: 10px;
            padding-right: 10px;
            overflow-x: auto;
            overflow-y: hidden;
            -webkit-overflow-scrolling: touch;
            scroll-behavior: smooth;
            scrollbar-width: none;
          }
          .portfolio__cat-track::-webkit-scrollbar {
            display: none;
          }
          .portfolio__cat-line {
            display: block;
            position: absolute;
            left: 14px;
            right: 14px;
            top: 26px;
            bottom: auto;
            width: auto;
            height: 2px;
            transform: none;
            background: rgba(37, 99, 255, 0.14);
          }
          .portfolio__cat-item {
            flex: 1;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            text-align: center;
            min-height: 0;
            width: auto;
            min-width: 0;
            padding: 0 4px 4px;
            box-sizing: border-box;
            background: none;
            border: none;
            gap: 8px;
            transition: color 0.25s ease;
          }
          .portfolio__cat-item:hover {
            background: none;
          }
          .portfolio__cat-item.active .portfolio__cat-label,
          .portfolio__cat-item:hover .portfolio__cat-label {
            color: #2563ff;
          }
          .portfolio__cat-dot {
            display: block;
            margin-top: 20px;
            margin-bottom: 0;
            position: relative;
            z-index: 1;
            width: 12px;
            height: 12px;
          }
          .portfolio__cat-text {
            align-items: center;
            gap: 0;
            width: 100%;
          }
          .portfolio__cat-label {
            font-size: 14px;
            letter-spacing: -0.02em;
            line-height: 1.25;
          }
          .portfolio__cat-desc {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .design-section-inner {
            padding-top: 28px !important;
            padding-bottom: 28px !important;
          }
          .portfolio__slider-wrap {
            min-height: 320px;
            padding-bottom: 12px;
            margin-bottom: 0;
          }
          .portfolio__slider {
            min-height: 300px;
          }
          .portfolio__slide-img,
          .portfolio__slide-group {
            max-height: min(48vh, 360px);
            height: min(48vh, 360px);
          }
          .portfolio__slide-group--row3 {
            grid-template-columns: repeat(3, minmax(80px, 1fr));
            max-height: min(44vh, 360px);
            height: min(44vh, 360px);
            min-height: 200px;
            overflow-x: auto;
            overflow-y: hidden;
            -webkit-overflow-scrolling: touch;
          }
          .portfolio__slide-group--row4 {
            grid-template-columns: repeat(4, minmax(68px, 1fr));
            max-height: min(44vh, 360px);
            height: min(44vh, 360px);
            min-height: 200px;
            overflow-x: auto;
            overflow-y: hidden;
            -webkit-overflow-scrolling: touch;
          }
          .portfolio__slide-group--split-main {
            max-height: min(48vh, 380px);
            height: min(48vh, 380px);
            min-height: 240px;
          }
        }
        @media (max-width: 480px) {
          .design-section-inner {
            padding-top: 22px !important;
            padding-bottom: 22px !important;
          }
          .portfolio__slider-wrap {
            min-height: 280px;
            padding-bottom: 8px;
          }
          .portfolio__slide-img,
          .portfolio__slide-group {
            max-height: min(42vh, 300px);
            height: min(42vh, 300px);
          }
          .portfolio__slide-group--row3 {
            grid-template-columns: repeat(3, minmax(88px, 110px));
            justify-content: start;
          }
          .portfolio__slide-group--row4 {
            grid-template-columns: repeat(4, minmax(72px, 88px));
            justify-content: start;
          }
        }
      `}</style>
    </section>
  )
}
