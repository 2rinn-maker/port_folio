import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { HERO_CHARACTER_SRC, HERO_NAME_FONT_SIZE, HERO_SCROLL_HINT } from '../content/hero'
import { transitionHero, viewportOnce } from '../lib/motion'

export default function HeroSection() {
  const [characterImgFailed, setCharacterImgFailed] = useState(false)

  return (
    <section
      id="sec-0"
      className="hero"
      style={{
        position: 'relative',
        zIndex: 2,
        width: '100%',
        /* 본문 --bg(#f0f2f8)와 구분되도록 블루 틴트를 분명히 */
        backgroundColor: '#e8f0fc',
        backgroundImage:
          'radial-gradient(ellipse 110% 75% at 92% -8%, rgba(37, 99, 255, 0.22), transparent 52%), radial-gradient(ellipse 95% 70% at -5% 102%, rgba(37, 99, 255, 0.14), transparent 50%), linear-gradient(185deg, #d4e2fb 0%, #eef3fc 38%, #ffffff 100%)',
        minHeight: 'auto',
        marginBottom: 0,
        padding: 'var(--section-y) 0',
        boxSizing: 'border-box',
        overflow: 'visible',
      }}
    >
      <div className="work-wrap hero-section-wrap">
        <div
          className={`hero-layout ${characterImgFailed ? 'hero-layout--no-character' : ''}`}
        >
          <motion.div
            className="hero__left"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={transitionHero}
            style={{
              position: 'relative',
              minWidth: 0,
              paddingBottom: '20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            <p
              className="hero__tagline"
              style={{
                fontSize: '32px',
                fontWeight: 500,
                color: '#8892A4',
                marginBottom: '4px',
                fontFamily: 'var(--font-body)',
              }}
            >
              The Value Maker,
            </p>
            <p
              className="hero__name"
              style={{
                fontSize: HERO_NAME_FONT_SIZE,
                fontWeight: 900,
                color: '#2563FF',
                lineHeight: 1.05,
                marginBottom: '12px',
                fontFamily: 'var(--font-ko)',
              }}
            >
              이수림 입니다.
            </p>
            <p
              className="hero__meta"
              style={{
                fontSize: '18px',
                color: '#8892A4',
                fontWeight: 500,
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '8px',
                lineHeight: 1.35,
                fontFamily: 'var(--font-ko)',
              }}
            >
              <span className="hero__meta-text">1998.12.28 | 서울시 금천구 |</span>
              <span
                className="hero__badge"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#2563FF',
                  color: '#fff',
                  fontSize: '18px',
                  fontWeight: 700,
                  padding: '4px 12px',
                  borderRadius: '20px',
                  lineHeight: 1,
                  fontFamily: 'var(--font-ko)',
                  boxSizing: 'border-box',
                  flexShrink: 0,
                }}
              >
                7년차 마케터
              </span>
            </p>
            <p
              className="hero__desc"
              style={{
                marginTop: '20px',
                fontSize: '14px',
                color: '#64748b',
                lineHeight: 1.9,
                maxWidth: '360px',
                fontFamily: 'var(--font-body)',
                whiteSpace: 'pre-line',
              }}
            >
              {`병·의원 중심 온·오프라인 마케팅 7년.\n전략 기획부터 실행까지 전 과정을 주도합니다.\n\n마케팅 · 디자인 · SEO · 브랜딩 — 데이터 기반으로\n타겟과 채널에 맞는 콘텐츠로 실질적인 성과를 만듭니다.`}
            </p>
          </motion.div>

          <motion.div
            className="hero__character-col"
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ ...transitionHero, delay: 0.12 }}
            style={{
              width: characterImgFailed ? '400px' : '574px',
              maxWidth: '100%',
              flexShrink: 0,
            }}
          >
            <div id="character-box" className="hero__character">
              {!characterImgFailed ? (
                <img
                  src={HERO_CHARACTER_SRC}
                  alt="캐릭터"
                  onError={() => setCharacterImgFailed(true)}
                />
              ) : null}
            </div>
          </motion.div>

          <motion.div
            className="hero__scroll-row"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ ...transitionHero, delay: 0.45 }}
            style={{ pointerEvents: 'none' }}
          >
            <button
              type="button"
              className="hero-scroll-hint__btn"
              aria-label="다음 섹션으로 이동"
              data-cursor="SCROLL"
              onClick={() => {
                const prefersReduced =
                  typeof window !== 'undefined' &&
                  window.matchMedia('(prefers-reduced-motion: reduce)').matches
                document.getElementById('sec-1')?.scrollIntoView({
                  behavior: prefersReduced ? 'auto' : 'smooth',
                  block: 'start',
                })
              }}
              style={{ pointerEvents: 'auto' }}
            >
              <span className="hero-scroll-hint__label">{HERO_SCROLL_HINT}</span>
              <span className="hero-scroll-hint__chevrons" aria-hidden>
                <ChevronDown className="hero-scroll-hint__ch hero-scroll-hint__ch--1" size={22} strokeWidth={2.2} />
                <ChevronDown className="hero-scroll-hint__ch hero-scroll-hint__ch--2" size={22} strokeWidth={2.2} />
              </span>
            </button>
          </motion.div>
        </div>
      </div>

      <style>{`
        .hero-section-wrap {
          padding-top: clamp(24px, 3vw, 40px);
          padding-bottom: clamp(24px, 3vw, 40px);
        }
        .hero-layout {
          display: grid;
          grid-template-columns: 2fr 500px;
          grid-template-rows: auto auto;
          grid-template-areas:
            "heroLeft heroChar"
            "heroScroll heroChar";
          column-gap: 48px;
          row-gap: 14px;
          align-items: start;
        }
        .hero__left {
          grid-area: heroLeft;
          box-sizing: border-box;
          padding-inline: clamp(8px, 2.4vw, 36px);
        }
        .hero__character-col {
          grid-area: heroChar;
          align-self: end;
        }
        .hero__scroll-row {
          grid-area: heroScroll;
          box-sizing: border-box;
          padding-inline: clamp(8px, 2.4vw, 36px);
        }
        .hero-layout--no-character {
          grid-template-columns: 1fr 400px;
        }
        /* 캐릭터: 박스/클리핑 없음 — 열 위치·폭만 유지 */
        .hero__character {
          overflow: visible;
          width: 100%;
          max-width: 500px;
          margin-left: auto;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          background: none;
          border: none;
          box-sizing: border-box;
          position: relative;
          z-index: 1;
          --hero-char-img-width: 105%;
          --hero-char-translate-x: -4%;
          --hero-float-duration: 3.2s;
          --hero-float-y: -11px;
        }
        /* 발밑 접촉 그림자 — 부드러운 타원 + 블러 (부유 시 멀어질수록 퍼지고 옅어짐) */
        .hero__character::after {
          content: '';
          position: absolute;
          left: 50%;
          bottom: -8px;
          width: 78%;
          max-width: 380px;
          height: 36px;
          transform: translateX(-50%);
          background: radial-gradient(
            ellipse 100% 100% at 50% 50%,
            rgba(37, 99, 255, 0.22) 0%,
            rgba(15, 23, 42, 0.14) 42%,
            transparent 72%
          );
          filter: blur(12px);
          pointer-events: none;
          z-index: 0;
          transform-origin: center center;
          animation: heroCharacterShadow var(--hero-float-duration) ease-in-out infinite;
        }
        /* 유리/광택 바닥 느낌 — 발 아래 은은한 하이라이트·반사 */
        .hero__character::before {
          content: '';
          position: absolute;
          left: 50%;
          bottom: 2px;
          width: 62%;
          max-width: 300px;
          height: 44px;
          transform: translateX(-50%) scaleY(0.38);
          transform-origin: center bottom;
          border-radius: 50%;
          background: linear-gradient(
            to top,
            rgba(255, 255, 255, 0.55) 0%,
            rgba(219, 234, 254, 0.28) 35%,
            transparent 100%
          );
          opacity: 0.55;
          pointer-events: none;
          z-index: 1;
          animation: heroCharacterGloss var(--hero-float-duration) ease-in-out infinite;
        }
        .hero__character img {
          position: relative;
          z-index: 2;
          width: var(--hero-char-img-width);
          max-width: 100%;
          height: auto;
          object-fit: contain;
          object-position: center bottom;
          display: block;
          animation: heroCharacterFloat var(--hero-float-duration) ease-in-out infinite;
        }
        @keyframes heroCharacterFloat {
          0%,
          100% {
            transform: translateX(var(--hero-char-translate-x)) translateY(0);
          }
          50% {
            transform: translateX(var(--hero-char-translate-x)) translateY(var(--hero-float-y));
          }
        }
        @keyframes heroCharacterShadow {
          0%,
          100% {
            opacity: 1;
            transform: translateX(-50%) scale(1, 1);
            filter: blur(12px);
          }
          50% {
            opacity: 0.62;
            transform: translateX(-50%) scale(1.14, 0.92);
            filter: blur(17px);
          }
        }
        @keyframes heroCharacterGloss {
          0%,
          100% {
            opacity: 0.55;
            transform: translateX(-50%) scaleY(0.38);
          }
          50% {
            opacity: 0.36;
            transform: translateX(-50%) scaleY(0.3);
          }
        }
        /* 날짜·위치 텍스트와 배지 세로 정렬 — 라인박스·굵은 글꼴 광학 보정 */
        .hero__meta-text {
          display: inline-flex;
          align-items: center;
          line-height: 1.35;
        }
        .hero-scroll-hint__btn {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
          margin: 0;
          padding: 8px 0 0;
          border: none;
          background: transparent;
          cursor: pointer;
          color: #94a3b8;
          font-family: var(--font-body);
          transition: color 0.25s ease;
        }
        .hero-scroll-hint__btn:hover,
        .hero-scroll-hint__btn:focus-visible {
          color: #2563eb;
          outline: none;
        }
        .hero-scroll-hint__label {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.04em;
        }
        .hero-scroll-hint__chevrons {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          margin-top: -2px;
          margin-left: -2px;
        }
        .hero-scroll-hint__ch {
          display: block;
          margin: -10px 0;
          opacity: 0.45;
          animation: heroScrollChevron 1.6s ease-in-out infinite;
        }
        .hero-scroll-hint__ch--1 { animation-delay: 0s; }
        .hero-scroll-hint__ch--2 { animation-delay: 0.2s; opacity: 0.75; }
        @keyframes heroScrollChevron {
          0%, 100% { transform: translateY(0); opacity: 0.35; }
          50% { transform: translateY(6px); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-scroll-hint__ch {
            animation: none;
            opacity: 0.65;
          }
          .hero__character img {
            animation: none !important;
            transform: translateX(var(--hero-char-translate-x)) !important;
          }
          .hero__character::after {
            animation: none !important;
            opacity: 1 !important;
            transform: translateX(-50%) !important;
            filter: blur(12px) !important;
          }
          .hero__character::before {
            animation: none !important;
            opacity: 0.55 !important;
            transform: translateX(-50%) scaleY(0.38) !important;
          }
        }
        @media (max-width: 860px) {
          .hero__tagline {
            font-size: clamp(18px, 4.8vw, 26px) !important;
          }
          .hero__name {
            font-size: clamp(30px, 8vw, 46px) !important;
          }
          .hero__meta {
            font-size: 14px !important;
            gap: 6px !important;
          }
          .hero__badge {
            font-size: 12px !important;
            padding: 2px 9px !important;
          }
          /* 모바일·태블릿: 캐릭터·그림자 여백 + 커리어와 간격 축소 */
          section.hero {
            padding-top: clamp(16px, 4vw, 28px) !important;
            padding-bottom: clamp(18px, 7vw, 36px) !important;
          }
          .hero-section-wrap {
            padding: clamp(16px, 4vw, 22px) 0 clamp(16px, 6vw, 32px) !important;
          }
          .hero-layout {
            grid-template-columns: 1fr;
            grid-template-rows: auto auto auto;
            grid-template-areas:
              "heroLeft"
              "heroChar"
              "heroScroll";
            row-gap: clamp(12px, 3.5vw, 20px);
            column-gap: 0;
          }
          .hero__character-col {
            width: 100% !important;
            max-width: 100%;
            display: flex;
            justify-content: center;
          }
          .hero__left {
            padding-bottom: 4px !important;
            padding-inline: clamp(10px, 5.5vw, 40px) !important;
          }
          .hero__scroll-row {
            display: flex !important;
            justify-content: center !important;
            padding-inline: clamp(10px, 5.5vw, 40px) !important;
          }
          .hero__desc {
            margin-top: 14px !important;
            max-width: 100% !important;
          }
          .hero-scroll-hint__btn {
            align-items: center !important;
          }
          .hero__character {
            max-width: min(100%, 300px);
            margin-left: auto !important;
            margin-right: auto !important;
            --hero-char-translate-x: 0%;
            --hero-float-y: -6px;
            --hero-char-img-width: 100%;
          }
          .hero__character img {
            width: 100% !important;
            max-width: min(280px, 72vw) !important;
            height: auto !important;
            margin-left: auto !important;
            margin-right: auto !important;
          }
        }
        @media (max-width: 480px) {
          .hero__tagline {
            font-size: 16px !important;
          }
          .hero__name {
            font-size: clamp(26px, 9vw, 34px) !important;
            margin-bottom: 8px !important;
          }
          .hero__meta {
            font-size: 13px !important;
          }
          .hero__badge {
            font-size: 11px !important;
            padding: 2px 8px !important;
          }
          section.hero {
            padding-top: 12px !important;
            padding-bottom: clamp(20px, 9vw, 34px) !important;
          }
          .hero-section-wrap {
            padding: 12px 0 clamp(18px, 7vw, 32px) !important;
          }
          .hero-layout {
            row-gap: 12px;
          }
          .hero__left {
            padding-inline: clamp(8px, 4.5vw, 28px) !important;
          }
          .hero__scroll-row {
            padding-inline: clamp(8px, 4.5vw, 28px) !important;
          }
          .hero__desc {
            font-size: 13px !important;
            line-height: 1.82 !important;
            margin-top: 12px !important;
          }
          .hero__character {
            max-width: min(100%, 268px);
            --hero-float-y: -5px;
          }
          .hero__character img {
            max-width: min(252px, 68vw) !important;
          }
          .hero-scroll-hint__label {
            font-size: 12px;
          }
        }
      `}</style>
    </section>
  )
}
