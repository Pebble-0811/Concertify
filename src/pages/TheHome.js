import React, { useEffect, useState } from 'react';
// Fallback images (only used if backend has no imageUrl)
import concert1 from '../assets/concert1.jpeg';
import concert2 from '../assets/concert2.jpeg';
import concert3 from '../assets/concert3.jpeg';

import Aichat from '../components/Aichat';
import api from '../api';

const BACKEND_URL = 'http://localhost:3100'; // backend with /uploads static

export default function TheHome() {
  const [concerts, setConcerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHomeConcerts = async () => {
      try {
        // path matched with backend: /api/home/homeconcerts
        const res = await api.get('/home/homeconcerts');
        console.log('Home concerts from backend:', res.data);
        setConcerts(res.data || []);
      } catch (err) {
        console.error('Error fetching home concerts:', err);
        setError('Failed to load concerts. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchHomeConcerts();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatTime = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-GB', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const fallbackImages = [concert1, concert2, concert3];

  const getImageSrc = (concert, index) => {
    if (concert.imageUrl && concert.imageUrl.trim() !== '') {
      // if it's already a full URL, use as-is
      if (concert.imageUrl.startsWith('http')) {
        return concert.imageUrl;
      }
      // else prefix backend URL (handles both "/uploads/..." and "uploads/...")
      const cleanedPath = concert.imageUrl.startsWith('/')
        ? concert.imageUrl
        : `/${concert.imageUrl}`;
      return `${BACKEND_URL}${cleanedPath}`;
    }

    // fallback image from assets
    return fallbackImages[index % fallbackImages.length];
  };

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
          <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">
            Upcoming Concerts
          </h2>

          {loading && (
            <p className="text-gray-200 mt-4">
              Loading concerts...
            </p>
          )}

          {error && (
            <p className="text-red-400 mt-4">
              {error}
            </p>
          )}

          <div className="concert-cards">
            {concerts.length > 0 ? (
              concerts.map((concert, index) => (
                <div key={concert._id || index} className="concert-card">
                  <img
                    src={getImageSrc(concert, index)}
                    alt={concert.title || 'Concert image'}
                  />
                  <div className="concert-hover">
                    <h3>{concert.title}</h3>
                    <p>
                      Date: {formatDate(concert.date)} | Time:{' '}
                      {formatTime(concert.date)}
                    </p>
                    {concert.venue && <p>Venue: {concert.venue}</p>}
                    {concert.price && (
                      <p>
                        Price: Rs. {concert.price}
                      </p>
                    )}
                  </div>
                </div>
              ))
            ) : (
              !loading &&
              !error && (
                <p className="mt-4 text-gray-200">
                  No upcoming concerts found. Add some concerts in your backend.
                </p>
              )
            )}
          </div>
        </div>
      </section>

      <Aichat />
    </div>
  );
}
