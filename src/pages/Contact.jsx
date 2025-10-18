export default function Contact() {
  return (
    <section className="section container">
      <h2>Contact Us</h2>
      <p className="muted">We usually reply within a few hours.</p>
      <form className="form" onSubmit={(e)=>e.preventDefault()}> 
        <div className="grid-2">
          <div>
            <label>Name</label>
            <input type="text" placeholder="Your name" required />
          </div>
          <div>
            <label>Email</label>
            <input type="email" placeholder="you@example.com" required />
          </div>
        </div>
        <div className="grid-2">
          <div>
            <label>Phone</label>
            <input type="tel" placeholder="+91 98765 43210" />
          </div>
          <div>
            <label>Subject</label>
            <input type="text" placeholder="Trip inquiry" />
          </div>
        </div>
        <div>
          <label>Message</label>
          <textarea rows="5" placeholder="Tell us about your trip..."></textarea>
        </div>
        <button className="btn btn-primary" type="submit">Send</button>
      </form>
    </section>
  )
}