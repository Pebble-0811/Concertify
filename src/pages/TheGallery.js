import React, { useEffect, useState } from 'react';
import api from '../api';

// fallback images (only used if backend items have no imageUrl)
import gallery1 from '../assets/gallery1.jpeg';
import gallery2 from '../assets/gallery2.jpeg';
import gallery3 from '../assets/gallery3.jpeg';
import gallery4 from '../assets/gallery4.jpeg';
import gallery5 from '../assets/gallery5.jpeg';
import gallery6 from '../assets/gallery6.jpeg';

const BACKEND_URL = 'http://localhost:3100';

export default function TheGallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // form state (for create + update)
  const [title, setTitle] = useState('');
  const [dateImage, setDateImage] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null); // null = create mode

  const fallbackImages = [
    gallery1,
    gallery2,
    gallery3,
    gallery4,
    gallery5,
    gallery6,
  ];

  // -------- FETCH ALL GALLERY ITEMS ----------
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await api.get('/gallery'); // GET /api/gallery
        console.log('Gallery items from backend:', res.data);
        setItems(res.data || []);
      } catch (err) {
        console.error('Error fetching gallery items:', err);
        setError('Failed to load gallery. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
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

  const getImageSrc = (item, index) => {
    if (item.imageUrl && item.imageUrl.trim() !== '') {
      const url = item.imageUrl.trim();
      if (url.startsWith('http')) return url;

      const cleaned = url.startsWith('/') ? url : `/${url}`;
      return `${BACKEND_URL}${cleaned}`; // e.g. http://localhost:3100/uploads/gallery1.jpeg
    }

    return fallbackImages[index % fallbackImages.length];
  };

  // -------- RESET FORM ----------
  const resetForm = () => {
    setTitle('');
    setDateImage('');
    setImageFile(null);
    setEditingId(null);
  };

  // -------- CREATE / UPDATE SUBMIT ----------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() && !editingId) {
      alert('Title is required for a new gallery item.');
      return;
    }

    try {
      setSubmitting(true);

      const formData = new FormData();
      if (title) formData.append('title', title);
      if (dateImage) formData.append('dateImage', dateImage);
      if (imageFile) formData.append('image', imageFile); // field name "image" as in backend

      let res;
      if (editingId) {
        // UPDATE: PUT /api/gallery/:id
        res = await api.put(`/gallery/${editingId}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        const updatedItem = res.data.item || res.data;

        setItems((prev) =>
          prev.map((it) => (it._id === editingId ? updatedItem : it))
        );
      } else {
        // CREATE: POST /api/gallery
        res = await api.post('/gallery', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        const newItem = res.data.item || res.data;

        setItems((prev) => [newItem, ...prev]);
      }

      resetForm();
    } catch (err) {
      console.error('Error saving gallery item:', err);
      alert('Failed to save gallery item. Check console for details.');
    } finally {
      setSubmitting(false);
    }
  };

  // -------- DELETE ----------
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      await api.delete(`/gallery/${id}`); // DELETE /api/gallery/:id
      setItems((prev) => prev.filter((it) => it._id !== id));
    } catch (err) {
      console.error('Error deleting gallery item:', err);
      alert('Failed to delete gallery item.');
    }
  };

  // -------- EDIT (LOAD DATA INTO FORM) ----------
  const handleEdit = (item) => {
    setEditingId(item._id);
    setTitle(item.title || '');
    // setDateImage expects yyyy-mm-dd for input[type="date"]
    setDateImage(item.dateImage ? item.dateImage.substring(0, 10) : '');
    setImageFile(null); // user can choose new image or keep old one
  };

  return (
    <section className="gallery-section">
      <h2>Concert Gallery - Past Memories</h2>

      {/* ---------- Admin Form (Create / Update) ---------- */}
      <div className="gallery-admin-form mt-6 mb-8">
        <h3 className="text-lg font-semibold mb-2">
          {editingId ? 'Edit Gallery Item' : 'Add New Gallery Item'}
        </h3>

        <form onSubmit={handleSubmit} className="gallery-form">
          <div className="gallery-form-row">
            <label>
              Title:
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Stage Lights"
              />
            </label>

            <label>
              Event Date:
              <input
                type="date"
                value={dateImage}
                onChange={(e) => setDateImage(e.target.value)}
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

          <div className="gallery-form-actions">
            <button type="submit" disabled={submitting}>
              {editingId ? (submitting ? 'Updating...' : 'Update Item') : (submitting ? 'Adding...' : 'Add Item')}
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
          Loading gallery...
        </p>
      )}

      {error && (
        <p className="text-red-400 mt-4 text-center">
          {error}
        </p>
      )}

      {!loading && !error && items.length === 0 && (
        <p className="text-gray-200 mt-4 text-center">
          No gallery items found.
        </p>
      )}

      {/* ---------- Gallery Grid ---------- */}
      <div className="gallery-grid">
        {items.map((item, index) => (
          <div key={item._id || index} className="gallery-item">
            <img
              src={getImageSrc(item, index)}
              alt={item.title || `Gallery${index + 1}`}
            />
            <span className="event-date">
              {formatDate(item.dateImage || item.createdAt)}
            </span>

            {/* admin controls per item */}
            <div className="gallery-item-actions">
              <button type="button" onClick={() => handleEdit(item)}>
                Edit
              </button>
              <button type="button" onClick={() => handleDelete(item._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
