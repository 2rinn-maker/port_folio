import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

type CursorMode = 'default' | 'link' | 'button' | 'label'

const MQ = '(hover: hover) and (pointer: fine)'

function subscribeFinePointer(cb: () => void) {
  const mq = window.matchMedia(MQ)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

function getFinePointer(): boolean {
  return window.matchMedia(MQ).matches
}

function getServerFinePointer(): boolean {
  return false
}

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<CursorMode>('default')
  const [label, setLabel] = useState('')
  const pos = useRef({ x: -200, y: -200 })
  const current = useRef({ x: -200, y: -200 })
  const raf = useRef(0)

  const useCustomCursor = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointer,
    getServerFinePointer
  )

  useEffect(() => {
    if (!useCustomCursor) {
      document.body.classList.remove('custom-cursor-active')
      return
    }

    document.body.classList.add('custom-cursor-active')

    const move = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
      const el = e.target as HTMLElement
      const btn = el.closest('button')
      const link = el.closest('a[href], [role="button"]')
      const labelEl = el.closest('[data-cursor]')

      if (labelEl) {
        setMode('label')
        setLabel(labelEl.getAttribute('data-cursor') ?? '')
      } else if (btn) {
        setMode('button')
        setLabel('')
      } else if (link) {
        setMode('link')
        setLabel('')
      } else {
        setMode('default')
        setLabel('')
      }
    }

    const tick = () => {
      const follow = 0.14
      current.current.x += (pos.current.x - current.current.x) * follow
      current.current.y += (pos.current.y - current.current.y) * follow
      if (cursorRef.current) {
        cursorRef.current.style.transform =
          `translate(${current.current.x}px, ${current.current.y}px) translate(-50%, -50%)`
      }
      raf.current = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', move)
    raf.current = requestAnimationFrame(tick)

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf.current)
    }
  }, [useCustomCursor])

  const soft = mode === 'button' || mode === 'link' || mode === 'label'
  const isButton = mode === 'button' || mode === 'label'

  const softSize = isButton ? 34 : mode === 'link' ? 28 : 0
  const softBg =
    mode === 'link'
      ? `radial-gradient(circle 2.5px at 50% 50%, #2563eb 0 99%, transparent 100%),
         radial-gradient(circle 16px at 50% 50%, rgba(37, 99, 235, 0.16) 0%, rgba(37, 99, 235, 0.06) 50%, transparent 68%)`
      : `radial-gradient(circle 3px at 50% 50%, #1d4ed8 0 99%, transparent 100%),
         radial-gradient(circle 20px at 50% 50%, rgba(37, 99, 235, 0.2) 0%, rgba(37, 99, 235, 0.08) 48%, transparent 72%)`

  if (!useCustomCursor) {
    return null
  }

  return (
    <div
      ref={cursorRef}
      data-custom-cursor=""
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 9999,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 0,
      }}
    >
      <div
        style={{
          flexShrink: 0,
          transition:
            'width 0.28s cubic-bezier(0.25, 0.9, 0.35, 1), height 0.28s cubic-bezier(0.25, 0.9, 0.35, 1), opacity 0.2s ease, background 0.28s ease, box-shadow 0.28s ease, filter 0.28s ease',
          width: soft ? softSize : 7,
          height: soft ? softSize : 7,
          minWidth: soft ? softSize : 7,
          minHeight: soft ? softSize : 7,
          borderRadius: '50%',
          background: soft ? softBg : '#2563EB',
          border: soft ? 'none' : 'none',
          boxShadow: soft
            ? isButton
              ? '0 0 0 1px rgba(15, 23, 42, 0.07), 0 0 0 1px rgba(255, 255, 255, 0.65), 0 0 28px rgba(37, 99, 235, 0.2), 0 3px 10px rgba(15, 23, 42, 0.08)'
              : '0 0 0 1px rgba(15, 23, 42, 0.06), 0 0 0 1px rgba(255, 255, 255, 0.55), 0 0 22px rgba(37, 99, 235, 0.16), 0 2px 8px rgba(15, 23, 42, 0.06)'
            : '0 0 0 1px rgba(255, 255, 255, 0.95), 0 0 0 2px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.12)',
          filter: soft ? 'drop-shadow(0 1px 2px rgba(0,0,0,0.12))' : 'drop-shadow(0 1px 1px rgba(0,0,0,0.08))',
        }}
      />
      {mode === 'label' && label ? (
        <span
          style={{
            marginTop: 10,
            color: 'rgba(37, 99, 235, 0.92)',
            fontSize: '9px',
            fontWeight: 700,
            fontFamily: 'var(--font-en)',
            letterSpacing: '0.14em',
            whiteSpace: 'nowrap',
            textTransform: 'uppercase',
            background: 'rgba(255,255,255,0.94)',
            padding: '4px 9px',
            borderRadius: 999,
            border: '1px solid rgba(15, 23, 42, 0.08)',
            boxShadow:
              '0 0 0 1px rgba(255,255,255,0.8), 0 2px 14px rgba(15, 23, 42, 0.1)',
          }}
        >
          {label}
        </span>
      ) : null}
    </div>
  )
}
