import SectionTitle from '../components/SectionTitle.jsx'

export default function About() {
  return (
    <section className="section container">
      <SectionTitle eyebrow="Who we are" title="About Golob Travels" align="left" />
      <div className="grid-2">
        <p>We are a customer-first travel agency crafting experiences across the globe. From city breaks to remote escapes, our team curates itineraries that balance comfort, culture, and adventure.</p>
        <p>With a trusted partner network, transparent pricing, and 24/7 support, we make travel planning effortless so you can focus on making memories.</p>
      </div>
    </section>
  )
}