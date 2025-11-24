import React, { useState } from 'react';
import { establishmentAPI } from '../utils/api';
import './AddEstablishment.css';

const AddEstablishment = ({ lat, lng, onEstablishmentAdded, onClose }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState('restaurant');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [website, setWebsite] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await establishmentAPI.create({
        name,
        type,
        description,
        address,
        website,
        phone,
        latitude: lat,
        longitude: lng
      });

      onEstablishmentAdded?.(response.data);
      onClose?.();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add establishment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-establishment">
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>✕</button>
        <h3>Add New Place</h3>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Place Name *</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Restaurant name..."
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="type">Type *</label>
            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              disabled={loading}
            >
              <option value="restaurant">Restaurant</option>
              <option value="bar">Bar</option>
              <option value="activity">Activity</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the place..."
              rows="3"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>
            <input
              id="address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="123 Main Street..."
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+33 1 23 45 67 89"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://example.com"
              disabled={loading}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Adding...' : 'Add Place'}
            </button>
            <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEstablishment;
