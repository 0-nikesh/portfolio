import React from 'react'
import LatencyChart from '../components/LatencyChart'

const posts = [
  {
    slug: 'enterprise-observability',
    topic: 'Observability & reliability',
    title: 'Engineering observability for a multi-tenant enterprise ERP',
    summary: 'Server graphs showed a busy CPU. To explain a slow request, we needed to separate time in a queue from time spent running queries and application code.',
    illustration: 'Request waterfall',
    bars: [['Request', 0, 100], ['Queue', 6, 50], ['Query', 56, 14], ['Response', 70, 30]],
  },
  {
    slug: 'erp-scalability',
    topic: 'Performance engineering',
    title: 'Scaling a multi-tenant ERP on the same hardware',
    summary: 'I investigated recurring crashes and slow pages. Our team cut p95 page time by about 94% on the same four CPU cores. A separate one-hour UAT run across 100 companies finished with zero failed requests.',
  },
]

export function ImpactPosts() {
  return (
    <div className="grid md:grid-cols-2 gap-10">
      {posts.map(({slug, topic, title, summary, illustration, bars}) => (
        <article key={slug} className="flex flex-col border-t border-cyan-200/30 pt-5">
          <p className="text-sm font-semibold text-cyan-200">{topic}</p>
          <h3 className="text-2xl lg:text-3xl font-semibold my-3">{title}</h3>
          <p className="leading-relaxed text-white/80 mb-6">{summary}</p>
          {bars ? (
            <figure className="mt-auto bg-white/[.035] p-4 rounded-lg">
              <figcaption className="text-sm text-white/75 mb-3">{illustration} · Conceptual</figcaption>
              {bars.map(([label, start, width]) => (
                <div key={label} className="flex items-center text-xs text-white/75 leading-5">
                  <span className="w-20">{label}</span>
                  <div aria-hidden="true" className="flex-1 bg-white/10">
                    <div className="h-1.5 bg-cyan-200/80" style={{marginLeft: start + '%', width: width + '%'}} />
                  </div>
                </div>
              ))}
            </figure>
          ) : <LatencyChart compact />}
          <a href={`/case-studies/${slug}/`} className="mt-5 self-start text-cyan-200 hover:underline">
            Read case study<span className="sr-only"> about {topic}</span> →
          </a>
        </article>
      ))}
    </div>
  )
}

export default function Impact() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-cyan-200">Engineering notes by Nikesh Bhandari</p>
      <h1 className="font-display text-4xl md:text-6xl my-6">Engineering Impact</h1>
      <p className="max-w-2xl text-lg text-white/80 mb-12">I write about problems I’ve investigated, the evidence that changed our approach and how we tested the results.</p>
      <h2 className="section-title">Featured case studies</h2>
      <ImpactPosts />
      <section className="mt-16 border-t border-white/20 pt-8">
        <h2 className="text-xl font-semibold">Reading the test results</h2>
        <p className="text-white/80 leading-relaxed my-4 max-w-prose">We used rapid clicks to expose bottlenecks, a spike test to check memory use and a slower shop-pace run to test sustained activity. Each result describes a controlled user acceptance test (UAT). Production capacity depends on the workload.</p>
      </section>
    </main>
  )
}
