'use client'

import { supabase } from '../lib/supabaseClient'
import Image from 'next/image'
import { ArrowLeft, CalendarDays, MapPin, Users } from 'lucide-react'
import type { EventItem } from './types'

export default function EventDetail({ event, onBack }: { event: EventItem | null; onBack: () => void }) {
  const data =
    event ?? {
      id: 0,
      slug: 'fallback-event',
      title: 'Traditional Tea Ceremony',
      city: 'Seoul',
      language: ['EN', 'KR'],
      date: 'Sep 06',
      priceKRW: 15000,
      image: 'https://images.unsplash.com/photo-1523908957990-36f52d52c3b8?q=80&w=1200&auto=format&fit=crop',
      cover: 'https://images.unsplash.com/photo-1523908957990-36f52d52c3b8?q=80&w=1200&auto=format&fit=crop',
      description: 'Join a traditional Korean tea ceremony in a serene hanok. Learn history and rituals with a local host.',
      host: { name: 'Minji', avatar: 'https://i.pravatar.cc/100?img=5' }
    }

  const gallery = [
    data.cover || data.image,
    'https://images.unsplash.com/photo-1608354584374-2f7d8a6aa8f5?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1595147389795-37094173bfd2?q=80&w=1200&auto=format&fit=crop'
  ]

  const keyFacts = [
    { label: 'Date', value: data.date, icon: CalendarDays },
    { label: 'Language', value: data.language.join(' / '), icon: Users },
    { label: 'City', value: data.city, icon: MapPin }
  ]

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-white via-white to-neutral-50 text-neutral-900">
      <div className="relative h-72 w-full overflow-hidden">
        <Image
          src={data.cover || data.image}
          alt={data.title}
          fill
          priority
          sizes="100vw"
          className="object-cover brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
        <button
          onClick={onBack}
          className="absolute left-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-md backdrop-blur transition hover:bg-white"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="absolute inset-x-0 bottom-0 px-5 pb-6 text-white">
          <p className="text-xs uppercase tracking-[0.24em] text-white/70">Hosted experience</p>
          <h1 className="mt-1 text-3xl font-semibold leading-tight drop-shadow-sm">{data.title}</h1>
          <p className="mt-2 flex items-center gap-2 text-sm text-white/80">
            <MapPin className="h-4 w-4" /> {data.city}
          </p>
        </div>
      </div>

      <main className="mx-auto max-w-md -mt-10 space-y-8 px-4 pb-36">
        <section className="rounded-3xl border border-white/60 bg-white/90 p-5 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.8)] backdrop-blur">
          <div className="flex items-center gap-4">
            <Image src={data.host.avatar} alt={data.host.name} width={54} height={54} className="rounded-full" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-neutral-900">Hosted by {data.host.name}</p>
              <p className="text-xs text-neutral-500">Verified local expert · 4.9 ★ rating</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-neutral-500">From</p>
              <p className="text-lg font-extrabold">₩{data.priceKRW.toLocaleString()}</p>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {keyFacts.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-2xl border border-neutral-200/60 bg-white/70 p-3 text-sm shadow-sm"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-neutral-900 text-white">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wide text-neutral-400">{label}</p>
                <p className="font-medium text-neutral-800">{value}</p>
              </div>
            </div>
          ))}
        </section>

        <section>
          <h2 className="text-lg font-semibold text-neutral-900">About this experience</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">
            {data.description}
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-base font-semibold text-neutral-900">Sneak peek</h3>
          <div className="-mx-4 overflow-x-auto px-1">
            <div className="flex gap-3 pb-2">
              {gallery.map((src, i) => (
                <div key={i} className="relative h-40 w-56 shrink-0 overflow-hidden rounded-3xl">
                  <Image src={src} alt={`gallery-${i}`} fill sizes="224px" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-base font-semibold text-neutral-900">Meeting point</h3>
          <div className="flex h-40 items-center justify-center rounded-3xl border border-dashed border-neutral-300 bg-white/70 text-sm text-neutral-500">
            Map placeholder (Kakao/Google coming soon)
          </div>
        </section>
      </main>

      <div className="sticky bottom-0 z-30 bg-gradient-to-t from-white via-white/95 to-white/40 px-4 pb-6 pt-4">
        <div className="mx-auto flex max-w-md items-center justify-between rounded-3xl border border-neutral-200/70 bg-white/90 p-4 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.85)] backdrop-blur">
          <div>
            <p className="text-xs text-neutral-500">Total</p>
            <p className="text-xl font-bold">₩{data.priceKRW.toLocaleString()}</p>
          </div>
          <button
            onClick={async () => {
              const {
                data: { user }
              } = await supabase.auth.getUser()
              if (!user) {
                window.location.href = '/login'
                return
              }
              alert('Logged in ✔️ — booking flow coming next.')
            }}
            className="rounded-2xl bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition active:scale-95"
          >
            Book now
          </button>
        </div>
      </div>
    </div>
  )
}
