import React, { useEffect, useState } from 'react';
import api from '../api';

import team1 from '../assets/team1.jpeg';
import team2 from '../assets/team2.jpeg';
import team3 from '../assets/team3.jpeg';
const BACKEND_URL = 'http://localhost:3100';

export default function TheAbout() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fallbackPhotos = [team1, team2, team3];

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        // server.js: app.use("/api/team", teamroute)
        // teamroute.js: router.get("/", getTeamMembers)
        const res = await api.get('/team');
        console.log('Team members from backend:', res.data);
        setMembers(res.data || []);
      } catch (err) {
        console.error('Error fetching team members:', err.response?.data || err.message);
        setError('Failed to load team members. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, []);

  const getPhotoSrc = (member, index) => {
    if (member.photo && member.photo.trim() !== '') {
      const url = member.photo.trim();
      if (url.startsWith('http')) return url;

      const cleaned = url.startsWith('/') ? url : `/${url}`;
      return `${BACKEND_URL}${cleaned}`; // e.g. http://localhost:3100/uploads/team1.jpeg
    }
    return fallbackPhotos[index % fallbackPhotos.length];
  };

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

      {loading && (
        <p className="text-gray-300 mb-6">Loading team members...</p>
      )}

      {error && (
        <p className="text-red-400 mb-6">{error}</p>
      )}

      {!loading && !error && members.length === 0 && (
        <p className="text-gray-400 mb-6">
          No team members found in the database.
        </p>
      )}

      <div className="team-grid grid grid-cols-1 md:grid-cols-3 gap-10 justify-center">
        {members.map((member, index) => (
          <div
            key={member._id || index}
            className="team-member bg-[#151528] rounded-xl shadow-lg p-5 transition transform hover:-translate-y-2 hover:shadow-2xl"
          >
            <img
              src={getPhotoSrc(member, index)}
              alt={member.name || 'Team member'}
              className="rounded-lg mb-4 h-56 w-full object-cover"
            />
            <p className="text-lg font-medium text-gray-100">
              {member.name || 'Unnamed'}
              {member.role && ` – ${member.role}`}
            </p>
            {member.bio && (
              <p className="mt-2 text-sm text-gray-300">
                {member.bio}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
