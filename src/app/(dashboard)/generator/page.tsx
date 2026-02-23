'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { C, PLANS } from '@/lib/constants'
import { Card, Lbl, CopyButton, LangTabs } from '@/components/ui'
import { getName, getDesc } from '@/lib/utils'
import type { AiOutput, MenuItem, Lang } from '@/types'

export default function GeneratorPage() {
  const { user, restaurant, incrementAiUsage, setUpgradeFeature, showToast } = useAppStore()
  const plan = PLANS[user?.plan || 'free'] || PLANS.free

  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AiOutput | null>(null)
  const [lang, setLang] = useState<string>('hr')

  async function generate() {
    if (!input.trim()) return

    // Check AI usage limit
    if ((user?.ai_used || 0) >= plan.aiGens) {
      setUpgradeFeature(`AI generacije (${plan.aiGens}/${plan.aiGens} iskorišteno)`)
      return
    }

    setLoading(true)
    setResult(null)

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dish_name: input,
          restaurant_name: restaurant?.name,
          restaurant_city: restaurant?.city,
          restaurant_type: restaurant?.type,
        }),
      })

      const data = await res.json()

      if (data.success && data.data) {
        setResult(data.data)
        incrementAiUsage()
        showToast('AI opis generiran!', 'ok')
      } else {
        showToast(data.error || 'Greška pri generiranju', 'error')
      }
    } catch (e) {
      showToast('Greška pri povezivanju s AI.', 'error')
    } finally {
      setLoading(false)
    }
  }

  // Build a pseudo MenuItem from result for getName/getDesc
  const pseudoItem: Partial<MenuItem> | null = result
    ? {
        name_hr: result.name_hr,
        name_en: result.name_en,
        name_de: result.name_de,
        name_it: result.name_it,
        desc_hr: result.desc_hr,
        desc_en: result.desc_en,
        desc_de: result.desc_de,
        desc_it: result.desc_it,
      }
    : null

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 6 }}>AI Generator</h1>
        <p style={{ fontSize: 13, color: C.im }}>
          Generiraj profesionalne opise na svim jezicima. {user?.ai_used || 0}/{plan.aiGens} korišteno.
        </p>
      </div>

      {/* Input */}
      <Card style={{ padding: 24, marginBottom: 20 }}>
        <Lbl>Naziv jela</Lbl>
        <div style={{ display: 'flex', gap: 10 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && generate()}
            placeholder="npr. Crni rižoto, Pašticada, Brancin na žaru..."
            style={{
              flex: 1,
              padding: '14px 16px',
              border: `1px solid ${C.bd}`,
              borderRadius: '8px',
              fontSize: 14,
              background: C.sa,
            }}
          />
          <button
            onClick={generate}
            disabled={loading || !input.trim()}
            style={{
              padding: '14px 28px',
              background: C.ink,
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: 14,
              fontWeight: 600,
              cursor: loading ? 'wait' : 'pointer',
              opacity: loading || !input.trim() ? 0.6 : 1,
              whiteSpace: 'nowrap',
            }}
          >
            {loading ? '⏳ Generiram...' : '✨ Generiraj'}
          </button>
        </div>
      </Card>

      {/* Results */}
      {result && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, animation: 'slideUp .3s ease' }}>
          {/* Menu description */}
          <Card style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <Lbl>Opis za meni</Lbl>
              <LangTabs active={lang} onChange={setLang} allowedLangs={restaurant?.languages} />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>
              {getName(pseudoItem as MenuItem, lang as Lang)}
            </h3>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: C.is, marginBottom: 16 }}>
              {getDesc(pseudoItem as MenuItem, lang as Lang)}
            </p>
            <CopyButton text={`${getName(pseudoItem as MenuItem, lang as Lang)}\n${getDesc(pseudoItem as MenuItem, lang as Lang)}`} />
          </Card>

          {/* Delivery */}
          <Card style={{ padding: 24 }}>
            <Lbl>Delivery opisi</Lbl>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <div style={{ fontSize: 11, color: C.im, fontWeight: 600, marginBottom: 4 }}>WOLT</div>
                <p style={{ fontSize: 13, color: C.is }}>{result.wolt_desc}</p>
                <CopyButton text={result.wolt_desc} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: C.im, fontWeight: 600, marginBottom: 4 }}>GLOVO</div>
                <p style={{ fontSize: 13, color: C.is }}>{result.glovo_desc}</p>
                <CopyButton text={result.glovo_desc} />
              </div>
            </div>
          </Card>

          {/* Instagram */}
          <Card style={{ padding: 24 }}>
            <Lbl>Instagram post</Lbl>
            <pre style={{ fontSize: 13, lineHeight: 1.6, color: C.is, whiteSpace: 'pre-wrap', marginBottom: 12 }}>
              {result.instagram}
            </pre>
            <CopyButton text={result.instagram} />
          </Card>

          {/* Allergens */}
          {result.allergens?.length > 0 && (
            <Card style={{ padding: 24 }}>
              <Lbl>Prepoznati alergeni</Lbl>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {result.allergens.map((a) => (
                  <span
                    key={a}
                    style={{
                      fontSize: 11,
                      padding: '4px 10px',
                      background: '#FEF2F2',
                      border: '1px solid #FECACA',
                      borderRadius: 20,
                      color: '#991B1B',
                    }}
                  >
                    {a}
                  </span>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
