import React from 'react'
import LatencyChart from '../components/LatencyChart'

function Flow({ title, steps }) {
  return (
    <figure>
      <figcaption className="mb-4 font-semibold text-cyan-200">{title}</figcaption>
      <ol className="text-center text-sm">
        {steps.map((step, index) => (
          <li key={step}>
            {index > 0 && <span aria-hidden="true" className="block py-1 text-cyan-200">↓</span>}
            <span className="block rounded-lg border border-white/20 bg-white/5 p-3">{step}</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}

export default function ErpStudy() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12 md:py-20">
      <a href="/impact/" className="text-cyan-200 hover:underline">← Engineering Impact</a>
      <article className="study mt-10 text-white/80 leading-relaxed">
        <header>
          <p className="text-sm text-cyan-200">Performance engineering · Architecture · Database optimization · Observability</p>
          <h1 className="my-6 font-display text-3xl md:text-5xl text-white">Scaling a multi-tenant ERP on the same hardware</h1>
          <p className="text-xl">Each new company added to the ERP increased memory use. Eventually the application would run out of memory and crash. Even between failures, everyday pages could take several seconds to load.</p>
          <p>I investigated the failures by comparing application metrics and profiles with CPU, memory and database activity. I worked with the team to identify architectural bottlenecks and prioritize improvements we could test on the existing hardware.</p>
          <nav aria-label="Article sections"><a href="#baseline">Baseline</a><a href="#resources">Architecture</a><a href="#cpu">CPU limits</a><a href="#validation">Results</a></nav>
        </header>
        <section id="baseline">
          <h2>Establishing a baseline</h2>
          <p>Before changing anything, we needed a workload we could repeat. I took part in load testing and analyzed page times alongside throughput and memory use. We tracked p95, the time within which 95% of pages responded, so the slower requests stayed visible.</p>
          <p>Rapid clicks put pressure on the request path. A separate spike test let us compare application memory at a fixed company count. I coordinated follow-up work with the team as the tests exposed new limits.</p>
        </section>
        <section id="resources">
          <h2>Sharing resources safely</h2>
          <p>One clue was the way memory grew with the number of companies. Separate database clients held resources for each company. The team shared client infrastructure within each replica and pooled connections so that resources could be reused while each company kept its own database.</p>
          <div className="grid gap-8 sm:grid-cols-2 my-8">
            <Flow title="Before · dedicated resources" steps={['Incoming requests', 'Single application process', 'Separate clients and connections per company', 'Isolated tenant databases']} />
            <Flow title="After · pooled connections" steps={['nginx load balancer', 'Application replicas with shared client logic', 'PgBouncer connection pool', 'Isolated tenant databases']} />
          </div>
          <p className="text-sm text-white/65">Conceptual request paths. Each request must retain its authorized tenant context regardless of which replica handles it or which connection it reuses.</p>
        </section>
        <section id="cpu">
          <h2>Following the bottleneck to the CPU</h2>
          <p>One application process limited how much CPU we could use. Running replicas behind nginx spread requests across the available cores. As connection overhead fell, CPU time spent doing the same work on every page became easier to see.</p>
          <p>When I reviewed the profiles, repeated licence checks and menu calculations stood out. The team cached licence information and reduced the work needed to build menus. We still needed to check that a change in access rights took effect whichever replica served the next page.</p>
        </section>
        <section id="validation">
          <h2>What the tests showed</h2>
          <p>I analyzed successive load-test results to see which gains held up. We repeated load and stress tests, checking responses and tenant isolation alongside performance.</p>
          <p>We ran controlled user acceptance tests (UAT) on the same four CPU cores throughout. The results describe the workloads we tested and cannot guarantee production capacity.</p>
          <dl className="grid gap-5 sm:grid-cols-3 my-8 border-y border-white/20 py-6 tabular-nums">
            {[
              ['≈94% lower', 'Page time at p95', '8.9 → 0.53 seconds'],
              ['≈4.1×', 'Throughput', '≈5 → 20.5 pages/sec'],
              ['≈92% less', 'Application memory', '2,582 → 209 MB'],
            ].map(([change, metric, values]) => (
              <div key={metric} className="flex flex-col">
                <dt className="text-white">{metric}</dt>
                <dd className="order-first font-semibold text-2xl text-cyan-200">{change}</dd>
                <dd className="text-sm">{values}</dd>
              </div>
            ))}
          </dl>
          <p>We measured application memory in a separate spike test with 20 companies. Keeping the company count fixed helped me compare how much memory the application used before and after the changes.</p>
          <h3 className="mt-8 text-xl font-semibold text-white">How page time changed across seven runs</h3>
          <LatencyChart />
          <p>The fastest run reached 0.51 seconds. I used 0.53 seconds for the comparison because that was the final PgBouncer configuration. Some runs combined changes, so the chart can’t tell us how much each change contributed on its own.</p>
          <h3 className="mt-8 text-xl font-semibold text-white">One hour at shop pace</h3>
          <p>We then tested 100 companies with 100 concurrent users, including realistic pauses between actions. All <strong>27,135 requests</strong> completed with <strong>zero failures</strong>. Request latency was 1.0 second at p95 and 1.7 seconds at p99.</p>
          <p>Both the company count and the pace changed. I used this run to evaluate sustained activity, not to compare its latency directly with the rapid-click test.</p>
        </section>
        <section>
          <h2>What I’d test next</h2>
          <p>Provisioning companies tells me how many we can set up. It takes concurrent activity to learn how many we can serve. With CPU now limiting throughput, I’d vary worker counts and database connection limits together. More workers can compete for CPU while requests wait longer for a connection.</p>
          <p>That’s also why I’d measure queue time before recommending more hardware. Extra cores alone would have left the repeated calculations in place.</p>
          <a className="inline-block mt-6 text-cyan-200 underline" href="/case-studies/enterprise-observability/">Read how we traced slow requests →</a>
        </section>
      </article>
    </main>
  )
}
