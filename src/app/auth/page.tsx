'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import { C } from '@/lib/constants'
import { Card } from '@/components/ui'
import { Spinner } from '@/components/ui'

export default function AuthPage() {
  const router = useRouter()
  const supabase = createClient()

  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit() {
    if (!email.trim() || !password.trim()) {
      setError('Unesite email i lozinku.')
      return
    }
    if (mode === 'register' && !name.trim()) {
      setError('Unesite ime.')
      return
    }
    if (!email.includes('@')) {
      setError('Neispravan email.')
      return
    }
    if (password.length < 6) {
      setError('Lozinka mora imati barem 6 znakova.')
      return
    }

    setLoading(true)
    setError('')

    try {
      if (mode === 'register') {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { name } },
        })
        if (signUpError) {
          setError(signUpError.message === 'User already registered'
            ? 'Email je već registriran.'
            : signUpError.message)
          setLoading(false)
          return
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (signInError) {
          setError('Neispravan email ili lozinka.')
          setLoading(false)
          return
        }
      }

      router.push('/onboarding')
    } catch (e) {
      setError('Nešto je pošlo krivo. Pokušajte ponovo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: C.bg,
        padding: 16,
      }}
    >
      <div style={{ width: '100%', maxWidth: 420 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 24,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                background: C.ink,
                borderRadius: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ color: C.accent, fontSize: 18, fontWeight: 800 }}>
                M
              </span>
            </div>
            <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-.04em' }}>
              Menu<span style={{ color: C.accent }}>Gen</span>
            </span>
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>
            {mode === 'login' ? 'Prijavi se' : 'Kreiraj račun'}
          </h2>
          <p style={{ fontSize: 13, color: C.im }}>
            {mode === 'login'
              ? 'Unesite podatke za pristup.'
              : 'Besplatno za početi.'}
          </p>
        </div>

        <Card style={{ padding: 32 }}>
          {mode === 'register' && (
            <div style={{ marginBottom: 14 }}>
              <label
                style={{
                  fontSize: 10,
                  textTransform: 'uppercase',
                  letterSpacing: '.08em',
                  color: C.im,
                  fontWeight: 600,
                  display: 'block',
                  marginBottom: 6,
                }}
              >
                Ime
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Vaše ime"
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  border: `1px solid ${C.bd}`,
                  borderRadius: '8px',
                  fontSize: 14,
                  background: C.sa,
                  boxSizing: 'border-box',
                }}
              />
            </div>
          )}

          <div style={{ marginBottom: 14 }}>
            <label
              style={{
                fontSize: 10,
                textTransform: 'uppercase',
                letterSpacing: '.08em',
                color: C.im,
                fontWeight: 600,
                display: 'block',
                marginBottom: 6,
              }}
            >
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="vas@email.com"
              style={{
                width: '100%',
                padding: '12px 14px',
                border: `1px solid ${C.bd}`,
                borderRadius: '8px',
                fontSize: 14,
                background: C.sa,
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label
              style={{
                fontSize: 10,
                textTransform: 'uppercase',
                letterSpacing: '.08em',
                color: C.im,
                fontWeight: 600,
                display: 'block',
                marginBottom: 6,
              }}
            >
              Lozinka
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="••••••••"
              style={{
                width: '100%',
                padding: '12px 14px',
                border: `1px solid ${C.bd}`,
                borderRadius: '8px',
                fontSize: 14,
                background: C.sa,
                boxSizing: 'border-box',
              }}
            />
          </div>

          {error && (
            <div
              style={{
                padding: '10px 14px',
                background: '#FEF2F2',
                border: '1px solid #FCA5A5',
                borderRadius: '8px',
                fontSize: 12,
                color: '#991B1B',
                marginBottom: 14,
              }}
            >
              {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: '100%',
              padding: 14,
              background: C.ink,
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: 14,
              fontWeight: 600,
              cursor: loading ? 'wait' : 'pointer',
              opacity: loading ? 0.7 : 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            {loading && <Spinner />}
            {mode === 'login' ? 'Prijavi se' : 'Registriraj se'}
          </button>

          <div style={{ textAlign: 'center', marginTop: 16, fontSize: 13 }}>
            <span style={{ color: C.im }}>
              {mode === 'login' ? 'Nemaš račun? ' : 'Već imaš račun? '}
            </span>
            <button
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login')
                setError('')
              }}
              style={{
                background: 'none',
                border: 'none',
                color: C.accent,
                fontWeight: 600,
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              {mode === 'login' ? 'Registriraj se' : 'Prijavi se'}
            </button>
          </div>
        </Card>
      </div>
    </div>
  )
}
