export default function HostNewEvent() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-white to-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-20 border-b border-neutral-100/80 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center justify-between px-4 py-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">Host space</p>
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Create a new event</h1>
          </div>
          <button className="rounded-2xl bg-neutral-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition active:scale-95">
            Save draft
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-md space-y-6 px-4 pb-28 pt-8">
        <section className="rounded-3xl border border-white/60 bg-white/90 p-5 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.8)] backdrop-blur">
          <h2 className="text-base font-semibold text-neutral-900">Tell guests about your experience</h2>
          <p className="mt-2 text-sm text-neutral-500">Keep it short, friendly, and highlight what makes it special.</p>
        </section>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-neutral-800">Cover image</label>
            <div className="rounded-3xl border border-dashed border-neutral-300 bg-white/80 p-6 text-center text-sm text-neutral-500">
              Tap to upload a photo
              <input type="file" accept="image/*" className="hidden" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-neutral-800">Title</label>
            <input
              type="text"
              placeholder="e.g., Traditional Tea Ceremony"
              className="w-full rounded-2xl border border-neutral-200 bg-white/80 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-neutral-800">Description</label>
            <textarea
              rows={5}
              placeholder="What will guests do, what's included, where to meet..."
              className="w-full rounded-2xl border border-neutral-200 bg-white/80 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-neutral-800">Price (KRW)</label>
              <input
                type="number"
                placeholder="30000"
                className="w-full rounded-2xl border border-neutral-200 bg-white/80 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-neutral-800">Capacity</label>
              <input
                type="number"
                placeholder="20"
                className="w-full rounded-2xl border border-neutral-200 bg-white/80 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-neutral-800">Date</label>
              <input
                type="date"
                className="w-full rounded-2xl border border-neutral-200 bg-white/80 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-neutral-800">Time</label>
              <input
                type="time"
                className="w-full rounded-2xl border border-neutral-200 bg-white/80 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-neutral-800">Location</label>
            <input
              type="text"
              placeholder="Address or meeting point"
              className="w-full rounded-2xl border border-neutral-200 bg-white/80 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-neutral-800">Languages offered</label>
            <input
              type="text"
              placeholder="e.g., Korean, English"
              className="w-full rounded-2xl border border-neutral-200 bg-white/80 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
            />
          </div>
        </form>
      </main>
    </div>
  )
}
