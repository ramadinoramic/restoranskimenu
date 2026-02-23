'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import { useAppStore } from '@/lib/store'
import { C, LANGS, PLANS } from '@/lib/constants'
import { Card, ProBadge } from '@/components/ui'
import type { Lang } from '@/types'

const TYPES = ['Restoran', 'Pizzeria', 'Bistro', 'Konoba', 'Fine dining', 'Caffe bar', 'Fast food', 'Hotel restoran']

export default function OnboardingPage() {
  const router = useRouter()
  const supabase = createClient()
  const { user, setRestaurant } = useAppStore()
  const plan = PLANS[user?.plan || 'free'] || PLANS.free
  const isFree = user?.plan === 'free'

  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', city: '', type: 'Restoran', languages: ['hr'] as Lang[] })

  function toggleLang(l: Lang) {
    if (l === 'hr') return
    if (!plan.langs.includes(l)) return
    setForm(f => ({ ...f, languages: f.languages.includes(l) ? f.languages.filter(x => x !== l) : [...f.languages, l] }))
  }

  async function complete() {
    if (!form.name.trim()) return
    const allowedLangs = form.languages.filter(l => plan.langs.includes(l))

    const { data: { user: authUser } } = await supabase.auth.getUser()
    if (!authUser) return

    const { data: rest, error } = await supabase.from('restaurants').insert({
      owner_id: authUser.id,
      name: form.name,
      city: form.city,
      type: form.type,
      languages: allowedLangs,
    }).select().single()

    if (rest) {
      setRestaurant(rest)
      router.push('/dashboard')
    }
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: C.bg, padding: 16 }}>
      <div style={{ width: '100%', maxWidth: 520 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 36, height: 36, background: C.ink, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: C.accent, fontSize: 18, fontWeight: 800 }}>M</span>
            </div>
            <span style={{ fontSize: 20, fontWeight: 700 }}>Menu<span style={{ color: C.accent }}>Gen</span></span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
            {[1, 2, 3].map(s => (
              <div key={s} style={{ width: 10, height: 10, borderRadius: '50%', background: step >= s ? C.ink : C.bl }} />
            ))}
          </div>
        </div>

        <Card style={{ padding: 32 }}>
          {step === 1 && (
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>O restoranu</h2>
              <p style={{ fontSize: 13, color: C.im, marginBottom: 20 }}>Osnovni podaci za vaš meni.</p>
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.08em', color: C.im, fontWeight: 600, display: 'block', marginBottom: 6 }}>Naziv restorana *</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="npr. Konoba Matejuška" style={{ width: '100%', padding: '12px 14px', border: `1px solid ${C.bd}`, borderRadius: '8px', fontSize: 14, background: C.sa, boxSizing: 'border-box' }} />
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.08em', color: C.im, fontWeight: 600, display: 'block', marginBottom: 6 }}>Grad</label>
                <input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} placeholder="npr. Split" style={{ width: '100%', padding: '12px 14px', border: `1px solid ${C.bd}`, borderRadius: '8px', fontSize: 14, background: C.sa, boxSizing: 'border-box' }} />
              </div>
              <button onClick={() => { if (form.name.trim()) setStep(2) }} style={{ width: '100%', padding: 14, background: C.ink, color: '#fff', border: 'none', borderRadius: '8px', fontSize: 14, fontWeight: 600, cursor: 'pointer', marginTop: 8 }}>Dalje →</button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Tip i jezici</h2>
              <p style={{ fontSize: 13, color: C.im, marginBottom: 20 }}>Odaberite tip i jezike menija.</p>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.08em', color: C.im, fontWeight: 600, display: 'block', marginBottom: 6 }}>Tip restorana</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {TYPES.map(t => (
                    <button key={t} onClick={() => setForm({ ...form, type: t })} style={{ padding: '8px 16px', border: `1px solid ${form.type === t ? C.ink : C.bd}`, borderRadius: 20, fontSize: 12, background: form.type === t ? C.ink : C.sf, color: form.type === t ? '#fff' : C.is, cursor: 'pointer', fontWeight: form.type === t ? 600 : 400 }}>{t}</button>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.08em', color: C.im, fontWeight: 600, display: 'block', marginBottom: 6 }}>Jezici menija</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {LANGS.map(([code, short, flag, name]) => {
                    const active = form.languages.includes(code)
                    const locked = isFree && code !== 'hr'
                    return (
                      <button key={code} onClick={() => !locked && toggleLang(code)} style={{ padding: '10px 18px', border: `1px solid ${active ? C.ink : C.bd}`, borderRadius: '8px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, background: active ? `${C.ink}08` : C.sf, color: active ? C.ink : C.im, cursor: locked ? 'not-allowed' : 'pointer', opacity: locked ? 0.5 : 1 }}>
                        <span>{flag}</span> {name}
                        {locked && <ProBadge />}
                      </button>
                    )
                  })}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
                <button onClick={() => setStep(1)} style={{ flex: 1, padding: 14, background: 'none', border: `1px solid ${C.bd}`, borderRadius: '8px', fontSize: 14, cursor: 'pointer', color: C.im }}>← Nazad</button>
                <button onClick={() => setStep(3)} style={{ flex: 1, padding: 14, background: C.ink, color: '#fff', border: 'none', borderRadius: '8px', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Dalje →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Sve je spremno!</h2>
              <p style={{ fontSize: 14, color: C.is, marginBottom: 8 }}><strong>{form.name}</strong></p>
              <p style={{ fontSize: 13, color: C.im, marginBottom: 4 }}>{form.city} · {form.type}</p>
              <p style={{ fontSize: 13, color: C.im, marginBottom: 24 }}>Jezici: {form.languages.map(l => l.toUpperCase()).join(', ')}</p>
              <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={() => setStep(2)} style={{ flex: 1, padding: 14, background: 'none', border: `1px solid ${C.bd}`, borderRadius: '8px', fontSize: 14, cursor: 'pointer', color: C.im }}>← Nazad</button>
                <button onClick={complete} style={{ flex: 1, padding: 14, background: C.ink, color: '#fff', border: 'none', borderRadius: '8px', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Kreiraj meni →</button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
