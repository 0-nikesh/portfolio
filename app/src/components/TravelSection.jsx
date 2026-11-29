import { trips } from '../data/travel'

export default function TravelSection() {
  const timeline = [...trips].sort((first, second) => second.date.localeCompare(first.date))

  return (
    <section id="travel" className="border-t border-white/10 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <a href="/#about" className="mb-6 inline-block text-sm text-cyan-200 underline underline-offset-4">Back to interests</a>
        <h2 className="section-title">Travel stories</h2>
        <ol className="ml-2 space-y-8 border-l border-cyan-200/25">
          {timeline.length === 0 && (
            <li className="timeline-item py-1 text-white/70">
              <span className="timeline-dot !bg-cyan-200" aria-hidden="true" />
              Trip stories and photos are coming soon.
            </li>
          )}
          {timeline.map(({ date, place, story, photos = [] }) => (
            <li key={date + place} className="timeline-item">
              <span className="timeline-dot !bg-cyan-200" aria-hidden="true" />
              <article className="card">
                <time dateTime={date} className="text-sm text-cyan-200">
                  {new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))}
                </time>
                <h3 className="mt-2 font-display text-xl">{place}</h3>
                <p className="mt-2 whitespace-pre-line text-white/75">{story}</p>
                {photos.length > 0 && (
                  <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {photos.map(({ src, alt }) => (
                      <img key={src} src={src} alt={alt} loading="lazy" decoding="async"
                        className="aspect-video w-full rounded-xl object-cover" />
                    ))}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
