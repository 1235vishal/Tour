export default function Footer() {
  return (
    <footer className="footer">
      <div className="container grid-4">
        <div>
          <div className="brand brand--footer"><span className="brand-mark">G</span>Golob Travels</div>
          <p className="muted">Your gateway to unforgettable journeys. Tailored packages, handpicked stays, and 24/7 support.</p>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="/about">About</a></li>
            <li><a href="/packages">Packages</a></li>
            <li><a href="/destinations">Destinations</a></li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/contact">FAQs</a></li>
            <li><a href="/contact">Help Center</a></li>
          </ul>
        </div>
        <div>
          <h4>Newsletter</h4>
          <form className="newsletter" onSubmit={(e)=>e.preventDefault()}> 
            <input type="email" placeholder="Your email" required/>
            <button className="btn btn-primary" type="submit">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="container footnote">
        <p>© {new Date().getFullYear()} Golob Travels. All rights reserved.</p>
        <div className="socials">
          <a href="#" aria-label="Instagram">IG</a>
          <a href="#" aria-label="Twitter">X</a>
          <a href="#" aria-label="Facebook">FB</a>
        </div>
      </div>
    </footer>
  )
}