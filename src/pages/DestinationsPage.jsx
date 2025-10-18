import DestinationCard from '../components/DestinationCard.jsx'
import SectionTitle from '../components/SectionTitle.jsx'

const ALL = [
  { image: 'https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?q=80&w=1600&auto=format&fit=crop', name: 'Santorini', country: 'Greece', priceFrom: 899 },
  { image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop', name: 'New York', country: 'USA', priceFrom: 699 },
  { image: 'https://images.unsplash.com/photo-1511735111819-9a3f7709049c?q=80&w=1600&auto=format&fit=crop', name: 'Kyoto', country: 'Japan', priceFrom: 799 },
  { image: 'https://images.unsplash.com/photo-1533681018184-68bd1d883546?q=80&w=1600&auto=format&fit=crop', name: 'Cappadocia', country: 'Turkey', priceFrom: 649 },
  { image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1600&auto=format&fit=crop', name: 'Sydney', country: 'Australia', priceFrom: 999 },
  { image: 'https://images.unsplash.com/photo-1549641205-5b62b7c7c5b8?q=80&w=1600&auto=format&fit=crop', name: 'Marrakesh', country: 'Morocco', priceFrom: 599 },
]

export default function DestinationsPage() {
  return (
    <section className="section container">
      <SectionTitle eyebrow="Discover" title="All Destinations" description="Browse our curated list and find your next escape." />
      <div className="grid-3">
        {ALL.map(d => <DestinationCard key={d.name} {...d} />)}
      </div>
    </section>
  )
}