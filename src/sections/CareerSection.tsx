import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CAREER_SKILLS } from '../content/careerSkills'
import {
  easeOutSnappy,
  transitionAccordion,
  transitionSection,
  viewportOnce,
} from '../lib/motion'

const CAREER_DATA = [
  {
    period: '2024.10 - 2026.04',
    company: '주식회사 에이치솔루션',
    role: '마케팅팀 · 책임 매니저',
    tags: ['브랜드기획', '퍼포먼스(SA)', '바이럴', '팀 리딩'],
    detail: [
      '정형외과·피부과 등 브랜드 포지셔닝 및 온·오프라인 통합 마케팅 전략 수립·총괄',
      '네이버·메타 광고 세팅 및 예산 효율·전환율 최적화',
      '바이럴 마케팅 가이드라인 수립, 콘텐츠 톤앤매너 방향 리드',
      '홈페이지 IA·와이어프레임·카피 기획 및 SEO 최적화',
    ],
  },
  {
    period: '2022.05 - 2024.03',
    company: '온에어성형외과의원',
    role: '마케팅팀 · 주임',
    tags: ['브랜드기획', '웹디자인', 'SNS 콘텐츠'],
    detail: [
      'SNS 채널 운영 및 바이럴 마케팅으로 병원 브랜드 인지도·유입 증대',
      '상세페이지·카드뉴스 등 광고 콘텐츠 기획 및 디자인 제작',
      '영상 콘텐츠 기획·제작 및 모델 촬영 운영',
    ],
  },
  {
    period: '2019.01 - 2019.07',
    company: '미(美)나성형외과의원',
    role: '마케팅팀 · 사원',
    tags: ['SNS 콘텐츠', '바이럴', '웹디자인', '영상 기획'],
    detail: [
      '온·오프라인 마케팅 기획 및 실행',
      '병원 브랜딩 자료·홍보물 등 디자인 전반 담당',
    ],
  },
  {
    period: '2018.03 - 2018.11',
    company: '톡스미의원',
    role: '마케팅팀 · 사원',
    tags: ['바이럴', 'SNS 콘텐츠', '인플루언서'],
    detail: [
      '병원 바이럴 마케팅 기획 및 시술 모델 관리',
      '랜딩페이지·상세페이지·배너 등 웹 디자인 전반 담당',
    ],
  },
  {
    period: '2016.05 - 2017.07',
    company: '(주) 위제스트',
    role: '상품운영팀 · AMD',
    tags: ['상품운영지원', '프로모션 실행'],
    detail: [
      '썸네일·배너·상세페이지 등 온라인몰 디자인 제작',
      '기획전 운영·셋팅 및 신규 상품 등록',
    ],
  },
]

const CERTS = [
  { name: 'SNS광고마케터 1급', date: '2026.03 · (사)한국정보통신진흥협회' },
  { name: '2종 보통운전면허', date: '2022.10 · 경찰청' },
]

export default function CareerSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section
      id="sec-1"
      style={{
        position: 'relative',
        zIndex: 1,
        background: 'var(--blue)',
        boxSizing: 'border-box',
        width: '100%',
        height: 'auto',
        margin: 0,
        padding: 0,
        fontFamily: 'var(--font-body)',
      }}
    >
      <div className="work-wrap career-section-wrap">
          <div className="career-section-grid">
          <motion.div
            className="career-panel career-panel--main"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={transitionSection}
            style={{
              background: '#fff',
              boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
              borderRadius: '14px',
              padding: '20px 22px',
              boxSizing: 'border-box',
              minWidth: 0,
            }}
          >
            <p
              style={{
                fontSize: '16px',
                fontWeight: 700,
                color: 'var(--blue)',
                margin: 0,
                marginBottom: '16px',
                lineHeight: 1,
                fontFamily: 'var(--font-en)',
                letterSpacing: '0.06em',
                textAlign: 'left',
                textTransform: 'uppercase',
              }}
            >
              CAREER
            </p>

            <div>
              {CAREER_DATA.map((item, i) => {
                const isOpen = openIndex === i
                const isLast = i === CAREER_DATA.length - 1
                return (
                  <div
                    key={item.company}
                    className="career-entry"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '22px minmax(0, 1fr) auto',
                      gap: '10px 14px',
                      alignItems: 'start',
                      paddingBottom: isLast ? 0 : '14px',
                      marginBottom: isLast ? 0 : 0,
                    }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        minHeight: isLast ? '10px' : 'calc(100% + 2px)',
                        display: 'flex',
                        justifyContent: 'center',
                      }}
                    >
                      {!isLast ? (
                        <span
                          aria-hidden
                          style={{
                            position: 'absolute',
                            top: '9px',
                            bottom: '-18px',
                            width: '1px',
                            background: 'rgba(105, 138, 208, 0.55)',
                          }}
                        />
                      ) : null}
                      <span
                        aria-hidden
                        style={{
                          marginTop: '5px',
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: 'var(--blue)',
                          position: 'relative',
                          zIndex: 1,
                          boxShadow: '0 0 0 2px rgba(37,99,235,0.14)',
                        }}
                      />
                    </div>

                    <div style={{ minWidth: 0 }}>
                      <p
                        style={{
                          fontSize: '13px',
                          fontWeight: 600,
                          letterSpacing: '0.04em',
                          color: 'var(--gray)',
                          marginBottom: '6px',
                          fontFamily: 'var(--font-body)',
                        }}
                      >
                        {item.period}
                      </p>
                      <p
                        style={{
                          fontSize: '16px',
                          fontWeight: 700,
                          color: 'var(--dark)',
                          lineHeight: 1.35,
                          fontFamily: 'var(--font-body)',
                          marginBottom: '4px',
                          letterSpacing: '-0.02em',
                        }}
                      >
                        {item.company}
                      </p>
                      <p
                        style={{
                          fontSize: '14px',
                          fontWeight: 500,
                          color: 'var(--gray)',
                          lineHeight: 1.5,
                          fontFamily: 'var(--font-body)',
                          marginBottom: '8px',
                        }}
                      >
                        {item.role}
                      </p>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '8px',
                        }}
                      >
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              background: 'transparent',
                              color: 'var(--blue)',
                              fontSize: '12px',
                              fontWeight: 600,
                              padding: '2px 7px',
                              borderRadius: '20px',
                              border: '0.5px solid rgba(37,99,255,0.35)',
                              fontFamily: 'var(--font-body)',
                              lineHeight: 1.3,
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul
                            initial={{ opacity: 0, maxHeight: 0 }}
                            animate={{ opacity: 1, maxHeight: 2000 }}
                            exit={{ opacity: 0, maxHeight: 0 }}
                            transition={transitionAccordion}
                            style={{
                              marginTop: '10px',
                              paddingLeft: '16px',
                              overflow: 'hidden',
                            }}
                          >
                            {item.detail.map((d, j) => (
                              <li
                                key={j}
                                style={{
                                  fontSize: '14px',
                                  color: '#475569',
                                  lineHeight: 1.7,
                                  marginBottom: '4px',
                                }}
                              >
                                {d}
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>

                    <button
                      data-cursor="VIEW"
                      type="button"
                      className={isOpen ? 'career-expand-btn career-expand-btn--open' : 'career-expand-btn career-expand-btn--idle'}
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      style={{
                        width: '22px',
                        height: '22px',
                        marginTop: '2px',
                        alignSelf: 'start',
                        justifySelf: 'end',
                        borderRadius: '50%',
                        background: isOpen ? 'var(--blue)' : 'rgba(255,255,255,0.95)',
                        border: '1px solid rgba(0,0,0,0.12)',
                        color: isOpen ? 'white' : 'var(--blue)',
                        fontSize: '14px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition:
                          'background 0.28s cubic-bezier(0.16, 1, 0.3, 1), color 0.28s cubic-bezier(0.16, 1, 0.3, 1), transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                        lineHeight: 1,
                      }}
                    >
                      {isOpen ? '−' : '+'}
                    </button>
                  </div>
                )
              })}
            </div>
          </motion.div>

          <div className="career-panel career-panel--side">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ ...transitionSection, delay: 0.1 }}
              style={{
                background: 'rgba(255,255,255,0.12)',
                boxShadow: 'none',
                borderRadius: '14px',
                padding: '18px',
                boxSizing: 'border-box',
                minWidth: 0,
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <p
                style={{
                  fontSize: '16px',
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.95)',
                  margin: 0,
                  marginBottom: '12px',
                  lineHeight: 1,
                  fontFamily: 'var(--font-en)',
                  letterSpacing: '0.06em',
                  textAlign: 'left',
                  textTransform: 'uppercase',
                }}
              >
                SKILLS
              </p>
              <div className="career-skill-grid">
                {CAREER_SKILLS.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    className="career-skill-cell"
                    data-skill-label={skill.name}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.12 + idx * 0.03,
                      ease: easeOutSnappy,
                    }}
                    whileHover={{
                      scale: 1.04,
                      transition: { duration: 0.28, ease: easeOutSnappy },
                    }}
                    title={skill.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '8px',
                      overflow: 'visible',
                      position: 'relative',
                    }}
                  >
                    {skill.image ? (
                      <img
                        src={skill.image}
                        alt=""
                        style={{
                          width: '100%',
                          height: '100%',
                          maxHeight: '44px',
                          objectFit: 'contain',
                          display: 'block',
                        }}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.style.visibility = 'hidden'
                        }}
                      />
                    ) : (
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 600,
                          color: 'rgba(255,255,255,0.9)',
                          fontFamily: 'var(--font-body)',
                          textAlign: 'center',
                          lineHeight: 1.35,
                          wordBreak: 'keep-all',
                        }}
                      >
                        {skill.name}
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ ...transitionSection, delay: 0.18 }}
              style={{
                background: 'rgba(255,255,255,0.12)',
                boxShadow: 'none',
                borderRadius: '14px',
                padding: '18px',
                boxSizing: 'border-box',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <p
                style={{
                  fontSize: '16px',
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.95)',
                  marginBottom: '12px',
                  lineHeight: 1,
                  fontFamily: 'var(--font-en)',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}
              >
                CERTIFICATIONS
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {CERTS.map((cert, i) => (
                  <div
                    key={cert.name}
                    style={{
                      padding: i === 0 ? '0 0 10px' : '10px 0 0',
                      borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <p className="career-cert-name" style={{ fontSize: '11px', fontWeight: 600, color: '#fff', lineHeight: 1.35 }}>{cert.name}</p>
                    <p className="career-cert-date" style={{ fontSize: '10px', fontWeight: 500, color: 'rgba(255,255,255,0.55)', marginTop: '4px' }}>{cert.date}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
          </div>
      </div>

      <style>{`
        @keyframes careerExpandHint {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.28);
          }
          50% {
            box-shadow: 0 0 0 6px rgba(37, 99, 235, 0.07);
          }
        }
        .career-expand-btn--idle {
          animation: careerExpandHint 2.2s ease-in-out infinite;
        }
        .career-expand-btn--idle:hover {
          animation-play-state: paused;
          transform: scale(1.08);
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.18);
        }
        .career-expand-btn--open {
          animation: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .career-expand-btn--idle {
            animation: none;
          }
          .career-expand-btn--idle:hover {
            transform: none;
          }
        }

        @media (max-width: 768px) {
          .career-section-wrap {
            padding-top: 14px !important;
            padding-bottom: 24px !important;
          }
          .career-panel--main {
            padding: 14px 12px !important;
          }
          .career-entry {
            grid-template-columns: 18px minmax(0, 1fr) auto !important;
            gap: 8px 6px !important;
          }
          .career-expand-btn--idle,
          .career-expand-btn--open {
            width: 30px !important;
            height: 30px !important;
            min-width: 30px !important;
            min-height: 30px !important;
            font-size: 13px !important;
            margin-left: -4px !important;
            transform: none !important;
          }
          .career-expand-btn--idle:hover {
            transform: scale(1.05) !important;
            box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.22) !important;
          }
          /* 10개: 4 + 4 + 2 (8열 그리드) */
          .career-skill-grid {
            grid-template-columns: repeat(8, minmax(0, 1fr)) !important;
            gap: 8px !important;
          }
          .career-skill-cell:nth-child(-n + 8) {
            grid-column: span 2;
          }
          .career-skill-cell:nth-child(9) {
            grid-column: 3 / span 2;
          }
          .career-skill-cell:nth-child(10) {
            grid-column: 5 / span 2;
          }
          .career-skill-cell {
            border-radius: 18% !important;
            padding: 7px !important;
          }
          .career-skill-cell img {
            width: 40px !important;
            height: 40px !important;
            max-width: 40px !important;
            max-height: 40px !important;
            min-width: 40px !important;
            min-height: 40px !important;
            object-fit: contain;
            margin: 0 auto;
          }
          .career-cert-name {
            font-size: 13px !important;
          }
          .career-cert-date {
            font-size: 12px !important;
            margin-top: 6px !important;
          }
        }
        @media (max-width: 480px) {
          .career-section-wrap {
            padding-top: 10px !important;
            padding-bottom: 20px !important;
          }
          .career-section-grid {
            gap: 16px;
          }
          .career-panel--main {
            padding: 12px 10px !important;
          }
          .career-skill-grid {
            grid-template-columns: repeat(8, minmax(0, 1fr)) !important;
            gap: 6px !important;
          }
          .career-skill-cell:nth-child(-n + 8) {
            grid-column: span 2;
          }
          .career-skill-cell:nth-child(9) {
            grid-column: 3 / span 2;
          }
          .career-skill-cell:nth-child(10) {
            grid-column: 5 / span 2;
          }
          .career-skill-cell {
            padding: 6px !important;
          }
          .career-skill-cell img {
            width: 36px !important;
            height: 36px !important;
            max-width: 36px !important;
            max-height: 36px !important;
            min-width: 36px !important;
            min-height: 36px !important;
            object-fit: contain;
            margin: 0 auto;
          }
          .career-cert-name {
            font-size: 12px !important;
          }
          .career-cert-date {
            font-size: 11px !important;
          }
          .career-expand-btn--idle,
          .career-expand-btn--open {
            width: 28px !important;
            height: 28px !important;
            min-width: 28px !important;
            min-height: 28px !important;
            font-size: 12px !important;
            margin-left: -3px !important;
            transform: none !important;
          }
        }

        .career-section-wrap {
          padding-top: clamp(22px, 3.2vw, 40px);
          padding-bottom: clamp(28px, 4vw, 48px);
        }

        .career-section-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 220px;
          gap: 28px;
          align-items: start;
          width: 100%;
          min-width: 0;
        }

        .career-panel--side {
          display: flex;
          flex-direction: column;
          gap: 16px;
          min-width: 0;
        }

        .career-skill-grid {
          width: 100%;
          display: grid;
          /* 10개: 2열×5행 — 사이드바(220px)에서 아이콘 크기 확보 */
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }
        .career-skill-cell {
          aspect-ratio: 1;
          min-height: 0;
          /* iOS 홈 화면 아이콘 느낌 — 밝은 유리(프로스트 글래스), 배경을 더 덮어 아이콘 대비 확보 */
          border-radius: 22%;
          background: rgba(255, 255, 255, 0.48);
          backdrop-filter: blur(16px) saturate(180%);
          -webkit-backdrop-filter: blur(16px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.58);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.45),
            0 4px 14px rgba(0, 0, 0, 0.08);
        }
        .career-skill-cell::after {
          content: attr(data-skill-label);
          position: absolute;
          left: 50%;
          bottom: calc(100% + 6px);
          transform: translateX(-50%);
          padding: 5px 8px;
          border-radius: 6px;
          background: rgba(15, 23, 42, 0.95);
          color: #fff;
          font-size: 10px;
          font-weight: 600;
          font-family: var(--font-body);
          white-space: nowrap;
          pointer-events: none;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.24s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.24s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 5;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }
        .career-skill-cell:hover::after {
          opacity: 1;
          visibility: visible;
        }

        @media (min-width: 769px) {
          .career-section-grid {
            align-items: stretch;
          }
          .career-panel--side {
            height: 100%;
          }
        }

        @media (max-width: 768px) {
          .career-section-grid {
            grid-template-columns: 1fr;
          }
          .career-skill-grid {
            max-width: none;
            grid-template-columns: repeat(5, minmax(0, 1fr));
            gap: 6px;
          }
        }
        @media (max-width: 520px) {
          .career-skill-grid {
            grid-template-columns: repeat(5, minmax(0, 1fr));
            gap: 5px;
          }
        }
      `}</style>
    </section>
  )
}
