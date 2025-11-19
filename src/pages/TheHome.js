import React from 'react'
//import TheCards from '../components/TheCards';
import concert1 from '../assets/concert1.jpeg';
import concert2 from '../assets/concert2.jpeg';
import concert3 from '../assets/concert3.jpeg';
export default function TheHome() {
  return (
    <div>
<section className="home-section hero-bg">
<div className="hero-content text-center py-20 px-6 bg-gradient-to-b from-indigo-600/20 to-transparent backdrop-blur-sm rounded-2xl">
  <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow">
    Welcome to ConcertHub
  </h1>
  <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-xl mx-auto">
    Your gateway to unforgettable live music experiences!
  </p>
</div>

  <div className="upcoming-concerts">
    <h2>Upcoming Concerts</h2>
    <div className="concert-cards">
      <div className="concert-card">
        <img src={concert1} alt="Rock Fest" />
        <div className="concert-hover">
          <h3>Rock Fest 2025</h3>
          <p>Date: 10 Dec 2025 | Time: 7:00 PM</p>
        </div>
      </div>
      <div className="concert-card">
        <img src={concert2} alt="Jazz Night" />
        <div className="concert-hover">
          <h3>Jazz Night</h3>
          <p>Date: 15 Dec 2025 | Time: 8:00 PM</p>
        </div>
      </div>
      <div className="concert-card">
        <img src={concert3} alt="Classical Evening"/>
        <div className="concert-hover">
          <h3>Classical Evening</h3>
          <p>Date: 20 Dec 2025 | Time: 6:30 PM</p>
        </div>
      </div>
    </div>
  </div>
</section>
    </div>
  )
}
