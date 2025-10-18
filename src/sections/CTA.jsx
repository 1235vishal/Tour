import { Link } from 'react-router-dom'

export default function CTA() {
  return (
    <section className="cta">
      <div className="container cta-box">
        <div>
          <h2>Ready to start your journey?</h2>
          <p className="muted">Get a custom quote within minutes. No hidden fees.</p>
        </div>
        <div className="cta-actions">
          <Link to="/booking" className="btn btn-primary">Get a Quote</Link>
          <Link to="/contact" className="btn btn-outline">Contact Us</Link>
        </div>
      </div>
    </section>
  )
}