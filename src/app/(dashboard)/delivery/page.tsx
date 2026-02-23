'use client'
import { useAppStore } from '@/lib/store'
import { C } from '@/lib/constants'
import { Card, Lbl, CopyButton, ProGate } from '@/components/ui'

function DeliveryContent() {
  const { items } = useAppStore()
  const active = items.filter((i) => i.is_active)
  return (
    <div>
      <div style={{ marginBottom: 32 }}><h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 6 }}>Delivery Opisi</h1><p style={{ fontSize: 13, color: C.im }}>Wolt i Glovo optimizirani opisi jela.</p></div>
      {active.map(item => (
        <Card key={item.id} style={{ padding: 20, marginBottom: 10 }}>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>{item.name_hr} — €{item.price}</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div><div style={{ fontSize: 10, color: C.im, fontWeight: 600, marginBottom: 4 }}>WOLT</div><p style={{ fontSize: 13 }}>{item.wolt_desc || 'Generiraj AI opis →'}</p>{item.wolt_desc && <CopyButton text={item.wolt_desc} />}</div>
            <div><div style={{ fontSize: 10, color: C.im, fontWeight: 600, marginBottom: 4 }}>GLOVO</div><p style={{ fontSize: 13 }}>{item.glovo_desc || 'Generiraj AI opis →'}</p>{item.glovo_desc && <CopyButton text={item.glovo_desc} />}</div>
          </div>
        </Card>
      ))}
    </div>
  )
}

export default function DeliveryPage() {
  const { isFree, setUpgradeFeature } = useAppStore()
  return <ProGate feature="Delivery Opisi (Wolt, Glovo)" isFree={isFree()} onUpgrade={setUpgradeFeature}><DeliveryContent /></ProGate>
}
