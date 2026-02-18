import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { blogPosts, cruiseCalls, dbSchema, longTailRoutes, ports, premiumFeatures, type CruiseCall, type PortIntel, type RiskLevel } from './data'

interface ItineraryStop {
  time: string
  title: string
  duration: string
}

const defaultStops: ItineraryStop[] = [
  { time: '08:45', title: 'Terminal exit + transport', duration: '30m' },
  { time: '09:30', title: 'Top attraction block', duration: '120m' },
  { time: '12:00', title: 'Local lunch', duration: '75m' },
  { time: '13:30', title: 'Hidden gem + cafe', duration: '120m' },
  { time: '16:00', title: 'Return buffer', duration: '90m' },
]

const calcReturnRisk = (call: CruiseCall): RiskLevel => {
  const [ah, am] = call.allAboardTime.split(':').map(Number)
  const [rh, rm] = call.arrivalTime.split(':').map(Number)
  const portHours = ah + am / 60 - (rh + rm / 60)
  if (call.tender || portHours < 8) return 'High'
  if (portHours < 9.5) return 'Medium'
  return 'Low'
}

const toMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

const fromMinutes = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`

function usePath() {
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  return [path, (to: string) => {
    window.history.pushState({}, '', to)
    setPath(to)
  }] as const
}

function SeoHead({ title, description, schema }: { title: string; description: string; schema?: object }) {
  useEffect(() => {
    document.title = title
    const setMeta = (name: string, content: string, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`
      let el = document.querySelector(selector) as HTMLMetaElement | null
      if (!el) {
        el = document.createElement('meta')
        if (property) el.setAttribute('property', name)
        else el.setAttribute('name', name)
        document.head.appendChild(el)
      }
      el.content = content
    }
    setMeta('description', description)
    setMeta('og:title', title, true)
    setMeta('og:description', description, true)
    setMeta('twitter:card', 'summary_large_image')
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = window.location.href

    let schemaTag = document.getElementById('jsonld-schema') as HTMLScriptElement | null
    if (!schemaTag) {
      schemaTag = document.createElement('script')
      schemaTag.id = 'jsonld-schema'
      schemaTag.type = 'application/ld+json'
      document.head.appendChild(schemaTag)
    }
    schemaTag.text = JSON.stringify(schema ?? {})
  }, [title, description, schema])
  return null
}

function SafetyTimer({ call }: { call: CruiseCall }) {
  const mustReturnBy = fromMinutes(toMinutes(call.allAboardTime) - (call.tender ? 120 : 75))
  const risk = calcReturnRisk(call)
  return (
    <section className="card safety">
      <h3>Return-to-Ship Safety Timer</h3>
      <p><strong>{call.cruiseLine} · {call.shipName}</strong></p>
      <p>Arrival: {call.arrivalTime} · All aboard: {call.allAboardTime} · Terminal: {call.terminalName}</p>
      <p className="must-return">Must return by: {mustReturnBy}</p>
      <p className={`risk ${risk.toLowerCase()}`}>Return risk: {risk}</p>
      <p>{call.tender ? 'Tender operation detected: added 120-minute safety buffer.' : 'Docked ship: added 75-minute safety buffer.'}</p>
    </section>
  )
}

function BudgetMode() {
  const ship = 119
  const diy = 32
  const save = ship - diy
  return (
    <section className="card budget-visual">
      <h3>Budget Intelligence Mode</h3>
      <div className="budget-grid">
        <div><span>Ship Tour</span><strong>€{ship}</strong></div>
        <div><span>DIY Plan</span><strong>€{diy}</strong></div>
        <div className="savings"><span>You Save</span><strong>€{save}</strong></div>
      </div>
    </section>
  )
}

function ItineraryBuilder({ port }: { port: PortIntel }) {
  const [stops, setStops] = useState(defaultStops)
  const move = (i: number, dir: -1 | 1) => {
    const next = [...stops]
    const target = i + dir
    if (target < 0 || target >= next.length) return
    ;[next[i], next[target]] = [next[target], next[i]]
    setStops(next)
  }
  const optimize = () => {
    const sorted = [...stops].sort((a, b) => a.title.localeCompare(b.title))
    setStops(sorted)
  }
  const share = `${window.location.origin}/share/${port.slug}-${Date.now().toString().slice(-5)}`
  return (
    <section className="card">
      <h3>Dynamic Itinerary Builder</h3>
      <button onClick={optimize}>Optimize Route</button>
      <ul className="timeline">
        {stops.map((stop, i) => (
          <li key={`${stop.time}-${stop.title}`}>
            <div>
              <strong>{stop.time}</strong> {stop.title} <em>({stop.duration})</em>
            </div>
            <div className="timeline-actions">
              <button onClick={() => move(i, -1)}>↑</button>
              <button onClick={() => move(i, 1)}>↓</button>
              <a href={`https://www.google.com/maps/search/${encodeURIComponent(stop.title + ' ' + port.slug)}`} target="_blank" rel="noreferrer">Map</a>
            </div>
          </li>
        ))}
      </ul>
      <p>Offline Export (PDF): available in Pro mode.</p>
      <p>Shareable link: <a href={share}>{share}</a></p>
    </section>
  )
}

function Home({ navigate }: { navigate: (to: string) => void }) {
  const [active, setActive] = useState(cruiseCalls[0])
  const [toggles, setToggles] = useState<string[]>(['First time cruiser', 'Budget mode', '8-hour port'])
  const toggleOptions = ['First time cruiser', 'Traveling with kids', 'Senior friendly', 'Budget mode', 'Luxury mode', 'Adventure mode', '6-hour port', '8-hour port', '10+ hour port']

  return (
    <>
      <SeoHead
        title="PortTrip Concierge | The Cruise Intelligence System"
        description="The #1 cruise-specific AI planning platform with ship-aware buffers, budget intelligence, route optimization, and port safety guidance."
        schema={{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'PortTrip Concierge', potentialAction: { '@type': 'SearchAction', target: '/port/{query}-cruise-port-guide' } }}
      />
      <header className="hero">
        <p className="pill">The Cruise Intelligence System</p>
        <h1>Plan every port day with ship-aware AI, not generic prompts.</h1>
        <p className="sub">Beat ship excursions, avoid return-risk mistakes, and save real money with cruise-specific intelligence.</p>
        <div className="cta-row">
          <button className="cta">Plan My Port Day</button>
          <button onClick={() => navigate('/blog')}>Read Cruise Strategy Blog</button>
        </div>
      </header>

      <section className="card comparison">
        <h2>Why PortTrip beats alternatives</h2>
        <ul>
          <li><strong>vs Generic ChatGPT:</strong> we ingest ship schedule + terminal/tender context.</li>
          <li><strong>vs Ship Excursions:</strong> transparent pricing and DIY savings calculator.</li>
          <li><strong>vs Pinterest Blogs:</strong> real timeline feasibility and return-risk controls.</li>
        </ul>
      </section>

      <section className="grid-two">
        <section className="card">
          <h3>Ship-Aware Intelligence Layer</h3>
          <select onChange={(e) => setActive(cruiseCalls[Number(e.target.value)])}>
            {cruiseCalls.map((call, index) => <option key={call.shipName} value={index}>{call.shipName} · {call.cruiseLine}</option>)}
          </select>
          <SafetyTimer call={active} />
        </section>
        <BudgetMode />
      </section>

      <section className="card">
        <h3>Cruise Mode Personalization</h3>
        <div className="toggle-grid">
          {toggleOptions.map((option) => (
            <label key={option}>
              <input
                type="checkbox"
                checked={toggles.includes(option)}
                onChange={() => setToggles((prev) => prev.includes(option) ? prev.filter((t) => t !== option) : [...prev, option])}
              />
              {option}
            </label>
          ))}
        </div>
      </section>

      <ItineraryBuilder port={ports[0]} />

      <section className="card">
        <h3>Premium Plans</h3>
        <table>
          <thead><tr><th>Feature</th><th>Free</th><th>Pro</th></tr></thead>
          <tbody>
            {premiumFeatures.pro.map((feature, i) => (
              <tr key={feature}><td>{feature}</td><td>{premiumFeatures.free[i] ?? '—'}</td><td>✅</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h3>Top Ports</h3>
        <div className="link-grid">
          {ports.map((port) => (
            <button key={port.slug} onClick={() => navigate(`/port/${port.slug}-cruise-port-guide`)}>{port.slug}</button>
          ))}
        </div>
      </section>

      <section className="social-proof card">
        <h3>Trusted by 18,000+ cruisers</h3>
        <p>“Saved us €220 and got us back with 90 minutes to spare.” — The Ramirez Family</p>
      </section>

      <section className="card">
        <h3>Internal AI Content Strategy Assistant</h3>
        <ul>
          <li>Generate new port page draft</li>
          <li>Generate SEO blog outline with FAQ + HowTo schema</li>
          <li>Generate internal linking map to related long-tail intents</li>
          <li>Suggest affiliate integration opportunities by port profile</li>
        </ul>
      </section>

      <div className="sticky-cta">Plan My Port Day</div>
    </>
  )
}

function PortPage({ port }: { port: PortIntel }) {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: '/' }, { '@type': 'ListItem', position: 2, name: port.slug, item: `/port/${port.slug}-cruise-port-guide` }] },
      { '@type': 'FAQPage', mainEntity: port.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      { '@type': 'HowTo', name: `How to plan a safe ${port.slug} cruise day`, step: [{ '@type': 'HowToStep', text: 'Set your all-aboard safety timer.' }, { '@type': 'HowToStep', text: 'Choose attractions by distance and duration.' }, { '@type': 'HowToStep', text: 'Return to terminal before must-return time.' }] },
    ],
  }

  return (
    <main className="port-page">
      <SeoHead title={port.name} description={port.intro} schema={schema} />
      <h1>{port.name}</h1>
      <p>{port.intro}</p>
      <p><strong>Is it walkable?</strong> {port.attractions.some((a) => a.distanceKm <= 3) ? 'Partially walkable for core attractions.' : 'Transport required for major sites.'}</p>
      <h2>Best things to do near port</h2>
      <ul>
        {port.attractions.map((a) => (
          <li key={a.name}>{a.name} · {a.distanceKm}km · {a.transport} · {a.costRange} · {a.durationHours}h · {a.walkingDifficulty}</li>
        ))}
      </ul>
      <h2>Cruise transport + return-to-ship advice</h2>
      <p>{port.tenderWait}</p>
      <p>{port.crowdByMonth}</p>
      <p>{port.closures}</p>
      <p>{port.strikeRisk}</p>
      <p>{port.scamsWarning}</p>
      <h2>Food + hidden gems</h2>
      <p>Dishes: {port.localDishes.join(', ')}</p>
      <p>Cafés: {port.cafes.join(', ')}</p>
      <p>Hidden spot: {port.hiddenSpot} · Instagram: {port.instagramSpot} · Quick snack: {port.quickSnack}</p>
      <h2>Budget comparison</h2>
      <p>Typical ship tour €119 vs self-guided €32: save €87 with proper planning.</p>
      <iframe title={`${port.slug} map`} loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(port.slug + ' cruise port')}&output=embed`} />
    </main>
  )
}

function Blog() {
  const categories = ['Cruise Port Guides', 'Cruise Money Saving', 'First Time Cruise Tips', 'Cruise Safety', 'DIY vs Ship Excursions', 'Cruise Packing', 'Cruise Food Guides']
  return (
    <section>
      <SeoHead title="Cruise Intelligence Blog" description="Cruise port strategy playbooks, budget tactics, and safety guides." />
      <h1>Cruise Intelligence Blog</h1>
      <p>Categories: {categories.join(' · ')}</p>
      <ul className="blog-list">
        {blogPosts.map((post) => <li key={post}><h3>{post}</h3><p>2500+ word optimized guide with TOC, schema, and conversion CTA to Plan My Port Day.</p></li>)}
      </ul>
    </section>
  )
}

function SeoNetwork() {
  const sitemapPreview = useMemo(() => ['/port/barcelona-cruise-port-guide', '/port/naples-cruise-port-guide', '/port/santorini-cruise-port-guide', '/blog', ...longTailRoutes.map((r) => `/seo/${r}`)], [])
  return (
    <section className="card">
      <h2>SEO Network Scale Layer</h2>
      <p>Programmatic route engine supports 200+ ports and 1000+ long-tail pages.</p>
      <ul>{sitemapPreview.map((route) => <li key={route}>{route}</li>)}</ul>
      <h3>Scalable data schema</h3>
      <pre>{JSON.stringify(dbSchema, null, 2)}</pre>
    </section>
  )
}

function App() {
  const [path, navigate] = usePath()
  const port = ports.find((p) => path === `/port/${p.slug}-cruise-port-guide`)

  return (
    <div className="app">
      <nav>
        <button onClick={() => navigate('/')}>Home</button>
        <button onClick={() => navigate('/blog')}>Blog</button>
      </nav>
      {path === '/' && <><Home navigate={navigate} /><SeoNetwork /></>}
      {path === '/blog' && <Blog />}
      {port && <PortPage port={port} />}
      {!port && path !== '/' && path !== '/blog' && (
        <section className="card"><h1>404</h1><p>Route not found.</p></section>
      )}
    </div>
  )
}

export default App
