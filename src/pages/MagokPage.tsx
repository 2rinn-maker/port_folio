import { useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar'

export default function MagokPage() {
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
          마곡베스트정형외과의원
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '8px', fontSize: '16px' }}>
          2025.06 ~ 2025.12 · 월간보고서(플레이스 유입 · 스마트콜) 기준
        </p>

        <div
          style={{
            marginTop: '32px',
            background: 'rgba(255,255,255,0.04)',
            borderRadius: '24px',
            padding: '80px',
            textAlign: 'center',
          }}
        >
          <p style={{ fontSize: '28px', fontWeight: 700 }}>데이터 준비 중</p>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '10px' }}>
            마곡베스트정형외과의원 상세 성과 데이터는 업데이트 예정입니다.
          </p>
        </div>
      </main>
    </>
  )
}
