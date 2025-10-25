'use client'

import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { supabase } from '../../lib/supabaseClient'

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-white to-neutral-50 px-4 py-10 text-neutral-900">
      <div className="mx-auto w-full max-w-md space-y-6">
        <header className="text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">Welcome back</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900">Sign in to Local Korea</h1>
          <p className="mt-2 text-sm text-neutral-500">
            Access your saved experiences, bookings, and host dashboard in one place.
          </p>
        </header>
        <div className="rounded-3xl border border-white/60 bg-white/90 p-6 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.8)] backdrop-blur">
          <Auth
            supabaseClient={supabase}
            view="sign_in"
            providers={['google']}
            appearance={{
              theme: ThemeSupa,
              variables: { default: { colors: { brand: '#111111', brandAccent: '#111111' } } }
            }}
            redirectTo={typeof window !== 'undefined' ? `${window.location.origin}/profile` : undefined}
          />
        </div>
      </div>
    </div>
  )
}
