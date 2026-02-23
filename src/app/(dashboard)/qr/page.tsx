'use client'

import { useState, useRef, useEffect } from 'react'
import { useAppStore } from '@/lib/store'
import { C } from '@/lib/constants'
import { Card, Lbl, LangTabs, ProGate } from '@/components/ui'
import { getName, getDesc, formatPrice } from '@/lib/utils'
import type { Lang } from '@/types'

function QRContent() {
  const { restaurant, items } = useAppStore()
  const [lang, setLang] = useState<string>('hr')
  const activeItems = items.filter((i) => i.is_active)

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 6 }}>QR Digitalni Meni</h1>
        <p style={{ fontSize: 13, color: C.im }}>Pregled menija koji gosti vide kad skeniraju QR kod.</p>
      </div>

      <Card style={{ maxWidth: 400, margin: '0 auto', overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: `1px solid ${C.bl}` }}>
          <div style={{ fontSize: 18, fontWeight: 600 }}>{restaurant?.name || 'Restaurant'}</div>
          <div style={{ fontSize: 11, color: C.im, marginTop: 2 }}>{restaurant?.city || ''}</div>
          <div style={{ marginTop: 12 }}>
            <LangTabs active={lang} onChange={setLang} allowedLangs={restaurant?.languages} />
          </div>
        </div>

        <div style={{ padding: '16px 20px' }}>
          {activeItems.map((item) => (
            <div key={item.id} style={{ padding: '12px 0', borderBottom: `1px solid ${C.bl}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>
                  {getName(item, lang as Lang)}
                </span>
                <span style={{ fontSize: 13, fontFamily: "'DM Mono', monospace", color: C.is }}>
                  {formatPrice(item.price)}
                </span>
              </div>
              {getDesc(item, lang as Lang) && (
                <p style={{ fontSize: 12, color: C.im, fontStyle: 'italic', marginTop: 4 }}>
                  {getDesc(item, lang as Lang)}
                </p>
              )}
            </div>
          ))}
          {activeItems.length === 0 && (
            <p style={{ textAlign: 'center', color: C.im, fontSize: 13, padding: 24 }}>Nema aktivnih jela.</p>
          )}
        </div>
      </Card>
    </div>
  )
}

export default function QRPage() {
  const { isFree, setUpgradeFeature } = useAppStore()
  return (
    <ProGate feature="QR Digitalni Meni" isFree={isFree()} onUpgrade={setUpgradeFeature}>
      <QRContent />
    </ProGate>
  )
}
