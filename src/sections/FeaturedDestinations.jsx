import SectionTitle from '../components/SectionTitle.jsx'
import DestinationCard from '../components/DestinationCard.jsx'

const DESTS = [
  {
    image: 'https://images.unsplash.com/photo-1505764706515-aa95265c5abc?q=80&w=1600&auto=format&fit=crop',
    name: 'Bali',
    country: 'Indonesia',
    priceFrom: 499,
  },
  {
    image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1600&auto=format&fit=crop',
    name: 'Paris',
    country: 'France',
    priceFrom: 799,
  },
  {
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=1600&auto=format&fit=crop',
    name: 'Tokyo',
    country: 'Japan',
    priceFrom: 899,
  },
  {
    image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=1600&auto=format&fit=crop',
    name: 'Dubai',
    country: 'UAE',
    priceFrom: 699,
  },
]

export default function FeaturedDestinations() {
  return (
    <section className="section container">
      <SectionTitle eyebrow="Top picks" title="Featured Destinations" description="Handpicked locations with the best value and experiences." />
      <div className="grid-4">
        {DESTS.map((d) => <DestinationCard key={d.name} {...d} />)}
      </div>
    </section>
  )
}