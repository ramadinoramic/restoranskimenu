'use client'
import { useAppStore } from '@/lib/store'
import { C } from '@/lib/constants'
import { Card, Lbl, ProGate } from '@/components/ui'

function SocialContent() {
  const { restaurant, items } = useAppStore()
  const active = items.filter((i) => i.is_active)
  return (
    <div>
      <div style={{ marginBottom: 32 }}><h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 6 }}>Social Postovi</h1><p style={{ fontSize: 13, color: C.im }}>Generiraj Instagram, TikTok i Meta postove za dnevni meni.</p></div>
      <Card style={{ padding: 24 }}><Lbl>Instagram Post</Lbl><div style={{ background: '#111', borderRadius: 12, padding: 24, color: '#fff', fontSize: 14, lineHeight: 1.7, whiteSpace: 'pre-wrap' as const }}>🍽️ DNEVNI MENI{'\n\n'}{active.slice(0,3).map(i => `• ${i.name_hr} — €${i.price}`).join('\n')}{'\n\n'}📍 {restaurant?.city || 'Hrvatska'}{'\n'}#dnevnimeni #restoran #hrvatska</div></Card>
      <Card style={{ padding: 24, marginTop: 16 }}><Lbl>TikTok Script</Lbl><p style={{ fontSize: 13, color: C.is }}>AI generirani script za TikTok video o dnevnom meniju...</p></Card>
    </div>
  )
}

export default function SocialPage() {
  const { isFree, setUpgradeFeature } = useAppStore()
  return <ProGate feature="Social Postovi (Instagram, TikTok, Meta)" isFree={isFree()} onUpgrade={setUpgradeFeature}><SocialContent /></ProGate>
}
