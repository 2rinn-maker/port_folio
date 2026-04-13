import { useNavigate } from 'react-router-dom'
import {
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import NavBar from '../components/NavBar'

const chartData = [
  { month: '25.12', views: 1982 },
  { month: '26.1', views: 10908 },
  { month: '26.2', views: 2866 },
]

const pieColor = ['#2563EB', '#22B8CD', '#D97757', 'rgba(255,255,255,0.2)']

const pieSets = [
  {
    title: '12월',
    data: [
      { name: '형인재한의원', value: 74.8 },
      { name: '형인재한의원강남', value: 15.9 },
      { name: '강남형인재', value: 4.1 },
      { name: '기타', value: 5.2 },
    ],
  },
  {
    title: '1월',
    data: [
      { name: '형인재한의원', value: 60.6 },
      { name: '형인재한의원강남점', value: 15.8 },
      { name: '강남형인재', value: 5.7 },
      { name: '기타', value: 17.9 },
    ],
  },
  {
    title: '2월',
    data: [
      { name: '형인재한의원강남점', value: 47.1 },
      { name: '형인재한의원', value: 37.3 },
      { name: '강남형인재', value: 7.2 },
      { name: '기타', value: 8.4 },
    ],
  },
]

const kpis = [
  { label: '플레이스 조회수', value: '+450%', sub: '1,982 → 10,908' },
  { label: '강남역 한의원 순위', value: '13위', sub: '평균 순위' },
  { label: '지역 키워드 유입', value: '+31%p', sub: '유입 구조 확대' },
  { label: '유입 구조 분산', value: '-37%p', sub: '병원명 단일 검색 감소' },
]

export default function HyeonginjaePage() {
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
          형인재한의원
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '8px', fontSize: '16px' }}>
          2025.12 ~ 현재
        </p>

        <section
          className="hyeon-kpi-grid"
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
          className="hyeon-line-wrap"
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
            </LineChart>
          </ResponsiveContainer>
        </section>

        <section
          className="hyeon-pie-grid"
          style={{
            marginTop: '28px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '20px',
          }}
        >
          {pieSets.map((set) => (
            <div
              key={set.title}
              style={{
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '16px',
                padding: '16px',
                height: '320px',
              }}
            >
              <p style={{ marginBottom: '8px', fontWeight: 700 }}>{set.title}</p>
              <ResponsiveContainer width="100%" height="92%">
                <PieChart>
                  <Pie data={set.data} dataKey="value" nameKey="name" outerRadius={78}>
                    {set.data.map((entry, i) => (
                      <Cell key={entry.name} fill={pieColor[i]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ))}
        </section>

        <style>{`
          @media (max-width: 768px) {
            .hyeon-kpi-grid,
            .hyeon-pie-grid {
              grid-template-columns: 1fr !important;
            }
            .hyeon-line-wrap {
              height: 200px !important;
            }
          }
        `}</style>
      </main>
    </>
  )
}
