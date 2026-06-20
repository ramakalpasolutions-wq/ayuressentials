'use client'

import { useState } from 'react'
import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'

const DEMO_ACCOUNTS = [
  {
    label: 'Admin',
    email: 'admin@aarshadhaatu.com',
    password: 'Admin@123456',
    icon: '👑',
  },
  {
    label: 'User',
    email: 'user@aarshadhaatu.com',
    password: 'User@123456',
    icon: '👤',
  },
]

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  function fillDemoCredentials(account) {
    setForm({ email: account.email, password: account.password })
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || 'Invalid email or password')
        setLoading(false)
        return
      }

      // Save to localStorage
      localStorage.setItem('user', JSON.stringify(data.user))
      localStorage.setItem('token', data.token)

      // Show success message
      setSuccess(`✅ Welcome ${data.user.name}! Redirecting...`)

      // Wait 1 second then redirect
      setTimeout(() => {
        if (data.user.role === 'admin') {
          window.location.href = '/admin'
        } else {
          window.location.href = '/'
        }
      }, 1000)
    } catch (err) {
      setError('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <main className="galaxy-bg min-h-screen flex items-center justify-center px-4 py-20">
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/3 w-[400px] h-[400px] rounded-full blur-3xl"
          style={{ background: 'rgba(232, 180, 18, 0.06)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full blur-3xl"
          style={{ background: 'rgba(74, 124, 89, 0.06)' }}
        />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <Reveal>
          <div className="glass-gold rounded-3xl p-8 md:p-10">
            <div className="text-center mb-8">
              <Link href="/" className="inline-block mb-4">
                <span
                  className="text-3xl font-semibold"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  <span className="gradient-text">Aarsh</span>
                  <span style={{ color: 'var(--cream)' }}>adhaatu</span>
                </span>
              </Link>
              <p className="text-white/55 text-sm">
                Welcome back. Sign in to your account.
              </p>
            </div>

            {/* Demo Credentials */}
            <div
              className="mb-6 rounded-2xl p-4"
              style={{
                background: 'rgba(232, 180, 18, 0.04)',
                border: '1px dashed rgba(232, 180, 18, 0.2)',
              }}
            >
              <p
                className="text-xs uppercase tracking-[0.2em] mb-3 text-center"
                style={{ color: 'var(--gold-light)' }}
              >
                Quick Demo Login
              </p>
              <div className="grid grid-cols-2 gap-2">
                {DEMO_ACCOUNTS.map((account) => (
                  <button
                    key={account.label}
                    type="button"
                    onClick={() => fillDemoCredentials(account)}
                    className="glass rounded-xl px-3 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:bg-white/[0.08] transition flex items-center justify-center gap-2"
                  >
                    <span>{account.icon}</span>
                    <span>{account.label}</span>
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-white/35 text-center mt-3">
                Click to auto-fill credentials
              </p>
            </div>

            {/* SUCCESS MESSAGE */}
            {success && (
              <div
                className="mb-6 rounded-2xl px-4 py-3 text-sm text-center"
                style={{
                  background: 'rgba(74, 124, 89, 0.15)',
                  border: '1px solid rgba(74, 124, 89, 0.3)',
                  color: '#86efac',
                }}
              >
                {success}
              </div>
            )}

            {/* ERROR MESSAGE */}
            {error && (
              <div
                className="mb-6 rounded-2xl px-4 py-3 text-sm"
                style={{
                  background: 'rgba(220, 50, 50, 0.1)',
                  border: '1px solid rgba(220, 50, 50, 0.2)',
                  color: '#f87171',
                }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs uppercase tracking-[0.2em] text-white/50 mb-2"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className="input-dark w-full rounded-xl px-4 py-3"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-xs uppercase tracking-[0.2em] text-white/50 mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    className="input-dark w-full rounded-xl px-4 py-3 pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition text-sm"
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              <div className="text-right">
                <Link
                  href="/forgot-password"
                  className="text-xs hover:underline transition"
                  style={{ color: 'var(--gold-light)' }}
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading || !!success}
                className="btn-shimmer w-full rounded-xl py-3.5 font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed transition"
                style={{
                  background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                  color: '#111',
                }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                    Signing in...
                  </span>
                ) : success ? (
                  'Redirecting...'
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <p className="text-center text-sm text-white/50 mt-8">
              Don&apos;t have an account?{' '}
              <Link
                href="/register"
                className="font-medium hover:underline transition"
                style={{ color: 'var(--gold-light)' }}
              >
                Create one
              </Link>
            </p>
          </div>
        </Reveal>
      </div>
    </main>
  )
}