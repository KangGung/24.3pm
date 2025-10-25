export default function HostDashboard() {
  const kpis = [
    { label: 'Upcoming events', value: 3, trend: '+1 this week' },
    { label: 'Tickets sold (7d)', value: 128, trend: '+12%' },
    { label: 'Gross revenue (₩)', value: '2,460,000', trend: '▲ steady' }
  ]

  const recent = [
    { id: 1, title: 'Traditional Tea Ceremony', buyer: 'Sophie L.', qty: 2, time: '5m ago' },
    { id: 2, title: 'Seoul Night Cruise', buyer: 'Arman R.', qty: 3, time: '23m ago' },
    { id: 3, title: 'Kimchi Class', buyer: 'Hannah K.', qty: 1, time: '1h ago' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-white to-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-20 border-b border-neutral-100/80 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center justify-between px-4 py-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">Host space</p>
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Dashboard</h1>
          </div>
          <a
            href="#"
            className="rounded-2xl bg-neutral-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition active:scale-95"
          >
            New event
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-md space-y-8 px-4 pb-28 pt-8">
        <section className="rounded-3xl border border-white/60 bg-white/90 p-5 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.8)] backdrop-blur">
          <h2 className="text-base font-semibold text-neutral-900">Good afternoon, host 👋</h2>
          <p className="mt-1 text-sm text-neutral-500">You're on track to fill the weekend experiences.</p>
          <div className="mt-4 flex items-center gap-3 text-xs text-neutral-500">
            <span className="rounded-full bg-neutral-900/5 px-3 py-1">Auto-share to WhatsApp enabled</span>
            <span className="rounded-full bg-neutral-900/5 px-3 py-1">Payout: Thu</span>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="rounded-3xl border border-neutral-200/70 bg-white/80 p-4 text-sm shadow-sm">
              <p className="text-xs uppercase tracking-wide text-neutral-400">{kpi.label}</p>
              <p className="mt-2 text-xl font-semibold text-neutral-900">{kpi.value}</p>
              <p className="text-xs text-green-600">{kpi.trend}</p>
            </div>
          ))}
        </section>

        <section className="space-y-3 rounded-3xl border border-neutral-200/70 bg-white/80 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-neutral-900">Recent registrations</h2>
            <button className="text-sm font-medium text-neutral-500 transition hover:text-neutral-900">View all</button>
          </div>
          <ul className="space-y-2">
            {recent.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 rounded-2xl border border-transparent bg-white/80 p-3 shadow-sm">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-neutral-900 line-clamp-1">{r.title}</p>
                  <p className="text-xs text-neutral-500">
                    {r.buyer} · {r.qty} ticket(s)
                  </p>
                </div>
                <span className="text-xs text-neutral-400">{r.time}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-dashed border-neutral-300 bg-white/80 p-5 text-sm text-neutral-500 shadow-sm">
          <h3 className="text-base font-semibold text-neutral-900">Need to do</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Upload final photos for Seoul Night Cruise</li>
            <li>Confirm translator for Kimchi Class</li>
            <li>Share meeting point update with upcoming guests</li>
          </ul>
        </section>
      </main>
    </div>
  )
}
