import React, { useEffect, useState } from 'react';
import api from '../api';

// optional: keep these as fallbacks if some concerts have no imageUrl
import concert1 from '../assets/concert1.jpeg';
import concert2 from '../assets/concert2.jpeg';
import concert3 from '../assets/concert3.jpeg';
import concert4 from '../assets/concert4.jpeg';
import concert5 from '../assets/concert5.jpeg';
import concert6 from '../assets/concert6.jpeg';
import concert7 from '../assets/concert7.jpeg';
import concert8 from '../assets/concert8.jpeg';

const BACKEND_URL = 'http://localhost:3100';

export default function Concerts() {
  const [concerts, setConcerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // form state (for create + update)
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [venue, setVenue] = useState('');
  const [price, setPrice] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null); // null = create mode
  const [submitting, setSubmitting] = useState(false);

  // 🔍 search + pagination state
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit] = useState(6); // concerts per page
  const [pagination, setPagination] = useState(null);

  const fallbackImages = [
    concert1,
    concert2,
    concert3,
    concert4,
    concert5,
    concert6,
    concert7,
    concert8,
  ];

  // ----------------- FETCH ALL CONCERTS (with pagination + search) -----------------
  const fetchConcerts = async () => {
    try {
      setLoading(true);
      setError('');

      const res = await api.get('/concerts', {
        params: {
          page,
          limit,
          search,
          sort: 'date',
        },
      });

      console.log('All concerts from backend:', res.data);
      setConcerts(res.data.concerts || []);
      setPagination(res.data.pagination || null);
    } catch (err) {
      console.error('Error fetching concerts:', err.response?.data || err.message);
      setError('Failed to load concerts. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConcerts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, limit, search]);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const d = new Date(dateString);
    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatTime = (dateString) => {
    if (!dateString) return 'N/A';
    const d = new Date(dateString);
    return d.toLocaleTimeString('en-GB', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getImageSrc = (concert, index) => {
    if (concert.imageUrl && concert.imageUrl.trim() !== '') {
      const url = concert.imageUrl.trim();
      if (url.startsWith('http')) return url;

      const cleaned = url.startsWith('/') ? url : `/${url}`;
      return `${BACKEND_URL}${cleaned}`;
    }

    // fallback to local static images if no imageUrl in DB
    return fallbackImages[index % fallbackImages.length];
  };

  // ----------------- FORM HELPERS -----------------
  const resetForm = () => {
    setTitle('');
    setDescription('');
    setDate('');
    setVenue('');
    setPrice('');
    setImageFile(null);
    setEditingId(null);
  };

  // ----------------- CREATE / UPDATE SUBMIT -----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('Title is required.');
      return;
    }

    try {
      setSubmitting(true);

      const formData = new FormData();
      formData.append('title', title);
      if (description) formData.append('description', description);
      if (date) formData.append('date', date);
      if (venue) formData.append('venue', venue);
      if (price) formData.append('price', price);
      if (imageFile) formData.append('image', imageFile);

      if (editingId) {
        await api.put(`/concerts/${editingId}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } else {
        await api.post('/concerts', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      }

      resetForm();
      // re-fetch current page after create/update
      fetchConcerts();
    } catch (err) {
      console.error('Error saving concert:', err.response?.data || err.message);
      alert('Failed to save concert. Check console for details.');
    } finally {
      setSubmitting(false);
    }
  };

  // ----------------- DELETE -----------------
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this concert?')) return;

    try {
      await api.delete(`/concerts/${id}`);
      // re-fetch to keep pagination correct
      fetchConcerts();
    } catch (err) {
      console.error('Error deleting concert:', err.response?.data || err.message);
      alert('Failed to delete concert.');
    }
  };

  // ----------------- EDIT (LOAD DATA INTO FORM) -----------------
  const handleEdit = (concert) => {
    setEditingId(concert._id);
    setTitle(concert.title || '');
    setDescription(concert.description || '');
    setVenue(concert.venue || '');
    setPrice(concert.price || '');
    setImageFile(null);

    if (concert.date) {
      const iso = concert.date.toString();
      const dStr = iso.substring(0, 10); // "2025-01-20"
      setDate(dStr);
    } else {
      setDate('');
    }
  };

  return (
    <section className="concerts-section">
      <h2>All Concerts</h2>

      {/* 🔍 Search bar */}
      <div className="concerts-search-wrapper">
        <input
          type="text"
          placeholder="Search by title, venue, or description..."
          value={search}
          onChange={(e) => {
            setPage(1);              // reset to first page when search changes
            setSearch(e.target.value);
          }}
          className="concerts-search-input"
        />
      </div>

      {/* ---------- Admin Form for Create / Update ---------- */}
      <div className="concerts-admin-form mt-6 mb-8">
        <h3 className="text-lg font-semibold mb-2">
          {editingId ? 'Edit Concert' : 'Add New Concert'}
        </h3>

        <form onSubmit={handleSubmit} className="concert-form">
          <div className="concert-form-row">
            <label>
              Title:
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Rock Night"
              />
            </label>

            <label>
              Date:
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </label>

            <label>
              Venue:
              <input
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="e.g. Stadium Arena"
              />
            </label>

            <label>
              Price (Rs.):
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                min="0"
              />
            </label>
          </div>

          <div className="concert-form-row">
            <label className="concert-description-label">
              Description:
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short description about the concert..."
                rows={2}
              />
            </label>

            <label>
              Image:
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0] || null)}
              />
            </label>
          </div>

          <div className="concert-form-actions">
            <button type="submit" disabled={submitting}>
              {editingId
                ? submitting
                  ? 'Updating...'
                  : 'Update Concert'
                : submitting
                ? 'Adding...'
                : 'Add Concert'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {/* ---------- Status Messages ---------- */}
      {loading && (
        <p className="text-gray-200 mt-4 text-center">
          Loading concerts...
        </p>
      )}

      {error && (
        <p className="text-red-400 mt-4 text-center">
          {error}
        </p>
      )}

      {!loading && !error && concerts.length === 0 && (
        <p className="text-gray-200 mt-4 text-center">
          {search
            ? <>No concerts match "<span className="font-semibold">{search}</span>".</>
            : 'No concerts found in the database.'}
        </p>
      )}

      {/* ---------- Concert Cards ---------- */}
      {!loading && !error && concerts.length > 0 && (
        <>
          <div className="concert-cards">
            {concerts.map((concert, index) => (
              <div key={concert._id || index} className="concert-card">
                <img
                  src={getImageSrc(concert, index)}
                  alt={concert.title || 'Concert image'}
                />
                <div className="concert-hover">
                  <p className="font-semibold">{concert.title}</p>
                  <p>
                    Date: {formatDate(concert.date)} | Time: {formatTime(concert.date)}
                  </p>
                  {concert.venue && <p>Venue: {concert.venue}</p>}
                  {concert.price && <p>Price: Rs. {concert.price}</p>}
                  {concert.description && (
                    <p className="mt-1 text-sm">{concert.description}</p>
                  )}

                  {/* Admin buttons per card */}
                  <div className="concert-item-actions">
                    <button type="button" onClick={() => handleEdit(concert)}>
                      Edit
                    </button>
                    <button type="button" onClick={() => handleDelete(concert._id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ---------- Pagination Controls ---------- */}
          {pagination && pagination.pages > 1 && (
            <div className="concerts-pagination">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
              >
                Prev
              </button>

              <span>
                Page {page} of {pagination.pages}
              </span>

              <button
                onClick={() =>
                  setPage((p) => Math.min(pagination.pages, p + 1))
                }
                disabled={page >= pagination.pages}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
