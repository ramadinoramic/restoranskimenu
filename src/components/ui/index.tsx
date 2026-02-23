'use client'

import { useState, ReactNode } from 'react'
import { C, LANGS } from '@/lib/constants'
import type { Lang } from '@/types'

// ═══ Card ═══
export function Card({
  children,
  className = '',
  style,
  ...props
}: {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
  [key: string]: any
}) {
  return (
    <div
      className={`card-hover ${className}`}
      style={{
        background: C.sf,
        border: `1px solid ${C.bd}`,
        borderRadius: C.r2,
        boxShadow: '0 1px 3px rgba(28,25,23,.04)',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}

// ═══ Label ═══
export function Lbl({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        fontSize: 10,
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        color: C.accent,
        fontWeight: 700,
        display: 'block',
        marginBottom: 12,
      }}
    >
      {children}
    </span>
  )
}

// ═══ Copy Button ═══
export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text).catch(() => {})
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        background: copied ? '#F0FDF4' : C.sa,
        border: `1px solid ${copied ? C.ok : C.bd}`,
        borderRadius: '8px',
        padding: '5px 12px',
        cursor: 'pointer',
        fontSize: 11,
        fontWeight: 500,
        color: copied ? C.ok : C.is,
      }}
    >
      {copied ? '✓ Kopirano' : '📋 Kopiraj'}
    </button>
  )
}

// ═══ Language Tabs ═══
export function LangTabs({
  active,
  onChange,
  includeAll = false,
  allowedLangs,
}: {
  active: string
  onChange: (lang: string) => void
  includeAll?: boolean
  allowedLangs?: string[]
}) {
  let tabs = LANGS.filter((l) => !allowedLangs || allowedLangs.includes(l[0]))
  const allTabs: [string, string, string, string][] = includeAll && tabs.length > 1
    ? [['all', 'SVE', '🌍', 'Svi'] as [string, string, string, string], ...tabs]
    : tabs

  return (
    <div
      style={{
        display: 'flex',
        background: C.sa,
        borderRadius: '8px',
        padding: 3,
        gap: 2,
        width: 'fit-content',
        flexWrap: 'wrap',
      }}
    >
      {allTabs.map((x) => (
        <button
          key={x[0]}
          onClick={() => onChange(x[0])}
          style={{
            padding: '5px 12px',
            border: 'none',
            background: active === x[0] ? C.sf : 'transparent',
            color: active === x[0] ? C.ink : C.im,
            fontSize: 12,
            fontWeight: active === x[0] ? 600 : 500,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            borderRadius: 6,
            boxShadow: active === x[0] ? '0 1px 3px rgba(0,0,0,.08)' : 'none',
            transition: 'all .2s',
          }}
        >
          <span style={{ fontSize: 12 }}>{x[2]}</span> {x[1]}
        </button>
      ))}
    </div>
  )
}

// ═══ Badge ═══
export function Badge({ type }: { type: string }) {
  if (type === 'season')
    return (
      <span
        style={{
          fontSize: 9,
          fontWeight: 700,
          padding: '3px 10px',
          borderRadius: 20,
          background: 'linear-gradient(135deg,#FED7AA,#FDBA74)',
          color: '#9A3412',
          letterSpacing: '.04em',
        }}
      >
        🔥 SEZONSKO
      </span>
    )
  if (type === 'daily')
    return (
      <span
        style={{
          fontSize: 9,
          fontWeight: 700,
          padding: '3px 10px',
          borderRadius: 20,
          background: 'linear-gradient(135deg,#E9D5FF,#C4B5FD)',
          color: '#5B21B6',
          letterSpacing: '.04em',
        }}
      >
        ⭐ DNEVNA
      </span>
    )
  return null
}

// ═══ PRO Badge ═══
export function ProBadge() {
  return (
    <span
      style={{
        fontSize: 8,
        fontWeight: 700,
        padding: '2px 6px',
        borderRadius: 4,
        background: `linear-gradient(135deg,${C.accent},#A07553)`,
        color: '#fff',
        letterSpacing: '.06em',
        verticalAlign: 'middle',
        marginLeft: 6,
      }}
    >
      PRO
    </span>
  )
}

// ═══ Toast ═══
export function Toast({
  message,
  type,
  onUndo,
  onClose,
}: {
  message: string
  type: 'ok' | 'error' | 'warn'
  onUndo?: () => void
  onClose: () => void
}) {
  const bg =
    type === 'error' ? '#FEF2F2' : type === 'warn' ? '#FFFBEB' : '#F0FDF4'
  const bdr = type === 'error' ? C.err : type === 'warn' ? C.warn : C.ok
  const col =
    type === 'error' ? '#991B1B' : type === 'warn' ? '#92400E' : '#166534'

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 24,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 999,
        animation: 'slideUp .3s ease',
        minWidth: 320,
        maxWidth: '90vw',
      }}
    >
      <div
        style={{
          background: bg,
          border: `1px solid ${bdr}`,
          borderRadius: 6,
          padding: '14px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          boxShadow: '0 4px 24px rgba(0,0,0,.12)',
        }}
      >
        <span style={{ fontSize: 13, color: col, flex: 1, fontWeight: 500 }}>
          {message}
        </span>
        {onUndo && (
          <button
            onClick={onUndo}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              background: 'none',
              border: `1px solid ${bdr}`,
              borderRadius: 4,
              padding: '6px 12px',
              cursor: 'pointer',
              fontSize: 12,
              fontWeight: 600,
              color: col,
            }}
          >
            ↩ Poništi
          </button>
        )}
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: col,
            opacity: 0.6,
            fontSize: 16,
          }}
        >
          ✕
        </button>
      </div>
    </div>
  )
}

// ═══ Upgrade Modal ═══
export function UpgradeModal({
  feature,
  onClose,
}: {
  feature: string
  onClose: () => void
}) {
  const features = [
    'Neograničeno jela',
    '4 jezika (HR/EN/DE/IT)',
    '100 AI generacija/mj',
    'Elegant print template',
    'Instagram + TikTok + Meta',
    'WhatsApp / Viber share',
    'Slike jela + badge-ovi',
    'Wolt / Glovo opisi',
  ]

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 300,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0,0,0,.5)',
        backdropFilter: 'blur(4px)',
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: C.r2,
          padding: 36,
          maxWidth: 440,
          width: '90%',
          textAlign: 'center',
          animation: 'slideUp .25s ease',
          boxShadow: '0 16px 64px rgba(0,0,0,.2)',
        }}
      >
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>
          Nadogradi na Sezonski
        </h3>
        <p style={{ fontSize: 14, color: C.is, lineHeight: 1.6, marginBottom: 8 }}>
          <strong>{feature}</strong> je dostupan u Sezonskom planu.
        </p>
        <p style={{ fontSize: 13, color: C.im, marginBottom: 24 }}>
          Otključaj sve mogućnosti za samo €29/mj.
        </p>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            marginBottom: 24,
            textAlign: 'left',
          }}
        >
          {features.map((f) => (
            <div
              key={f}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 13,
                color: C.is,
              }}
            >
              <span style={{ color: C.accent, fontWeight: 700 }}>✓</span>
              {f}
            </div>
          ))}
        </div>
        <button
          onClick={onClose}
          style={{
            width: '100%',
            padding: 14,
            background: C.ink,
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
            marginBottom: 8,
          }}
        >
          Nadogradi — €29/mj
        </button>
        <button
          onClick={onClose}
          style={{
            width: '100%',
            padding: 10,
            background: 'none',
            border: 'none',
            fontSize: 13,
            color: C.im,
            cursor: 'pointer',
          }}
        >
          Možda kasnije
        </button>
      </div>
    </div>
  )
}

// ═══ Pro Gate (blurred preview overlay) ═══
export function ProGate({
  children,
  feature,
  isFree,
  onUpgrade,
}: {
  children: ReactNode
  feature: string
  isFree: boolean
  onUpgrade: (feature: string) => void
}) {
  if (!isFree) return <>{children}</>

  return (
    <div style={{ position: 'relative' }}>
      <div
        style={{
          filter: 'blur(3px)',
          opacity: 0.5,
          pointerEvents: 'none',
          userSelect: 'none',
          maxHeight: '70vh',
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background:
            'linear-gradient(180deg,rgba(250,248,245,.3) 0%,rgba(250,248,245,.95) 60%)',
        }}
      >
        <div style={{ textAlign: 'center', padding: 32, maxWidth: 380 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: `linear-gradient(135deg,${C.accent},#A07553)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
              boxShadow: '0 4px 20px rgba(199,149,109,.3)',
            }}
          >
            <span style={{ fontSize: 24 }}>🔒</span>
          </div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>
            {feature}
          </h3>
          <p
            style={{
              fontSize: 14,
              color: C.is,
              lineHeight: 1.6,
              marginBottom: 24,
            }}
          >
            Ova mogućnost je dostupna u <strong>Sezonskom planu</strong>.
            Nadogradi za pristup.
          </p>
          <button
            onClick={() => onUpgrade(feature)}
            style={{
              padding: '14px 32px',
              background: C.ink,
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Nadogradi — €29/mj →
          </button>
        </div>
      </div>
    </div>
  )
}

// ═══ Spinner ═══
export function Spinner({ size = 16 }: { size?: number }) {
  return (
    <span
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        border: '2px solid rgba(255,255,255,.3)',
        borderTopColor: '#fff',
        borderRadius: '50%',
        animation: 'spin .6s linear infinite',
      }}
    />
  )
}
