'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Reveal from '@/components/ui/Reveal'

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Client-side validation
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      setLoading(false)
      return
    }

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || 'Registration failed')
        return
      }

      // If API returns token, store it
      if (data.token) {
        localStorage.setItem('token', data.token)
      }

      if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user))
      }

      router.push('/')
      router.refresh()
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="galaxy-bg min-h-screen flex items-center justify-center px-4 py-20">
      {/* Background glows */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 right-1/3 w-[400px] h-[400px] rounded-full blur-3xl"
          style={{ background: 'rgba(74, 124, 89, 0.06)' }}
        />
        <div
          className="absolute bottom-1/3 left-1/4 w-[300px] h-[300px] rounded-full blur-3xl"
          style={{ background: 'rgba(232, 180, 18, 0.06)' }}
        />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <Reveal>
          <div className="glass-gold rounded-3xl p-8 md:p-10">
            {/* Logo / Brand */}
            <div className="text-center mb-8">
              <Link href="/" className="inline-block mb-4">
                <span className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <span className="gradient-text">Aarsh</span>
                  <span style={{ color: 'var(--cream)' }}>adhaatu</span>
                </span>
              </Link>
              <p className="text-white/55 text-sm">
                Create your account and start your wellness journey.
              </p>
            </div>

            {/* Error */}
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

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs uppercase tracking-[0.2em] text-white/50 mb-2"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                  className="input-dark w-full rounded-xl px-4 py-3"
                />
              </div>

              {/* Email */}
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

              {/* Password */}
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
                    autoComplete="new-password"
                    placeholder="At least 6 characters"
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

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-xs uppercase tracking-[0.2em] text-white/50 mb-2"
                >
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  className="input-dark w-full rounded-xl px-4 py-3"
                />
                {form.confirmPassword && form.password !== form.confirmPassword && (
                  <p className="text-xs mt-1.5" style={{ color: '#f87171' }}>
                    Passwords don&apos;t match
                  </p>
                )}
              </div>

              {/* Terms */}
              <p className="text-xs text-white/40 leading-6">
                By creating an account, you agree to our{' '}
                <Link href="/terms" className="underline hover:text-white/60 transition">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="underline hover:text-white/60 transition">
                  Privacy Policy
                </Link>.
              </p>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="btn-shimmer w-full rounded-xl py-3.5 font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed transition"
                style={{
                  background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                  color: '#111',
                }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                    Creating account...
                  </span>
                ) : (
                  'Create Account'
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-7">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-xs text-white/30 uppercase tracking-wider">or</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            {/* Google */}
            <button
              type="button"
              className="glass w-full rounded-xl py-3.5 font-medium text-sm flex items-center justify-center gap-3 hover:bg-white/[0.06] transition"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Continue with Google
            </button>

            {/* Login link */}
            <p className="text-center text-sm text-white/50 mt-8">
              Already have an account?{' '}
              <Link
                href="/login"
                className="font-medium hover:underline transition"
                style={{ color: 'var(--gold-light)' }}
              >
                Sign in
              </Link>
            </p>
          </div>
        </Reveal>
      </div>
    </main>
  )
}