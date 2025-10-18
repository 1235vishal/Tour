import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="container row">
        <Link to="/" className="brand">
          <span className="brand-mark">G</span>Golob Travels
        </Link>
        <button className="menu-btn" aria-label="Menu" onClick={() => setOpen(v => !v)}>
          <span className="menu-icon" />
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/destinations">Destinations</NavLink>
          <NavLink to="/packages">Packages</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <Link to="/booking" className="btn btn-primary">Book Now</Link>
        </nav>
      </div>
    </header>
  )
}