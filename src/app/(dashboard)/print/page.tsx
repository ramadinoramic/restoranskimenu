'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { C } from '@/lib/constants'
import { Card, LangTabs } from '@/components/ui'
import { getName, getDesc, formatPrice, getCategoryLabel } from '@/lib/utils'
import type { Lang } from '@/types'

export default function PrintPage() {
  const { restaurant, items } = useAppStore()
  const [lang, setLang] = useState<string>('all')
  const [showP, setSP] = useState(true)
  const [showD, setSD] = useState(true)

  const activeItems = items.filter((i) => i.is_active)
  const categories = Array.from(new Set(activeItems.map((i) => i.category_id || 'Glavna jela')))
  const AL = restaurant?.languages || ['hr']

  return (
    <div>
      <div className="no-print">
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 6 }}>Print Meni</h1>
          <p style={{ fontSize: 13, color: C.im }}>Elegant template · Prilagodi opcije i isprintaj.</p>
        </div>
        <Card style={{ padding: 16, marginBottom: 24 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
            <LangTabs active={lang} onChange={setLang} includeAll allowedLangs={AL} />
            <div style={{ display: 'flex', gap: 12 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, cursor: 'pointer' }}>
                <input type="checkbox" checked={showP} onChange={() => setSP(!showP)} /> Cijene
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, cursor: 'pointer' }}>
                <input type="checkbox" checked={showD} onChange={() => setSD(!showD)} /> Opisi
              </label>
            </div>
            <button onClick={() => window.print()} style={{ padding: '10px 24px', background: C.ink, color: '#fff', border: 'none', borderRadius: '8px', fontSize: 13, fontWeight: 600, cursor: 'pointer', marginLeft: 'auto' }}>
              🖨️ Isprintaj
            </button>
          </div>
        </Card>
      </div>
      <div style={{ background: '#fff', maxWidth: 760, margin: '0 auto', padding: '52px 48px', border: `1px solid ${C.bd}`, borderRadius: C.r2, fontFamily: 'Georgia, serif' }}>
        <div style={{ textAlign: 'center', marginBottom: 44, paddingBottom: 28, borderBottom: '2px solid rgba(26,26,26,.09)' }}>
          <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 26, fontWeight: 400, letterSpacing: '.06em', color: '#1a1a1a', marginBottom: 6 }}>{restaurant?.name || 'Restaurant'}</h1>
          {restaurant?.city && <p style={{ fontSize: 13, color: C.im }}>{restaurant.city}</p>}
        </div>
        {categories.map((cat) => {
          const catItems = activeItems.filter((i) => (i.category_id || 'Glavna jela') === cat)
          if (!catItems.length) return null
          return (
            <div key={cat} style={{ marginBottom: 36, pageBreakInside: 'avoid' }}>
              <div style={{ marginBottom: 18, paddingBottom: 10, borderBottom: '1px solid rgba(26,26,26,.13)' }}>
                <span style={{ fontFamily: 'Georgia, serif', fontSize: 16, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase' as const, color: '#1a1a1a' }}>{getCategoryLabel(cat, (lang === 'all' ? 'hr' : lang) as Lang)}</span>
              </div>
              {catItems.map((item) => (
                <div key={item.id} style={{ marginBottom: showD ? 16 : 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                    <span style={{ fontSize: 15, fontWeight: 600 }}>{getName(item, (lang === 'all' ? 'hr' : lang) as Lang)}</span>
                    {showP && <span style={{ fontSize: 14, fontFamily: "'DM Mono', monospace", color: C.is }}>{formatPrice(item.price)}</span>}
                  </div>
                  {showD && getDesc(item, (lang === 'all' ? 'hr' : lang) as Lang) && (
                    <p style={{ fontSize: 12, color: C.im, fontStyle: 'italic', lineHeight: 1.6, marginTop: 3 }}>{getDesc(item, (lang === 'all' ? 'hr' : lang) as Lang)}</p>
                  )}
                </div>
              ))}
            </div>
          )
        })}
        <div style={{ borderTop: '1px solid rgba(26,26,26,.08)', paddingTop: 24, textAlign: 'center' }}>
          <p style={{ fontSize: 10, color: C.im }}>{restaurant?.name}{restaurant?.city ? ` · ${restaurant.city}` : ''}</p>
        </div>
      </div>
    </div>
  )
}
