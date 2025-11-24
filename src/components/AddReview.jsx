import React, { useState } from 'react';
import { reviewAPI } from '../utils/api';
import './AddReview.css';

const AddReview = ({ establishmentId, onReviewAdded, onClose }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [categories, setCategories] = useState({
    food: 5,
    service: 5,
    ambiance: 5,
    priceValue: 5
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await reviewAPI.create({
        establishment: establishmentId,
        rating,
        comment,
        categories
      });

      onReviewAdded?.(response.data);
      setRating(5);
      setComment('');
      setCategories({
        food: 5,
        service: 5,
        ambiance: 5,
        priceValue: 5
      });
      onClose?.();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add review');
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (category, value) => {
    setCategories(prev => ({
      ...prev,
      [category]: parseInt(value)
    }));
  };

  return (
    <div className="add-review">
      <div className="review-form">
        <h3>Add Your Review</h3>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="rating">Overall Rating:</label>
            <div className="rating-selector">
              {[1, 2, 3, 4, 5].map(r => (
                <button
                  key={r}
                  type="button"
                  className={`star ${r <= rating ? 'active' : ''}`}
                  onClick={() => setRating(r)}
                >
                  ★
                </button>
              ))}
            </div>
            <span className="rating-value">{rating}/5</span>
          </div>

          <div className="categories-section">
            <label>Category Ratings:</label>
            {['food', 'service', 'ambiance', 'priceValue'].map(cat => (
              <div key={cat} className="category-row">
                <label>{cat.charAt(0).toUpperCase() + cat.slice(1)}:</label>
                <select
                  value={categories[cat]}
                  onChange={(e) => handleCategoryChange(cat, e.target.value)}
                >
                  <option value="1">1 - Poor</option>
                  <option value="2">2 - Fair</option>
                  <option value="3">3 - Good</option>
                  <option value="4">4 - Very Good</option>
                  <option value="5">5 - Excellent</option>
                </select>
              </div>
            ))}
          </div>

          <div className="form-group">
            <label htmlFor="comment">Comment:</label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience..."
              rows="4"
              disabled={loading}
            />
          </div>

          <div className="button-group">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Review'}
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

export default AddReview;
