'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import { useAppStore } from '@/lib/store'
import { C, PLANS } from '@/lib/constants'
import { ProBadge, Toast, UpgradeModal } from '@/components/ui'
import type { Profile, Restaurant } from '@/types'

const NAV_ITEMS = [
  { id: 'dash', path: '/dashboard', label: 'Dashboard', icon: '🏠', pro: false },
  { id: 'gen', path: '/dashboard/generator', label: 'AI Generator', icon: '✨', pro: false },
  { id: 'menu', path: '/dashboard/menu', label: 'Jelovnik', icon: '📋', pro: false },
  { id: 'qr', path: '/dashboard/qr', label: 'QR Meni', icon: '📱', pro: true },
  { id: 'print', path: '/dashboard/print', label: 'Print Meni', icon: '🖨️', pro: false },
  { id: 'ig', path: '/dashboard/social', label: 'Social', icon: '📸', pro: true },
  { id: 'del', path: '/dashboard/delivery', label: 'Delivery', icon: '🚚', pro: true },
  { id: 'set', path: '/dashboard/settings', label: 'Postavke', icon: '⚙️', pro: false },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const supabase = createClient()
  const { user, setUser, restaurant, setRestaurant, toast, clearToast, upgradeFeature, setUpgradeFeature, isFree } = useAppStore()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // Load user profile and restaurant on mount
  useEffect(() => {
    async function loadData() {
      const { data: { user: authUser } } = await supabase.auth.getUser()
      if (!authUser) {
        router.push('/auth')
        return
      }

      // Load profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single()

      if (profile) {
        setUser({
          id: profile.id,
          email: profile.email,
          name: profile.name,
          plan: profile.plan,
          ai_used: profile.ai_used,
          is_admin: profile.is_admin,
        })
      }

      // Load restaurant
      const { data: rest } = await supabase
        .from('restaurants')
        .select('*')
        .eq('owner_id', authUser.id)
        .single()

      if (rest) {
        setRestaurant(rest)
      } else if (!pathname.includes('onboarding')) {
        // No restaurant yet — redirect to onboarding
        router.push('/onboarding')
        return
      }

      setLoading(false)
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', background: C.bg }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 36, height: 36, background: C.ink, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
            <span style={{ color: C.accent, fontSize: 18, fontWeight: 800 }}>M</span>
          </div>
          <p style={{ fontSize: 13, color: C.im }}>Učitavanje...</p>
        </div>
      </div>
    )
  }

  const plan = PLANS[user?.plan || 'free'] || PLANS.free
  const isAdmin = user?.is_admin
  const free = isFree()
  const initials = (restaurant?.name || 'R').charAt(0).toUpperCase()

  const navItems = [...NAV_ITEMS]
  if (isAdmin) {
    navItems.push({ id: 'admin', path: '/dashboard/admin', label: 'Admin', icon: '👤', pro: false })
  }

  function navigateTo(path: string, isPro: boolean) {
    setSidebarOpen(false)
    router.push(path)
  }

  const sidebar = (
    <aside
      style={{
        width: 248,
        background: C.sf,
        borderRight: `1px solid ${C.bd}`,
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        height: '100%',
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: '20px 24px',
          borderBottom: `1px solid ${C.bd}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: '-.04em', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 28, background: C.ink, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: C.accent, fontSize: 14, fontWeight: 800 }}>M</span>
          </div>
          <span>Menu<span style={{ color: C.accent }}>Gen</span></span>
        </div>
      </div>

      {/* Upgrade banner for free users */}
      {free && (
        <div
          onClick={() => setUpgradeFeature('Sezonski plan')}
          style={{
            margin: '12px 10px 0',
            padding: '10px 14px',
            background: 'linear-gradient(135deg,#FEF3E2,#FDE8CD)',
            borderRadius: '8px',
            fontSize: 11,
            color: '#92400E',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            cursor: 'pointer',
          }}
        >
          ⭐ Nadogradi na Sezonski
        </div>
      )}

      {/* Navigation */}
      <nav style={{ padding: '14px 10px', flex: 1, display: 'flex', flexDirection: 'column', gap: 1, overflowY: 'auto' }}>
        {navItems.map((item, idx) => {
          const isActive = pathname === item.path || (item.path !== '/dashboard' && pathname.startsWith(item.path))
          const isHover = hover === item.id
          const locked = item.pro && free

          return (
            <div key={item.id}>
              {idx === 1 && <div style={{ height: 1, background: C.bl, margin: '8px 14px' }} />}
              {idx === navItems.length - (isAdmin ? 2 : 1) && <div style={{ height: 1, background: C.bl, margin: '8px 14px' }} />}
              <button
                onClick={() => navigateTo(item.path, item.pro)}
                onMouseEnter={() => setHover(item.id)}
                onMouseLeave={() => setHover(null)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 11,
                  padding: '10px 16px',
                  border: 'none',
                  borderRadius: '8px',
                  background: isActive ? `linear-gradient(135deg,${C.sa},${C.bg})` : isHover ? C.sa : 'transparent',
                  color: locked ? C.im : isActive ? C.ink : isHover ? C.is : C.im,
                  fontSize: 13,
                  fontWeight: isActive ? 600 : 500,
                  cursor: 'pointer',
                  textAlign: 'left',
                  opacity: locked ? 0.55 : 1,
                  boxShadow: isActive ? '0 1px 3px rgba(0,0,0,.04)' : 'none',
                  transition: 'all .2s',
                }}
              >
                <span style={{ opacity: isActive ? 1 : 0.45, transition: 'opacity .2s', fontSize: 15 }}>
                  {item.icon}
                </span>
                {item.label}
                {locked && <ProBadge />}
                {isActive && !locked && (
                  <div style={{ marginLeft: 'auto', width: 5, height: 5, borderRadius: '50%', background: C.accent }} />
                )}
              </button>
            </div>
          )
        })}
      </nav>

      {/* User section */}
      <div style={{ padding: '16px 20px', borderTop: `1px solid ${C.bd}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              background: `linear-gradient(135deg,${C.ink},#44403C)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 13,
              fontWeight: 700,
              color: C.accent,
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            {restaurant?.logo_url ? (
              <img src={restaurant.logo_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
            ) : (
              initials
            )}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user?.name || user?.email || 'Guest'}
            </div>
            <div style={{ fontSize: 10, color: isAdmin ? '#DC2626' : C.accent, fontWeight: 500 }}>
              {isAdmin ? 'Admin' : `${plan.name} plan`}
            </div>
          </div>
        </div>
      </div>
    </aside>
  )

  return (
    <div style={{ display: 'flex', height: '100vh', background: C.bg, position: 'relative' }}>
      {/* Desktop sidebar */}
      <div className="no-print hidden md:block" style={{ height: '100vh' }}>
        {sidebar}
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="no-print md:hidden"
          style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex' }}
        >
          <div style={{ width: 280, maxWidth: '85vw', background: C.sf, height: '100%', boxShadow: '4px 0 20px rgba(0,0,0,.1)', overflowY: 'auto' }}>
            {sidebar}
          </div>
          <div onClick={() => setSidebarOpen(false)} style={{ flex: 1, background: 'rgba(0,0,0,.3)' }} />
        </div>
      )}

      {/* Main content */}
      <main style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
        {/* Mobile header */}
        <div
          className="no-print md:hidden"
          style={{
            padding: '14px 16px',
            borderBottom: `1px solid ${C.bd}`,
            background: C.sf,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            flexShrink: 0,
          }}
        >
          <button
            onClick={() => setSidebarOpen(true)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.ink, padding: 4, fontSize: 20 }}
          >
            ☰
          </button>
          <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-.03em' }}>
            Menu<span style={{ color: C.accent }}>Gen</span>
          </span>
        </div>

        <div style={{ padding: '32px 40px', flex: 1 }}>
          <div style={{ maxWidth: 920 }}>{children}</div>
        </div>
      </main>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onUndo={toast.onUndo}
          onClose={clearToast}
        />
      )}

      {/* Upgrade modal */}
      {upgradeFeature && (
        <UpgradeModal
          feature={upgradeFeature}
          onClose={() => setUpgradeFeature(null)}
        />
      )}
    </div>
  )
}
