'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase'
import { useAppStore } from '@/lib/store'
import { C } from '@/lib/constants'
import { Card, Lbl } from '@/components/ui'
import type { Profile } from '@/types'

export default function AdminPage() {
  const supabase = createClient()
  const { user, isAdmin, showToast } = useAppStore()
  const [users, setUsers] = useState<Profile[]>([])

  useEffect(() => { if (isAdmin()) loadUsers() }, [])

  async function loadUsers() {
    const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false })
    if (data) setUsers(data)
  }

  async function updatePlan(userId: string, plan: string) {
    await supabase.from('profiles').update({ plan }).eq('id', userId)
    setUsers(users.map(u => u.id === userId ? { ...u, plan: plan as any } : u))
    showToast(`Plan ažuriran`, 'ok')
  }

  async function deleteUser(userId: string) {
    await supabase.from('profiles').delete().eq('id', userId)
    setUsers(users.filter(u => u.id !== userId))
    showToast('Korisnik obrisan', 'warn')
  }

  if (!isAdmin()) return <div style={{ padding: 32, textAlign: 'center', color: C.im }}>Nemate pristup.</div>

  const paid = users.filter(u => u.plan !== 'free').length
  return (
    <div>
      <div style={{ marginBottom: 32 }}><h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 6 }}>Admin Panel</h1><p style={{ fontSize: 13, color: C.im }}>Upravljanje korisnicima i planovima.</p></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
        {[{ l: 'Ukupno', v: users.length }, { l: 'Plaćeni', v: paid }, { l: 'Besplatni', v: users.length - paid }, { l: 'MRR', v: `€${paid * 29}` }].map(s => (
          <Card key={s.l} style={{ padding: 16 }}><div style={{ fontSize: 10, textTransform: 'uppercase' as const, letterSpacing: '.1em', color: C.im, fontWeight: 600, marginBottom: 6 }}>{s.l}</div><div style={{ fontSize: 24, fontWeight: 700 }}>{s.v}</div></Card>
        ))}
      </div>
      <Card style={{ overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: `1px solid ${C.bd}` }}><Lbl>Svi korisnici ({users.length})</Lbl></div>
        {users.map(u => (
          <div key={u.id} style={{ padding: '14px 20px', borderBottom: `1px solid ${C.bl}`, display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{u.name || '—'} <span style={{ fontSize: 9, padding: '2px 8px', borderRadius: 20, background: u.plan === 'free' ? C.bl : `${C.accent}22`, color: u.plan === 'free' ? C.im : C.accent, fontWeight: 600 }}>{u.plan.toUpperCase()}</span></div>
              <div style={{ fontSize: 12, color: C.im }}>{u.email} · AI: {u.ai_used}</div>
            </div>
            <select value={u.plan} onChange={e => updatePlan(u.id, e.target.value)} style={{ padding: '6px 10px', border: `1px solid ${C.bd}`, borderRadius: 6, fontSize: 11, background: C.sf }}>
              <option value="free">Free</option><option value="paid">Sezonski</option><option value="annual">Godišnji</option>
            </select>
            <button onClick={() => { if (confirm(`Obrisati ${u.email}?`)) deleteUser(u.id) }} style={{ padding: '6px 10px', background: '#FEF2F2', border: '1px solid #FCA5A5', borderRadius: 6, fontSize: 11, cursor: 'pointer', color: C.err }}>✕</button>
          </div>
        ))}
      </Card>
    </div>
  )
}
