import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { createServerClient } from '@/lib/supabase'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  try {
    const { dish_name, restaurant_name, restaurant_city, restaurant_type } = await req.json()

    if (!dish_name?.trim()) {
      return NextResponse.json({ error: 'Naziv jela je obavezan' }, { status: 400 })
    }

    // Get user from auth header (in production, validate session)
    const supabase = createServerClient()

    const prompt = `Ti si stručni food writer za restorane u Hrvatskoj. 
Restoran: ${restaurant_name || 'Restaurant'}, ${restaurant_city || 'Hrvatska'}, tip: ${restaurant_type || 'restoran'}.

Za jelo "${dish_name}", generiraj JSON (SAMO JSON, bez markdown):
{
  "name_hr": "Naziv na hrvatskom",
  "name_en": "English name",
  "name_de": "Deutscher Name",
  "name_it": "Nome italiano",
  "desc_hr": "Opis na hrvatskom (1-2 rečenice, evocativno, senzorno)",
  "desc_en": "English description (1-2 sentences)",
  "desc_de": "Deutsche Beschreibung (1-2 Sätze)",
  "desc_it": "Descrizione italiana (1-2 frasi)",
  "wolt_desc": "Kratki delivery opis na engleskom (max 80 znakova)",
  "glovo_desc": "Kratki delivery opis na hrvatskom (max 80 znakova)",
  "instagram": "Instagram post za dnevni meni (s emoji, hashtags, location)",
  "allergens": ["lista", "alergena"]
}

Budi kreativan, koristi lokalne sastojke i dalmatinski/slavonski/istarski karakter.`

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    })

    const text = response.content
      .filter((b) => b.type === 'text')
      .map((b) => b.type === 'text' ? b.text : '')
      .join('')

    // Parse JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      return NextResponse.json({ error: 'AI nije vratio validan JSON' }, { status: 500 })
    }

    const output = JSON.parse(jsonMatch[0])

    return NextResponse.json({ success: true, data: output })
  } catch (error) {
    console.error('AI Generation error:', error)
    return NextResponse.json(
      { error: 'Greška pri generiranju. Pokušajte ponovo.' },
      { status: 500 }
    )
  }
}
