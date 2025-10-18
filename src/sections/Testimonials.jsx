import SectionTitle from '../components/SectionTitle.jsx'

const DATA = [
  { name: 'Aditi', text: 'Smooth booking and a fantastic itinerary. Highly recommend!', location: 'Mumbai, IN' },
  { name: 'Samuel', text: 'Great value and excellent support throughout the trip.', location: 'London, UK' },
  { name: 'Mei', text: 'Loved the personalized touches and hotel selection!', location: 'Singapore' },
]

export default function Testimonials() {
  return (
    <section className="section container">
      <SectionTitle eyebrow="Happy travelers" title="What our customers say" />
      <div className="carousel">
        {DATA.map((t,i)=>(
          <blockquote className="quote" key={i}>
            <p>“{t.text}”</p>
            <footer>— {t.name}, <span className="muted">{t.location}</span></footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}