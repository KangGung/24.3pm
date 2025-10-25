'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

type SUser = {
  id: string
  email: string | null
  user_metadata?: { name?: string; full_name?: string; picture?: string }
}

export default function ProfileScreen() {
  const [user, setUser] = useState<SUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      const {
        data: { user }
      } = await supabase.auth.getUser()
      if (!mounted) return
      setUser((user as any) ?? null)
      setLoading(false)
    })()
    return () => {
      mounted = false
    }
  }, [])

  const signOut = async () => {
    await supabase.auth.signOut()
    const {
      data: { user }
    } = await supabase.auth.getUser()
    setUser((user as any) ?? null)
  }

  const Header = () => (
    <header className="sticky top-0 z-20 border-b border-neutral-100/80 bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-md px-4 py-5">
        <p className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">Account</p>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Profile</h1>
        <p className="mt-1 text-sm text-neutral-500">Manage your bookings, preferences, and host settings.</p>
      </div>
    </header>
  )

  if (loading) {
    return (
      <div className="relative mx-auto max-w-md pb-24">
        <Header />
        <div className="px-4 pt-6">
          <div className="animate-pulse space-y-4">
            <div className="h-24 rounded-3xl bg-neutral-100" />
            <div className="h-20 rounded-3xl bg-neutral-100" />
            <div className="h-20 rounded-3xl bg-neutral-100" />
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="relative mx-auto max-w-md pb-24">
        <Header />
        <main className="space-y-6 px-4 pt-8">
          <section className="rounded-3xl border border-dashed border-neutral-300 bg-white/80 p-6 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-neutral-900/5 text-neutral-400">
              👋
            </div>
            <h2 className="mt-4 text-lg font-semibold text-neutral-900">You're browsing as a guest</h2>
            <p className="mt-2 text-sm text-neutral-500">
              Sign in to keep track of bookings, save favourite hosts, and manage your experiences.
            </p>
            <a
              href="/login"
              className="mt-4 inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition active:scale-95"
            >
              Sign in or create an account
            </a>
          </section>
        </main>
      </div>
    )
  }

  const displayName =
    user.user_metadata?.name || user.user_metadata?.full_name || user.email?.split('@')[0] || 'User'

  const avatar = user.user_metadata?.picture || `https://i.pravatar.cc/100?u=${user.id}`

  return (
    <div className="relative mx-auto max-w-md pb-28">
      <Header />
      <main className="space-y-8 px-4 pt-8">
        <section className="rounded-3xl border border-white/60 bg-white/90 p-5 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.8)] backdrop-blur">
          <div className="flex items-center gap-4">
            <Image src={avatar} alt={displayName} width={60} height={60} className="rounded-full" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-neutral-900">{displayName}</p>
              <p className="text-xs text-neutral-500">{user.email ?? '—'}</p>
            </div>
            <div className="flex flex-col items-end gap-2 text-xs font-semibold">
              <a
                href="/login"
                className="inline-flex items-center justify-center rounded-2xl border border-neutral-200 px-3 py-2 text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-50"
              >
                Manage
              </a>
              <button
                onClick={signOut}
                className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-3 py-2 text-white transition active:scale-95"
              >
                Sign out
              </button>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-3">
          <div className="rounded-3xl border border-neutral-200/70 bg-white/80 p-4 text-sm shadow-sm">
            <p className="text-xs uppercase tracking-wide text-neutral-400">Upcoming</p>
            <p className="mt-2 text-xl font-semibold text-neutral-900">0 bookings</p>
          </div>
          <div className="rounded-3xl border border-neutral-200/70 bg-white/80 p-4 text-sm shadow-sm">
            <p className="text-xs uppercase tracking-wide text-neutral-400">Hosting</p>
            <p className="mt-2 text-xl font-semibold text-neutral-900">Get started</p>
          </div>
        </section>

        <section className="space-y-3 rounded-3xl border border-neutral-200/70 bg-white/80 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-neutral-900">My bookings</h2>
            <span className="rounded-full bg-neutral-900/5 px-3 py-1 text-xs text-neutral-500">Coming soon</span>
          </div>
          <p className="text-sm text-neutral-500">No bookings yet. Browse the home tab to find your first experience.</p>
        </section>
      </main>
    </div>
  )
}
