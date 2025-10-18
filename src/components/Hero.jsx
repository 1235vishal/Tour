import { Link } from 'react-router-dom'
import SearchBar from './SearchBar.jsx'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" role="img" aria-label="Scenic travel landscape" />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <h1>Explore the world with comfort and confidence</h1>
        <p>Exclusive deals on flights, stays, and experiences—crafted to your taste.</p>
        <div className="hero-actions">
          <Link to="/packages" className="btn btn-primary">Explore Packages</Link>
          <Link to="/destinations" className="btn btn-outline">Top Destinations</Link>
        </div>
        <SearchBar />
      </div>
    </section>
  )
}