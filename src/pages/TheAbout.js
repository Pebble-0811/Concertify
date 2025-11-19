import React from 'react'
import team1 from '../assets/team1.jpeg'
import team2 from '../assets/team2.jpeg'
import team3 from '../assets/team3.jpeg'
import TheCards from '../components/TheCards'
export default function TheAbout() {
  return (
  <section className="about-section text-center px-6 py-20 bg-[#0f0f1a] text-gray-200">

  <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
    About ConcertHub
  </h2>

  <p className="max-w-3xl mx-auto text-lg mb-12 text-gray-300 leading-relaxed">
    ConcertHub connects music lovers with unforgettable live performances. 
    We organize concerts, manage bookings, and provide timely updates for upcoming events.
  </p>

  <h3 className="text-3xl font-semibold mb-8 text-purple-300">
    Our Team
  </h3>

  <div className="team-grid grid grid-cols-1 md:grid-cols-3 gap-10 justify-center">

    <div className="team-member bg-[#151528] rounded-xl shadow-lg p-5 transition transform hover:-translate-y-2 hover:shadow-2xl">
      <img src={team1} alt="Alice" className="rounded-lg mb-4 h-56 w-full object-cover" />
      <p className="text-lg font-medium text-gray-100">Alice – Manager</p>
    </div>

    <div className="team-member bg-[#151528] rounded-xl shadow-lg p-5 transition transform hover:-translate-y-2 hover:shadow-2xl">
      <img src={team2} alt="Bob" className="rounded-lg mb-4 h-56 w-full object-cover" />
      <p className="text-lg font-medium text-gray-100">Bob – Coordinator</p>
    </div>

    <div className="team-member bg-[#151528] rounded-xl shadow-lg p-5 transition transform hover:-translate-y-2 hover:shadow-2xl">
      <img src={team3} alt="Charlie" className="rounded-lg mb-4 h-56 w-full object-cover" />
      <p className="text-lg font-medium text-gray-100">Charlie – Marketing</p>
    </div>

  </div>
 <TheCards />
</section>
  );
}