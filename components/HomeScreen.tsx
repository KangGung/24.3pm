'use client'

import Image from 'next/image'
import { CalendarDays, MapPin, Search as SearchIcon, SlidersHorizontal, Users } from 'lucide-react'
import type { EventItem } from './types'

export default function HomeScreen({ events, onSelect }: { events: EventItem[]; onSelect: (ev: EventItem) => void }) {
  const featured = events[0]
  const trending = events.slice(1, 5)
  const upcoming = events.slice(0, 3)
  const languages = Array.from(new Set(events.flatMap((ev) => ev.language)))

  return (
    <div className="relative mx-auto max-w-md pb-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 rounded-b-[3rem] bg-gradient-to-b from-white via-white to-white/0" />

      <header className="sticky top-0 z-20 border-b border-neutral-100/80 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-md px-4 py-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">Discover Seoul</p>
              <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Local Korea</h1>
            </div>
            <a
              href="/profile"
              className="rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-semibold text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-50"
            >
              Profile
            </a>
          </div>

          <div className="flex items-center gap-2 rounded-3xl bg-white p-2 shadow-[0_12px_30px_-20px_rgba(15,23,42,0.45)] ring-1 ring-black/5">
            <div className="flex flex-1 items-center gap-2 rounded-2xl bg-neutral-100/80 px-3 py-2">
              <SearchIcon className="h-5 w-5 shrink-0 text-neutral-500" />
              <input
                placeholder="Search events, places, hosts..."
                className="w-full bg-transparent text-sm text-neutral-700 outline-none"
              />
            </div>
            <button className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-neutral-900 text-white transition active:scale-95">
              <SlidersHorizontal className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            {languages.map((lang) => (
              <span key={lang} className="rounded-full bg-neutral-900/5 px-3 py-1 font-medium text-neutral-600 shadow-inner">
                {lang === 'EN' ? 'English Friendly' : lang === 'KR' ? '한국어' : lang}
              </span>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-md space-y-10 px-4 pt-6">
        <section aria-label="Featured Event" className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Editor's pick</p>
              <h2 className="text-xl font-bold text-neutral-900">Weekend highlight</h2>
            </div>
            <button
              onClick={() => onSelect(featured)}
              className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-semibold text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-50"
            >
              View
            </button>
          </div>
          <button
            className="relative block h-64 w-full overflow-hidden rounded-[28px] shadow-[0_28px_60px_-32px_rgba(15,23,42,0.6)] transition active:scale-[0.99]"
            onClick={() => onSelect(featured)}
          >
            <Image
              src={featured.cover || featured.image}
              alt={featured.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-left text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/80">Featured experience</p>
              <h3 className="mt-1 text-2xl font-semibold leading-tight drop-shadow-sm">{featured.title}</h3>
              <p className="mt-2 flex items-center gap-2 text-sm text-white/80">
                <MapPin className="h-4 w-4" /> {featured.city}
              </p>
            </div>
          </button>
        </section>

        <section aria-label="Trending This Week" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-neutral-900">Trending this week</h3>
            <button className="text-sm font-medium text-neutral-500 transition hover:text-neutral-900">See all</button>
          </div>
          <div className="-mx-4 overflow-x-auto px-4">
            <div className="flex gap-4 pb-2">
              {trending.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelect(item)}
                  className="group relative h-48 w-44 shrink-0 overflow-hidden rounded-3xl bg-neutral-200 text-left shadow-[0_20px_50px_-30px_rgba(15,23,42,0.7)] transition active:scale-[0.99]"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="176px"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 space-y-1 p-4 text-white">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-white/70">{item.city}</p>
                    <h4 className="text-base font-semibold leading-tight">{item.title}</h4>
                    <p className="flex items-center gap-2 text-xs text-white/70">
                      <CalendarDays className="h-3.5 w-3.5" /> {item.date}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section aria-label="Upcoming Events" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-neutral-900">Upcoming with spots left</h3>
            <span className="rounded-full bg-neutral-900/5 px-3 py-1 text-xs font-medium text-neutral-600">{upcoming.length} picks</span>
          </div>
          <ul className="space-y-3">
            {upcoming.map((ev) => (
              <li key={ev.id}>
                <button
                  onClick={() => onSelect(ev)}
                  className="flex w-full items-center gap-3 rounded-3xl bg-white p-3 text-left shadow-[0_12px_40px_-32px_rgba(15,23,42,0.8)] transition hover:-translate-y-0.5 active:scale-[0.99]"
                >
                  <div className="relative h-16 w-16 overflow-hidden rounded-2xl">
                    <Image src={ev.image} alt={ev.title} fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-sm font-semibold text-neutral-900 line-clamp-2">{ev.title}</p>
                    <p className="text-xs text-neutral-500">{ev.city} · {ev.language.join('/')}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-neutral-500">
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5" /> {ev.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" /> Host {ev.host.name.split(' ')[0]}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between text-right text-sm font-semibold text-neutral-900">
                    <span className="rounded-full bg-neutral-900 px-3 py-1 text-xs text-white">₩{ev.priceKRW.toLocaleString()}</span>
                    <span className="text-[11px] font-medium text-neutral-400">Tap to view</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}
