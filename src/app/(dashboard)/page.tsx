'use client'

import { useRouter } from 'next/navigation'
import { useAppStore } from '@/lib/store'
import { C, PLANS } from '@/lib/constants'
import { Card, Lbl } from '@/components/ui'

export default function DashboardPage() {
  const router = useRouter()
  const { user, restaurant, items } = useAppStore()
  const plan = PLANS[user?.plan || 'free'] || PLANS.free
  const activeItems = items.filter((i) => i.is_active).length

  const stats = [
    { label: 'Jela', value: items.length, sub: `${activeItems} aktivno` },
    { label: 'AI generacije', value: user?.ai_used || 0, sub: `${plan.aiGens - (user?.ai_used || 0)} preostalo` },
    { label: 'QR skeniranja', value: '—', sub: 'Povezano s Supabase' },
    { label: 'Jezici', value: (restaurant?.languages || ['hr']).length, sub: (restaurant?.languages || ['hr']).map((l) => l.toUpperCase()).join(' · ') },
  ]

  const quickActions = [
    { label: 'Generiraj opis', desc: 'AI na 4 jezika', path: '/dashboard/generator' },
    { label: 'Social / Dnevni', desc: 'IG, Meta, TikTok', path: '/dashboard/social' },
    { label: 'QR meni', desc: 'Pregled za goste', path: '/dashboard/qr' },
    { label: 'Print meni', desc: 'Printaj jelovnik', path: '/dashboard/print' },
  ]

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 6 }}>
          Dobrodošli, {user?.name || 'korisniče'} 👋
        </h1>
        <p style={{ fontSize: 13, color: C.im }}>
          {restaurant?.name || 'Vaš restoran'} · {restaurant?.city || ''}
        </p>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 28 }}>
        {stats.map((s) => (
          <Card key={s.label} style={{ padding: 20 }}>
            <Lbl>{s.label}</Lbl>
            <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "'DM Mono', monospace" }}>
              {s.value}
            </div>
            <div style={{ fontSize: 11, color: C.im, marginTop: 4 }}>{s.sub}</div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Lbl>Brze akcije</Lbl>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
        {quickActions.map((qa) => (
          <button
            key={qa.label}
            onClick={() => router.push(qa.path)}
            style={{
              padding: '20px 16px',
              background: C.sf,
              border: `1px solid ${C.bd}`,
              borderRadius: C.r2,
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all .2s',
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{qa.label}</div>
            <div style={{ fontSize: 12, color: C.im }}>{qa.desc}</div>
          </button>
        ))}
      </div>

      {/* Plan Info */}
      <Card style={{ padding: 20, marginTop: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <Lbl>Vaš plan</Lbl>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{plan.name}</div>
            <div style={{ fontSize: 12, color: C.im, marginTop: 4 }}>
              {user?.ai_used || 0} / {plan.aiGens} AI generacija korišteno
            </div>
          </div>
          <div style={{ height: 4, width: 200, background: C.bl, borderRadius: 2, overflow: 'hidden' }}>
            <div
              style={{
                width: `${Math.min(100, ((user?.ai_used || 0) / plan.aiGens) * 100)}%`,
                height: '100%',
                background: `linear-gradient(90deg,${C.accent},${C.ink})`,
                borderRadius: 2,
              }}
            />
          </div>
        </div>
      </Card>
    </div>
  )
}
