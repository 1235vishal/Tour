import { useState } from 'react'

export default function Booking() {
  const [data, setData] = useState({ destination: '', start: '', end: '', travelers: 2, budget: '' })

  const submit = (e) => {
    e.preventDefault()
    alert(`Thanks! We will contact you about ${data.destination} (${data.travelers} travelers).`)
  }

  return (
    <section className="section container">
      <h2>Get a Custom Quote</h2>
      <p className="muted">Fill in your preferences and we’ll send you options.</p>
      <form className="form" onSubmit={submit}>
        <div className="grid-2">
          <div>
            <label>Destination</label>
            <input value={data.destination} onChange={(e)=>setData(d=>({...d, destination: e.target.value}))} placeholder="e.g., Bali" required/>
          </div>
          <div>
            <label>Budget (USD)</label>
            <input value={data.budget} onChange={(e)=>setData(d=>({...d, budget: e.target.value}))} placeholder="e.g., 1200"/>
          </div>
        </div>
        <div className="grid-3">
          <div>
            <label>Start date</label>
            <input type="date" value={data.start} onChange={(e)=>setData(d=>({...d, start: e.target.value}))} required/>
          </div>
          <div>
            <label>End date</label>
            <input type="date" value={data.end} onChange={(e)=>setData(d=>({...d, end: e.target.value}))} required/>
          </div>
          <div>
            <label>Travelers</label>
            <input type="number" min="1" value={data.travelers} onChange={(e)=>setData(d=>({...d, travelers: Number(e.target.value)}))}/>
          </div>
        </div>
        <button className="btn btn-primary" type="submit">Request Quote</button>
      </form>
    </section>
  )
}