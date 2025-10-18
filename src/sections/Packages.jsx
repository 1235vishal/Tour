import SectionTitle from '../components/SectionTitle.jsx'

const PACKS = [
  { title: 'Romantic Getaway', days: 4, nights: 3, price: 549, perks: ['4-star hotel', 'Couple spa', 'Candlelight dinner'] },
  { title: 'Family Fun', days: 6, nights: 5, price: 899, perks: ['Resort stay', 'Theme park', 'City tour'] },
  { title: 'Adventure Rush', days: 7, nights: 6, price: 1199, perks: ['Trekking', 'Rafting', 'Camp nights'] },
]

export default function Packages() {
  return (
    <section className="section container">
      <SectionTitle eyebrow="Best value" title="Popular Packages" description="Flexible itineraries and transparent pricing." />
      <div className="grid-3">
        {PACKS.map(p => (
          <article className="card" key={p.title}>
            <div className="card-body">
              <h3>{p.title}</h3>
              <p className="muted">{p.days} Days / {p.nights} Nights</p>
              <ul className="list">
                {p.perks.map(x => <li key={x}>• {x}</li>)}
              </ul>
            </div>
            <div className="card-foot">
              <div className="price-lg">${p.price}</div>
              <button className="btn btn-primary">Book</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}