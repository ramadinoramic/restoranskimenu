'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { C } from '@/lib/constants'

const DEMO_ITEMS = [
  { hr: 'Crni rižoto', en: 'Black Risotto', de: 'Schwarzes Risotto', it: 'Risotto Nero', dHr: 'Cremasti rižoto s crnilom sipe, parmigianom i svježom petršinom.', dEn: 'Creamy cuttlefish ink risotto with Parmigiano and fresh parsley.', dDe: 'Cremiges Risotto mit Tintenfischtinte, Parmigiano und Petersilie.', dIt: 'Risotto cremoso al nero di seppia con Parmigiano e prezzemolo.', price: 18 },
  { hr: 'Pašticada', en: 'Dalmatian Beef Stew', de: 'Dalmatinischer Schmortopf', it: 'Stufato Dalmata', dHr: 'Tradicionalno dalmatinsko jelo od govedine s njokima.', dEn: 'Traditional Dalmatian braised beef with homemade gnocchi.', dDe: 'Traditionelles dalmatinisches Schmorgericht mit hausgemachten Gnocchi.', dIt: 'Tradizionale stufato dalmata con gnocchi fatti in casa.', price: 22 },
  { hr: 'Brancin na žaru', en: 'Grilled Sea Bass', de: 'Gegrillter Wolfsbarsch', it: 'Branzino alla Griglia', dHr: 'Svježi brancin s dalmatinskim bljitva-krumpir.', dEn: 'Fresh sea bass with Dalmatian chard-potato side.', dDe: 'Frischer Wolfsbarsch mit dalmatinischer Mangold-Kartoffel-Beilage.', dIt: 'Branzino fresco con bietole e patate alla dalmata.', price: 25 },
]

export default function LandingPage() {
  const router = useRouter()
  const [demoLang, setDemoLang] = useState('hr')
  const mono = "'DM Mono', monospace"
  const serif = "'DM Serif Display', serif"
  const dark = '#1C1917'

  return (
    <div style={{ background: C.bg, color: dark }}>
      {/* ── NAV ── */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(250,248,245,.92)', backdropFilter: 'blur(12px)', borderBottom: `1px solid ${C.bd}` }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, background: C.ink, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: C.accent, fontSize: 16, fontWeight: 800 }}>M</span>
            </div>
            <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-.04em' }}>Menu<span style={{ color: C.accent }}>Gen</span></span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => router.push('/auth')} style={{ padding: '8px 20px', background: 'none', border: `1px solid ${C.bd}`, borderRadius: '8px', fontSize: 13, cursor: 'pointer', color: C.is }}>Prijava</button>
            <button onClick={() => router.push('/auth')} style={{ padding: '8px 20px', background: C.ink, color: '#fff', border: 'none', borderRadius: '8px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Započni besplatno</button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ padding: '80px 24px 60px', textAlign: 'center', maxWidth: 800, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', background: `${C.accent}15`, borderRadius: 20, marginBottom: 28, fontSize: 12, fontWeight: 600, color: C.accent }}>✨ AI Menu Generator za restorane</div>
        <h1 style={{ fontFamily: serif, fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 400, lineHeight: 1.1, marginBottom: 20, letterSpacing: '-.02em' }}>
          Profesionalni meni<br /><span style={{ color: C.accent, fontStyle: 'italic' }}>u 2 minute</span>
        </h1>
        <p style={{ fontSize: 18, color: C.is, lineHeight: 1.7, maxWidth: 560, margin: '0 auto 32px' }}>
          Upiši naziv jela. AI generira opise na 4 jezika, delivery platforme, Instagram postove i printani jelovnik.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => router.push('/auth')} style={{ padding: '16px 36px', background: C.ink, color: '#fff', border: 'none', borderRadius: '8px', fontSize: 15, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 20px rgba(28,25,23,.15)' }}>Započni besplatno →</button>
          <a href="#demo" style={{ padding: '16px 24px', background: 'none', border: `1px solid ${C.bd}`, borderRadius: '8px', fontSize: 15, cursor: 'pointer', color: C.is, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>Pogledaj demo ↓</a>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 40 }}>
          {[{ n: '4', l: 'Jezika' }, { n: '500+', l: 'Restorana' }, { n: '<2min', l: 'Setup' }].map(s => (
            <div key={s.l}><div style={{ fontFamily: mono, fontSize: 24, fontWeight: 700 }}>{s.n}</div><div style={{ fontSize: 11, color: C.im }}>{s.l}</div></div>
          ))}
        </div>
      </section>

      {/* ── DEMO ── */}
      <section id="demo" style={{ padding: '60px 24px 80px', maxWidth: 720, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h2 style={{ fontFamily: serif, fontSize: 28, marginBottom: 8 }}>Kako izgleda AI meni?</h2>
          <p style={{ fontSize: 14, color: C.im }}>AI generira opise na 4 jezika automatski</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 20 }}>
          {[['hr', '🇭🇷 HR'], ['en', '🇬🇧 EN'], ['de', '🇩🇪 DE'], ['it', '🇮🇹 IT']].map(([code, label]) => (
            <button key={code} onClick={() => setDemoLang(code)} style={{ padding: '8px 18px', border: 'none', background: demoLang === code ? C.sf : 'transparent', borderRadius: 8, fontSize: 12, fontWeight: demoLang === code ? 600 : 400, cursor: 'pointer', boxShadow: demoLang === code ? '0 1px 4px rgba(0,0,0,.08)' : 'none' }}>{label}</button>
          ))}
        </div>
        <div style={{ background: C.sf, border: `1px solid ${C.bd}`, borderRadius: C.r2, overflow: 'hidden' }}>
          {DEMO_ITEMS.map((item, i) => {
            const n = (item as any)[demoLang] || item.hr
            const d = (item as any)[`d${demoLang.charAt(0).toUpperCase() + demoLang.slice(1)}`] || item.dHr
            return (
              <div key={i} style={{ padding: '18px 24px', borderBottom: i < DEMO_ITEMS.length - 1 ? `1px solid ${C.bl}` : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{n}</span>
                  <span style={{ fontFamily: mono, fontSize: 14, color: C.is }}>€{item.price}</span>
                </div>
                <p style={{ fontSize: 12, color: C.im, fontStyle: 'italic', marginTop: 4, lineHeight: 1.5 }}>{d}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ padding: '80px 24px', maxWidth: 1080, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontFamily: serif, fontSize: 32, marginBottom: 8 }}>SVE u Jednom Alatu</h2>
          <p style={{ fontSize: 14, color: C.im }}>Od AI opisa do printanog jelovnika — sve što restoran treba.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          {[
            { ic: '🌐', t: '4 jezika automatski', d: 'HR, EN, DE, IT — AI prevodi i prilagođava ton za svako tržište.', bg: 'linear-gradient(135deg,#E8F4FD,#D6EAF8)' },
            { ic: '✨', t: 'AI opisi u sekundi', d: 'Upiši "Crni rižoto" i dobij profesionalne opise za meni, Wolt, Glovo i Instagram.', bg: 'linear-gradient(135deg,#FEF3E2,#FDE8CD)' },
            { ic: '📱', t: 'QR digitalni meni', d: 'Gosti skeniraju QR na stolu i čitaju meni na svom jeziku.', bg: 'linear-gradient(135deg,#E8F8F5,#D1F2EB)' },
            { ic: '📸', t: 'Instagram + TikTok', d: 'Generiraj dnevni meni postove za Instagram, TikTok i Facebook.', bg: 'linear-gradient(135deg,#F4ECF7,#E8DAEF)' },
            { ic: '🖨️', t: 'Print template', d: 'Elegant stil — printaj profesionalni jelovnik za stolove.', bg: 'linear-gradient(135deg,#FDEBD0,#FAD7A0)' },
            { ic: '💬', t: 'WhatsApp / Viber', d: 'Pošalji dnevni meni direktno u WhatsApp grupe gostiju.', bg: 'linear-gradient(135deg,#D5F5E3,#ABEBC6)' },
          ].map(f => (
            <div key={f.t} style={{ background: f.bg, borderRadius: 12, padding: 28 }}>
              <div style={{ fontSize: 28, marginBottom: 14 }}>{f.ic}</div>
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{f.t}</div>
              <div style={{ fontSize: 13, opacity: 0.55, lineHeight: 1.6 }}>{f.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" style={{ padding: '80px 24px', maxWidth: 920, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontFamily: serif, fontSize: 32, marginBottom: 8 }}>Jednostavne Cijene</h2>
          <p style={{ fontSize: 14, color: C.im }}>Počni besplatno. Nadogradi kad treba.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {[
            { n: 'Starter', p: '€0', pr: '/zauvijek', f: ['5 jela na meniju', '1 jezik (HR)', '3 AI generacije', 'Elegant print template'], pop: false, cta: 'Započni besplatno' },
            { n: 'Sezonski', p: '€29', pr: '/mjesečno', f: ['Neograničeno jela', '4 jezika (HR/EN/DE/IT)', '100 AI generacija/mj', 'Elegant print template', 'Instagram + TikTok + Meta', 'WhatsApp / Viber share', 'Slike jela + badge-ovi'], pop: true, cta: 'Započni 7 dana free' },
            { n: 'Godišnji', p: '€249', pr: '/godišnje', f: ['Sve iz Sezonskog', 'Neograničene AI gen.', 'Priority support', 'Ušteda 28%'], pop: false, cta: 'Kontaktiraj nas' },
          ].map(p => (
            <div key={p.n} style={{ background: p.pop ? C.ink : C.sf, color: p.pop ? '#fff' : C.ink, border: p.pop ? 'none' : `1px solid ${C.bd}`, borderRadius: C.r2, padding: 32, position: 'relative' as const }}>
              {p.pop && <div style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)', background: C.accent, color: '#fff', fontSize: 10, fontWeight: 700, padding: '4px 16px', borderRadius: 20 }}>NAJPOPULARNIJI</div>}
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{p.n}</div>
              <div style={{ fontSize: 36, fontWeight: 700, fontFamily: mono }}>{p.p}<span style={{ fontSize: 14, fontWeight: 400, opacity: 0.6 }}>{p.pr}</span></div>
              <div style={{ margin: '20px 0', display: 'flex', flexDirection: 'column' as const, gap: 8 }}>
                {p.f.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, opacity: 0.8 }}>
                    <span style={{ color: p.pop ? C.accent : C.ok, fontWeight: 700 }}>✓</span>{f}
                  </div>
                ))}
              </div>
              <button onClick={() => router.push('/auth')} style={{ width: '100%', padding: 14, background: p.pop ? '#fff' : C.ink, color: p.pop ? C.ink : '#fff', border: 'none', borderRadius: '8px', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>{p.cta}</button>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: '40px 24px', borderTop: `1px solid ${C.bd}`, textAlign: 'center' }}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>Menu<span style={{ color: C.accent }}>Gen</span></div>
        <p style={{ fontSize: 12, color: C.im }}>© 2026 MenuGen. Napravljen za restorane u Hrvatskoj.</p>
      </footer>
    </div>
  )
}
