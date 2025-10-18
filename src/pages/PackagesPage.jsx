import SectionTitle from '../components/SectionTitle.jsx'

const PACKAGES = [
  { title: 'City Explorer', desc: 'Guided city tours, museum passes, and local cuisine tastings.', price: 749 },
  { title: 'Beach Bliss', desc: 'Relaxing stays, water sports, and island-hopping experiences.', price: 899 },
  { title: 'Mountain Escape', desc: 'Trekking, scenic lodges, and stargazing nights.', price: 1099 },
  { title: 'Cultural Immersion', desc: 'Workshops, homestays, and authentic local experiences.', price: 999 },
]

export default function PackagesPage() {
  return (
    <section className="section container">
      <SectionTitle eyebrow="Browse" title="Travel Packages" description="Pick a package or ask us to customize one for you." />
      <div className="grid-2">
        {PACKAGES.map((p) => (
          <article className="card" key={p.title}>
            <div className="card-body">
              <h3>{p.title}</h3>
              <p className="muted">{p.desc}</p>
              <div className="price-lg">${p.price}</div>
            </div>
            <div className="card-foot">
              <button className="btn btn-outline">Details</button>
              <button className="btn btn-primary">Book</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}