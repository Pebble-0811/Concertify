import React from 'react'
import gallery1 from '../assets/gallery1.jpeg'
import gallery2 from '../assets/gallery2.jpeg'
import gallery3 from '../assets/gallery3.jpeg'

export default function TheTickets() {
  return (
    <section className="tickets-section">
      <h2 className="text-4xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-6">
  Available Tickets
</h2>

      
      <div className="tickets-grid">
        
        <div className="ticket-card">
          <img src={gallery1} alt="Rock Fest" />
          <h3>Rock Fest 2025</h3>
          <p>Price: $120</p>
          <p>Seats left: 90</p>
          <button className="btn">Book Now</button>
        </div>

        <div className="ticket-card">
          <img src={gallery2} alt="Jazz Night" />
          <h3>Jazz Night</h3>
          <p>Price: $80</p>
          <p>Seats left: 40</p>
          <button className="btn">Book Now</button>
        </div>

        <div className="ticket-card">
          <img src={gallery3} alt="Classical Evening" />
          <h3>Classical Evening</h3>
          <p>Price: $100</p>
          <p>Seats left: 60</p>
          <button className="btn">Book Now</button>
        </div>

      </div>
    </section>
  )
}
