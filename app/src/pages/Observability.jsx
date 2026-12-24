import React from 'react'

const paths = [
  ['Metrics', 'Prometheus'],
  ['JSON logs', 'Grafana Alloy', 'Loki'],
  ['OpenTelemetry traces', 'Grafana Alloy', 'Tempo'],
]

function SignalMap() {
  return (
    <figure className="my-8 text-center text-sm">
      <figcaption className="font-semibold text-white">Enterprise application → Node.js instrumentation</figcaption>
      <div className="grid sm:grid-cols-3 gap-4 my-4">
        {paths.map(path => (
          <ol key={path[0]} className="rounded-xl border border-cyan-200/25 bg-cyan-200/5 p-4">
            {path.map(step => <li key={step}><span aria-hidden="true" className="block text-cyan-200">↓</span>{step}</li>)}
            <li className="sm:hidden">↓ Grafana</li>
          </ol>
        ))}
      </div>
      <div className="border-y border-white/20 py-4">
        <strong className="text-cyan-200">Grafana</strong> · Dashboards, alert rules and correlated investigation
      </div>
    </figure>
  )
}

const series = [
  ['HTTP requests/s', [24, 29, 34, 48, 51, 47], ''],
  ['Latency p95', [165, 230, 420, 660, 880, 740], ' ms'],
  ['Replica A CPU', [26, 38, 46, 63, 82, 71], '%'],
  ['Replica B CPU', [24, 28, 34, 47, 50, 48], '%'],
  ['Pool in use', [40, 45, 60, 82, 96, 88], '%'],
  ['Query p95', [70, 73, 76, 81, 79, 82], ' ms'],
]

function Dashboard() {
  return (
    <figure className="my-8 border border-white/20 rounded-xl p-5 bg-white/[.03]">
      <figcaption className="text-cyan-200 font-semibold">Illustration · Synthetic data only</figcaption>
      <p className="text-sm">Six one-minute intervals, oldest first. Each chart starts at zero and scales to its own peak.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 my-6">
        {series.map(([label, values, unit]) => (
          <div key={label}>
            <div className="flex justify-between text-sm">{label}<strong>{values.at(-1)}{unit}</strong></div>
            <div className="flex h-14 gap-1 items-end mt-2" aria-hidden="true">
              {values.map((value, i) => <span key={i} className="flex-1 bg-cyan-200/50 last:bg-cyan-200" style={{height: value / Math.max(...values) * 100 + '%'}} />)}
            </div>
            <span className="sr-only">Series {values.join(', ')} {unit}</span>
          </div>
        ))}
      </div>
      <h3 className="font-semibold text-white">Trace demo-01 · One request</h3>
      {[
        ['HTTP request', 0, 740],
        ['Server Action', 20, 700],
        ['Limiter wait', 40, 460],
        ['Prisma query', 500, 80],
        ['Prepare response', 580, 140],
      ].map(([label, start, duration]) => (
        <div key={label} className="mt-3 text-sm">
          <div className="flex justify-between gap-2">{label}<span>{duration} ms<span className="sr-only"> starting at {start} ms</span></span></div>
          <div className="bg-white/10 mt-1"><div className="h-2 bg-cyan-200" style={{marginLeft: start / 740 * 100 + '%', width: duration / 740 * 100 + '%'}} /></div>
        </div>
      ))}
      <code className="block break-words text-sm mt-6 text-cyan-200">{'{"trace":"demo-01","event":"limiter_wait","duration_ms":460}'}</code>
      <p>The log and trace share a correlation key. The request spent more time waiting for a concurrency slot than executing SQL. The first thing to check is why the queue grew. The pool chart alone cannot establish the cause.</p>
    </figure>
  )
}

export default function Observability() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12 md:py-20">
      <a href="/impact/" className="text-cyan-200 hover:underline">← Engineering Impact</a>
      <article className="study mt-10 text-white/80 leading-relaxed">
        <header>
          <p className="text-sm text-cyan-200">Application instrumentation · Distributed tracing · Metrics · Structured logging · Reliability</p>
          <h1 className="my-6 font-display text-3xl md:text-5xl text-white">Engineering observability for a multi-tenant enterprise ERP</h1>
          <p className="text-xl">A server graph could tell us the CPU was busy. It couldn’t tell us why one shop had to wait for a page while another worked normally.</p>
          <p className="mt-5">When I investigated crashes and slow pages, I had to line up server logs with infrastructure graphs by hand. A background job, a slow query and a request waiting for a connection could leave similar clues.</p>
          <p>I worked with the team on application monitoring and distributed tracing. I compared request timings with resource usage to narrow down where delays occurred. We wanted to follow a business operation from the incoming request to the database and see whether the same pattern appeared on other replicas.</p>
          <nav aria-label="Article sections"><a href="#signals">Signals</a><a href="#trace">Trace example</a><a href="#cost">Overhead</a><a href="#investigations">Investigations</a><a href="#status">Validation</a></nav>
        </header>
        <section id="signals">
          <h2>Three views of a request</h2>
          <SignalMap />
          <p><strong>Metrics show the pattern.</strong> Prometheus scrapes an authenticated endpoint for CPU, memory, Node.js heap, garbage collection and event-loop delay. Route timings and failure counts show which requests suffer. Query duration, pool occupancy, limiter queues and business operation timings narrow the search.</p>
          <p><strong>Traces locate the delay.</strong> OpenTelemetry follows an HTTP request into a Next.js Server Action and the shared action handler. Named spans separate business logic, waits for concurrency slots and Prisma queries. A long action can contain a very short query.</p>
          <p><strong>Logs explain the event.</strong> Structured JSON records carry a correlation key, error category, operation and timing. In Grafana, an investigator can move from a trace in Tempo to related records in Loki without searching every replica manually.</p>
        </section>
        <section id="trace">
          <h2>Where did the time go?</h2>
          <Dashboard />
        </section>
        <section id="cost">
          <h2>Keeping the cost of telemetry under control</h2>
          <p><strong>Keep labels bounded.</strong> Every new combination of labels creates a time series. Group requests by route template and operation, keeping user and request identifiers out of metrics. The team introduced cardinality controls and CI checks. The original series budget remains unmet.</p>
          <p><strong>Control the cost of detail.</strong> Configurable sampling limits normal trace volume. Raising it temporarily can capture more evidence during an investigation, at the cost of CPU and storage. A bounded export queue protects application memory when the collector falls behind.</p>
          <p><strong>Make missing evidence visible.</strong> Track dropped spans and export failures separately from failed business requests. A collector outage should degrade visibility without blocking the operation itself.</p>
          <p><strong>Preserve access boundaries.</strong> Redact sensitive fields before export, restrict metrics access and keep tenant authorization intact when investigating traces and logs. Use a bounded replica label to compare instances without identifying customers.</p>
        </section>
        <section id="investigations">
          <h2>How I’d investigate an incident</h2>
          <p>I start with the symptom and look for a second signal that could challenge my first explanation.</p>
          <dl className="mt-6 space-y-5">
            {[
              ['Slow operation', 'Compare route p95 with a sampled request. Separate time in the limiter, application code and SQL before changing a query.'],
              ['Memory exhaustion', 'Check whether heap usage returns to its previous level after garbage collection. Compare it with process memory and the lifetime of clients and queued work.'],
              ['Database saturation', 'Compare pool waits and active connections with query time and database CPU. Fast queries can still queue behind occupied connections.'],
              ['Uneven replicas', 'Compare errors, CPU and latency for the same route and load on each instance. Recheck response correctness and authorization across replicas.'],
              ['Background workers', 'Align job frequency and failures with CPU and database activity. Look for overlapping runs before changing concurrency.'],
            ].map(([title, body]) => <div key={title}><dt className="font-semibold text-white">{title}</dt><dd>{body}</dd></div>)}
          </dl>
        </section>
        <section id="status">
          <h2>What we verified</h2>
          <p>The team implemented application instrumentation and prepared dashboards and alert rules. We validated parts of the setup locally. CI checks passed, though they only covered the behavior those checks exercised.</p>
          <p>UAT integration needs confirmation for each signal. Production rollout, end-to-end alert delivery and behavior during collector outages remain unverified here. Closing the cardinality gap is also outstanding.</p>
          <a className="inline-block mt-6 text-cyan-200 underline" href="/case-studies/erp-scalability/">Next · How we measured ERP scalability →</a>
        </section>
      </article>
    </main>
  )
}
