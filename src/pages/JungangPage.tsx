import { useNavigate } from 'react-router-dom'
import type { CSSProperties } from 'react'
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import NavBar from '../components/NavBar'

const chartData = [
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
]

const kpis = [
  { label: '핵심 키워드 평균 순위', value: '2위', sub: '신대방삼거리역·상도동 정형외과' },
  { label: '전화 문의', value: '3.4배', sub: '72건 → 242건' },
  { label: '플레이스 조회수', value: '+105%', sub: '개원 1개월 성장률' },
  { label: '전화 연결 성공률', value: '92%', sub: '219건 / 239건' },
]

export default function JungangPage() {
  const navigate = useNavigate()

  return (
    <>
      <NavBar />
      <main
        style={{
          background: '#0f1117',
          padding: 'clamp(100px, 10vh, 120px) clamp(20px, 5vw, 80px) 80px',
          color: 'white',
          minHeight: '100vh',
          boxSizing: 'border-box',
          fontFamily: 'var(--font-body)',
        }}
      >
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={{
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'white',
            borderRadius: '999px',
            padding: '8px 14px',
            cursor: 'pointer',
          }}
        >
          ← 목록으로
        </button>

        <h1 style={{ marginTop: '24px', fontSize: 'clamp(36px,4vw,56px)', fontWeight: 700 }}>
          중앙탑정형외과의원
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '8px', fontSize: '16px' }}>
          2024.12 ~ 현재
        </p>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '14px' }}>
          {['Naver SEO', 'Place Ranking', '스마트콜', '플레이스광고'].map((tag) => (
            <span
              key={tag}
              style={{
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '999px',
                padding: '6px 12px',
                fontSize: '12px',
                color: 'rgba(255,255,255,0.75)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <section
          className="jungang-kpi-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '20px',
            marginTop: '28px',
          }}
        >
          {kpis.map((item) => (
            <div
              key={item.label}
              style={{
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '16px',
                padding: '32px',
              }}
            >
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>{item.label}</p>
              <p style={{ fontSize: '40px', fontWeight: 700, marginTop: '8px' }}>{item.value}</p>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', marginTop: '6px' }}>
                {item.sub}
              </p>
            </div>
          ))}
        </section>

        <section
          className="jungang-chart-wrap"
          style={{
            marginTop: '28px',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '16px',
            padding: '24px',
            height: '300px',
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.45)" />
              <YAxis stroke="rgba(255,255,255,0.45)" />
              <Tooltip />
              <Line type="monotone" dataKey="views" stroke="#2563EB" strokeWidth={2} />
              <Line type="monotone" dataKey="calls" stroke="#22B8CD" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </section>

        <section style={{ marginTop: '28px' }}>
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr>
                {['키워드', '월간 검색량', '초기 순위', '현재 순위'].map((head) => (
                  <th
                    key={head}
                    style={{
                      color: 'rgba(255,255,255,0.4)',
                      fontSize: '12px',
                      textTransform: 'uppercase',
                      borderBottom: '1px solid rgba(255,255,255,0.1)',
                      textAlign: 'left',
                      padding: '12px 20px',
                    }}
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={cellStyle}>신대방삼거리역 정형외과</td>
                <td style={cellStyle}>430</td>
                <td style={cellStyle}>6위</td>
                <td style={cellStyle}>2위</td>
              </tr>
              <tr>
                <td style={cellStyle}>상도동 정형외과</td>
                <td style={cellStyle}>730</td>
                <td style={cellStyle}>11위</td>
                <td style={cellStyle}>2위</td>
              </tr>
            </tbody>
          </table>
        </section>

        <style>{`
          @media (max-width: 768px) {
            .jungang-kpi-grid {
              grid-template-columns: 1fr !important;
            }
            .jungang-chart-wrap {
              height: 200px !important;
            }
          }
        `}</style>
      </main>
    </>
  )
}

const cellStyle: CSSProperties = {
  color: 'white',
  fontSize: '16px',
  padding: '16px 20px',
  borderBottom: '1px solid rgba(255,255,255,0.06)',
}
