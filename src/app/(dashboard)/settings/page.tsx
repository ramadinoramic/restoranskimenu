'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import { useAppStore } from '@/lib/store'
import { C, PLANS } from '@/lib/constants'
import { Card, Lbl } from '@/components/ui'

export default function SettingsPage() {
  const router = useRouter()
  const supabase = createClient()
  const { user, restaurant, logout } = useAppStore()
  const plan = PLANS[user?.plan || 'free'] || PLANS.free

  async function handleLogout() {
    await supabase.auth.signOut()
    logout()
    router.push('/')
  }

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 6 }}>Postavke</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Account */}
        <Card style={{ padding: 24 }}>
          <Lbl>Račun</Lbl>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.08em', color: C.im, fontWeight: 600, display: 'block', marginBottom: 6 }}>Email</label>
              <div style={{ fontSize: 13, fontWeight: 500, padding: '10px 12px', background: C.sa, borderRadius: '8px', border: `1px solid ${C.bl}` }}>{user?.email || '—'}</div>
            </div>
            <div>
              <label style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.08em', color: C.im, fontWeight: 600, display: 'block', marginBottom: 6 }}>Ime</label>
              <div style={{ fontSize: 13, fontWeight: 500, padding: '10px 12px', background: C.sa, borderRadius: '8px', border: `1px solid ${C.bl}` }}>{user?.name || '—'}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{ padding: '10px 20px', background: 'none', border: `1px solid ${C.err}`, borderRadius: '8px', fontSize: 12, fontWeight: 600, color: C.err, cursor: 'pointer' }}
          >
            Odjavi se
          </button>
        </Card>

        {/* Plan */}
        <Card style={{ padding: 24 }}>
          <Lbl>Plan</Lbl>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <span style={{ fontSize: 16, fontWeight: 700 }}>{plan.name}</span>
            {user?.plan !== 'free' && (
              <span style={{ fontSize: 9, padding: '3px 10px', borderRadius: 20, background: `${C.accent}22`, color: C.accent, fontWeight: 700 }}>AKTIVAN</span>
            )}
          </div>
          <div style={{ fontSize: 12, color: C.im, marginBottom: 12 }}>AI generacije: {user?.ai_used || 0} / {plan.aiGens} korišteno</div>
          <div style={{ height: 4, width: 200, maxWidth: '100%', background: C.bl, borderRadius: 2, overflow: 'hidden' }}>
            <div style={{ width: `${Math.min(100, ((user?.ai_used || 0) / plan.aiGens) * 100)}%`, height: '100%', background: `linear-gradient(90deg,${C.accent},${C.ink})`, borderRadius: 2 }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 16 }}>
            {[
              ['Max jela', plan.maxItems === 999 ? '∞' : String(plan.maxItems)],
              ['Jezici', plan.maxLangs === 1 ? 'HR' : plan.langs.map((l) => l.toUpperCase()).join(', ')],
              ['Print templejti', String(plan.printTemplates)],
              ['Social', plan.social ? 'Da' : 'Ne'],
              ['Delivery', plan.delivery ? 'Da' : 'Ne'],
              ['Slike jela', plan.images ? 'Da' : 'Ne'],
            ].map(([label, value]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '4px 0' }}>
                <span style={{ color: C.im }}>{label}</span>
                <span style={{ fontWeight: 600 }}>{value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Restaurant */}
        <Card style={{ padding: 24 }}>
          <Lbl>Restoran</Lbl>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              ['Naziv', restaurant?.name],
              ['Grad', restaurant?.city],
              ['Slug', restaurant?.slug],
              ['Tip', restaurant?.type],
            ].map(([label, value]) => (
              <div key={label}>
                <label style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.08em', color: C.im, fontWeight: 600, display: 'block', marginBottom: 6 }}>{label}</label>
                <input
                  defaultValue={value || ''}
                  style={{ width: '100%', padding: '10px 12px', border: `1px solid ${C.bd}`, borderRadius: '8px', fontSize: 13, background: C.sa, boxSizing: 'border-box' as const }}
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Languages */}
        <Card style={{ padding: 24 }}>
          <Lbl>Jezici</Lbl>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {[
              ['🇭🇷', 'Hrvatski', 'hr'],
              ['🇬🇧', 'English', 'en'],
              ['🇩🇪', 'Deutsch', 'de'],
              ['🇮🇹', 'Italiano', 'it'],
            ].map(([flag, name, code]) => {
              const active = (restaurant?.languages || ['hr']).includes(code as any)
              return (
                <div
                  key={code}
                  style={{
                    padding: '12px 20px',
                    border: `1px solid ${active ? C.ink : C.bd}`,
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 13,
                    color: active ? C.ink : C.im,
                  }}
                >
                  <span style={{ fontSize: 16 }}>{flag}</span>
                  {name}
                </div>
              )
            })}
          </div>
        </Card>
      </div>
    </div>
  )
}
