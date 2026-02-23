'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { C, PLANS, DEFAULT_CATEGORIES } from '@/lib/constants'
import { Card, Lbl, LangTabs, Badge, ProBadge } from '@/components/ui'
import { getName, getDesc, formatPrice, generateId } from '@/lib/utils'
import { createClient } from '@/lib/supabase'
import type { MenuItem, Lang } from '@/types'

const EMPTY_FORM = {
  name_hr: '', name_en: '', name_de: '', name_it: '',
  desc_hr: '', desc_en: '', desc_de: '', desc_it: '',
  wolt_desc: '', price: '', category_id: '', badge: '', image_url: '',
}

export default function MenuPage() {
  const supabase = createClient()
  const { user, restaurant, items, setItems, addItem, updateItem, removeItem, showToast, setUpgradeFeature } = useAppStore()
  const plan = PLANS[user?.plan || 'free'] || PLANS.free
  const isFree = user?.plan === 'free'

  const [lang, setLang] = useState<string>('hr')
  const [filter, setFilter] = useState('Sve')
  const [editId, setEditId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<typeof EMPTY_FORM>(EMPTY_FORM)
  const [adding, setAdding] = useState(false)
  const [newForm, setNewForm] = useState<typeof EMPTY_FORM>(EMPTY_FORM)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [dragId, setDragId] = useState<string | null>(null)

  const categories = ['Sve', ...DEFAULT_CATEGORIES]
  const filteredItems = filter === 'Sve' ? items : items.filter((i) => i.category_id === filter)

  function startEdit(item: MenuItem) {
    setEditId(item.id)
    setEditForm({
      name_hr: item.name_hr || '',
      name_en: item.name_en || '',
      name_de: item.name_de || '',
      name_it: item.name_it || '',
      desc_hr: item.desc_hr || '',
      desc_en: item.desc_en || '',
      desc_de: item.desc_de || '',
      desc_it: item.desc_it || '',
      wolt_desc: item.wolt_desc || '',
      price: String(item.price || 0),
      category_id: item.category_id || 'Glavna jela',
      badge: item.badge || '',
      image_url: item.image_url || '',
    })
  }

  async function saveEdit() {
    if (!editId) return
    const updates: Partial<MenuItem> = {
      name_hr: editForm.name_hr,
      name_en: editForm.name_en || null,
      name_de: editForm.name_de || null,
      name_it: editForm.name_it || null,
      desc_hr: editForm.desc_hr || null,
      desc_en: editForm.desc_en || null,
      desc_de: editForm.desc_de || null,
      desc_it: editForm.desc_it || null,
      wolt_desc: editForm.wolt_desc || null,
      price: parseFloat(editForm.price) || 0,
      category_id: editForm.category_id || null,
      badge: (editForm.badge as MenuItem['badge']) || null,
      image_url: editForm.image_url || null,
      updated_at: new Date().toISOString(),
    }

    // Update in Supabase
    await supabase.from('menu_items').update(updates).eq('id', editId)
    updateItem(editId, updates)
    setEditId(null)
    showToast('Jelo ažurirano', 'ok')
  }

  async function addNewItem() {
    if (!newForm.name_hr.trim()) return
    if (items.length >= plan.maxItems) {
      setUpgradeFeature(`Dodavanje jela (limit: ${plan.maxItems})`)
      return
    }

    const newItem: MenuItem = {
      id: generateId(),
      restaurant_id: restaurant?.id || '',
      category_id: newForm.category_id || null,
      name_hr: newForm.name_hr,
      name_en: newForm.name_en || null,
      name_de: newForm.name_de || null,
      name_it: newForm.name_it || null,
      desc_hr: newForm.desc_hr || null,
      desc_en: newForm.desc_en || null,
      desc_de: newForm.desc_de || null,
      desc_it: newForm.desc_it || null,
      wolt_desc: newForm.wolt_desc || null,
      glovo_desc: null,
      price: parseFloat(newForm.price) || 0,
      image_url: newForm.image_url || null,
      allergens: [],
      badge: (newForm.badge as MenuItem['badge']) || null,
      is_active: true,
      sort_order: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    // Insert into Supabase
    await supabase.from('menu_items').insert(newItem)
    addItem(newItem)
    setNewForm(EMPTY_FORM)
    setAdding(false)
    showToast(`Dodano: "${newForm.name_hr}"`, 'ok')
  }

  async function doDelete() {
    if (!deleteConfirm) return
    const item = items.find((i) => i.id === deleteConfirm)
    await supabase.from('menu_items').delete().eq('id', deleteConfirm)
    removeItem(deleteConfirm)
    setDeleteConfirm(null)
    showToast(`"${item?.name_hr}" obrisano`, 'warn', () => {
      if (item) addItem(item)
    })
  }

  // Form Input component with plan-based locking
  function FormInput({ label, value, field, placeholder, locked, isEdit }: {
    label: string; value: string; field: string; placeholder: string; locked?: boolean; isEdit?: boolean
  }) {
    return (
      <div style={{ marginBottom: 10, opacity: locked ? 0.45 : 1 }}>
        <label style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.08em', color: C.im, fontWeight: 600, display: 'block', marginBottom: 4 }}>
          {label}{locked && <ProBadge />}
        </label>
        <input
          value={value}
          onChange={locked ? undefined : (e) => {
            const update = { [field]: e.target.value }
            if (isEdit) setEditForm({ ...editForm, ...update })
            else setNewForm({ ...newForm, ...update })
          }}
          readOnly={locked}
          placeholder={placeholder}
          style={{
            width: '100%', padding: '10px 12px',
            border: `1px solid ${locked ? C.bl : C.bd}`,
            borderRadius: '8px', fontSize: 13,
            background: locked ? C.bl : C.sa,
            boxSizing: 'border-box' as const,
            cursor: locked ? 'not-allowed' : 'text',
            color: locked ? C.im : C.ink,
          }}
        />
      </div>
    )
  }

  function FormTextarea({ label, value, field, placeholder, locked, isEdit }: {
    label: string; value: string; field: string; placeholder: string; locked?: boolean; isEdit?: boolean
  }) {
    return (
      <div style={{ marginBottom: 10, opacity: locked ? 0.45 : 1 }}>
        <label style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.08em', color: C.im, fontWeight: 600, display: 'block', marginBottom: 4 }}>
          {label}{locked && <ProBadge />}
        </label>
        <textarea
          value={value}
          onChange={locked ? undefined : (e) => {
            const update = { [field]: e.target.value }
            if (isEdit) setEditForm({ ...editForm, ...update })
            else setNewForm({ ...newForm, ...update })
          }}
          readOnly={locked}
          placeholder={placeholder}
          rows={2}
          style={{
            width: '100%', padding: '10px 12px',
            border: `1px solid ${locked ? C.bl : C.bd}`,
            borderRadius: '8px', fontSize: 13,
            background: locked ? C.bl : C.sa,
            boxSizing: 'border-box' as const,
            resize: locked ? 'none' : 'vertical',
            fontFamily: 'inherit',
            cursor: locked ? 'not-allowed' : 'text',
            color: locked ? C.im : C.ink,
          }}
        />
      </div>
    )
  }

  function FormModal({ form, onSave, onCancel, title, isEdit }: {
    form: typeof EMPTY_FORM; onSave: () => void; onCancel: () => void; title: string; isEdit?: boolean
  }) {
    const freeLock = isFree
    return (
      <div
        style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,.45)', animation: 'fadeIn .15s ease' }}
        onClick={(e) => e.target === e.currentTarget && onCancel()}
      >
        <div style={{ background: '#fff', borderRadius: C.r2, padding: 32, maxWidth: 720, width: '94%', maxHeight: '92vh', overflowY: 'auto', boxShadow: '0 12px 48px rgba(0,0,0,.18)', animation: 'slideUp .2s ease' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 2 }}>{title}</h3>
              <p style={{ fontSize: 12, color: C.im }}>{freeLock ? 'Dodatni jezici dostupni u PRO planu.' : 'Popuni sve jezike za potpuni meni.'}</p>
            </div>
            <button onClick={onCancel} style={{ background: C.sa, border: 'none', cursor: 'pointer', color: C.im, width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>✕</button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <FormInput label="🇭🇷 Naziv HR" value={form.name_hr} field="name_hr" placeholder="Hrvatski naziv" isEdit={isEdit} />
            <FormInput label="🇬🇧 Naziv EN" value={form.name_en} field="name_en" placeholder="English name" locked={freeLock} isEdit={isEdit} />
            <FormInput label="🇩🇪 Naziv DE" value={form.name_de} field="name_de" placeholder="Deutscher Name" locked={freeLock} isEdit={isEdit} />
            <FormInput label="🇮🇹 Naziv IT" value={form.name_it} field="name_it" placeholder="Nome italiano" locked={freeLock} isEdit={isEdit} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <FormTextarea label="🇭🇷 Opis HR" value={form.desc_hr} field="desc_hr" placeholder="Opis na hrvatskom..." isEdit={isEdit} />
            <FormTextarea label="🇬🇧 Opis EN" value={form.desc_en} field="desc_en" placeholder="English description..." locked={freeLock} isEdit={isEdit} />
            <FormTextarea label="🇩🇪 Opis DE" value={form.desc_de} field="desc_de" placeholder="Deutsche Beschreibung..." locked={freeLock} isEdit={isEdit} />
            <FormTextarea label="🇮🇹 Opis IT" value={form.desc_it} field="desc_it" placeholder="Descrizione italiana..." locked={freeLock} isEdit={isEdit} />
          </div>

          <FormTextarea label="Wolt/Glovo opis" value={form.wolt_desc} field="wolt_desc" placeholder="Kratki delivery opis..." locked={freeLock} isEdit={isEdit} />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            <FormInput label="Cijena (€)" value={form.price} field="price" placeholder="12" isEdit={isEdit} />
            <div style={{ marginBottom: 10 }}>
              <label style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.08em', color: C.im, fontWeight: 600, display: 'block', marginBottom: 4 }}>Kategorija</label>
              <select
                value={form.category_id}
                onChange={(e) => {
                  if (isEdit) setEditForm({ ...editForm, category_id: e.target.value })
                  else setNewForm({ ...newForm, category_id: e.target.value })
                }}
                style={{ width: '100%', padding: '10px 12px', border: `1px solid ${C.bd}`, borderRadius: '8px', fontSize: 13, background: C.sa }}
              >
                {DEFAULT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: 10 }}>
              <label style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.08em', color: C.im, fontWeight: 600, display: 'block', marginBottom: 4 }}>Badge</label>
              <select
                value={form.badge}
                onChange={(e) => {
                  if (isEdit) setEditForm({ ...editForm, badge: e.target.value })
                  else setNewForm({ ...newForm, badge: e.target.value })
                }}
                style={{ width: '100%', padding: '10px 12px', border: `1px solid ${C.bd}`, borderRadius: '8px', fontSize: 13, background: C.sa }}
              >
                <option value="">Bez badge-a</option>
                <option value="season">🔥 Sezonsko</option>
                <option value="daily">⭐ Dnevna ponuda</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 8, paddingTop: 16, borderTop: `1px solid ${C.bd}` }}>
            <button onClick={onSave} style={{ padding: '12px 28px', background: C.ink, color: '#fff', border: 'none', borderRadius: '8px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Spremi</button>
            <button onClick={onCancel} style={{ padding: '12px 28px', background: 'none', border: `1px solid ${C.bd}`, borderRadius: '8px', fontSize: 13, cursor: 'pointer', color: C.im }}>Odustani</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 6 }}>Jelovnik</h1>
          <p style={{ fontSize: 13, color: C.im }}>{items.length} / {plan.maxItems === 999 ? '∞' : plan.maxItems} jela · {items.filter((i) => i.is_active).length} aktivno</p>
        </div>
        <button
          onClick={() => {
            if (items.length >= plan.maxItems) {
              setUpgradeFeature(`Dodavanje jela (limit: ${plan.maxItems})`)
              return
            }
            setAdding(true)
          }}
          style={{ padding: '10px 20px', background: C.ink, color: '#fff', border: 'none', borderRadius: '8px', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, alignSelf: 'flex-start' }}
        >
          + Novo jelo
        </button>
      </div>

      {/* Modals */}
      {adding && <FormModal form={newForm} onSave={addNewItem} onCancel={() => setAdding(false)} title="Novo jelo" />}
      {editId && <FormModal form={editForm} onSave={saveEdit} onCancel={() => setEditId(null)} title={`Uredi: ${editForm.name_hr}`} isEdit />}

      {/* Delete confirm */}
      {deleteConfirm && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,.4)', animation: 'fadeIn .15s ease' }}>
          <div style={{ background: '#fff', borderRadius: '8px', padding: 32, maxWidth: 400, width: '90%', boxShadow: '0 8px 40px rgba(0,0,0,.15)', animation: 'slideUp .2s ease', textAlign: 'center' }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Obriši jelo?</h3>
            <p style={{ fontSize: 13, color: C.im, marginBottom: 24 }}>
              <strong>&quot;{items.find((i) => i.id === deleteConfirm)?.name_hr || ''}&quot;</strong> će biti uklonjeno.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setDeleteConfirm(null)} style={{ flex: 1, padding: 12, background: 'none', border: `1px solid ${C.bd}`, borderRadius: '8px', fontSize: 13, cursor: 'pointer', color: C.is }}>Odustani</button>
              <button onClick={doDelete} style={{ flex: 1, padding: 12, background: C.err, color: '#fff', border: 'none', borderRadius: '8px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Da, obriši</button>
            </div>
          </div>
        </div>
      )}

      {/* Filters + lang tabs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', borderBottom: `1px solid ${C.bd}`, overflowX: 'auto' }}>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              style={{
                padding: '8px 16px', border: 'none', background: 'none', fontSize: 12,
                fontWeight: filter === c ? 600 : 400, color: filter === c ? C.ink : C.im,
                cursor: 'pointer', borderBottom: filter === c ? `2px solid ${C.ink}` : '2px solid transparent',
                marginBottom: -1, whiteSpace: 'nowrap',
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <LangTabs active={lang} onChange={setLang} includeAll allowedLangs={restaurant?.languages} />
      </div>

      {/* Items list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {filteredItems.length === 0 && (
          <Card style={{ padding: 32, textAlign: 'center' }}>
            <p style={{ fontSize: 14, color: C.im }}>Nema jela. Klikni &quot;Novo jelo&quot; za dodavanje.</p>
          </Card>
        )}
        {filteredItems.map((item) => (
          <Card key={item.id} style={{ padding: 16, opacity: item.is_active ? 1 : 0.35 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              {item.image_url && (
                <img src={item.image_url} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: '8px', border: `1px solid ${C.bl}`, flexShrink: 0 }} alt="" />
              )}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 14, fontFamily: "'DM Mono', monospace", fontWeight: 600 }}>{formatPrice(item.price)}</span>
                  <span style={{ fontSize: 10, color: C.im, background: C.sa, padding: '2px 8px', borderRadius: 10 }}>{item.category_id || 'Glavna jela'}</span>
                  {item.badge && <Badge type={item.badge} />}
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 1 }}>
                  {getName(item, (lang === 'all' ? 'hr' : lang) as Lang)}
                </div>
                {getDesc(item, (lang === 'all' ? 'hr' : lang) as Lang) && (
                  <p style={{ fontSize: 12, color: C.im, lineHeight: 1.4, fontStyle: 'italic' }}>
                    {getDesc(item, (lang === 'all' ? 'hr' : lang) as Lang)}
                  </p>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
                <button onClick={() => startEdit(item)} style={{ padding: '6px 10px', background: C.sa, border: `1px solid ${C.bd}`, borderRadius: '6px', fontSize: 11, cursor: 'pointer', color: C.is }}>✏️</button>
                <button onClick={() => updateItem(item.id, { is_active: !item.is_active })} style={{ padding: '6px 10px', background: item.is_active ? '#F0FDF4' : C.sa, border: `1px solid ${item.is_active ? C.ok : C.bd}`, borderRadius: '6px', fontSize: 11, cursor: 'pointer' }}>
                  {item.is_active ? '✓' : '○'}
                </button>
                <button onClick={() => setDeleteConfirm(item.id)} style={{ padding: '6px 10px', background: '#FEF2F2', border: '1px solid #FCA5A5', borderRadius: '6px', fontSize: 11, cursor: 'pointer', color: C.err }}>✕</button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
