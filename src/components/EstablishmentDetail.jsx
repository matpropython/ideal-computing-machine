import React, { useState, useEffect } from 'react';
import { reviewAPI } from '../utils/api';
import './EstablishmentDetail.css';

const EstablishmentDetail = ({ establishment, onClose, onReviewAdded }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, [establishment?._id, onReviewAdded]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await reviewAPI.getByEstablishment(establishment._id);
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!establishment) return null;

  return (
    <div className="establishment-detail">
      <div className="detail-overlay" onClick={onClose} />
      <div className="detail-card">
        <button className="close-btn" onClick={onClose}>✕</button>

        <h2>{establishment.name}</h2>

        <div className="establishment-header">
          <span className="type-badge">{establishment.type.toUpperCase()}</span>
          <div className="rating-info">
            <span className="stars">★ {establishment.averageRating?.toFixed(1) || '0.0'}</span>
            <span className="count">({establishment.totalReviews || 0} reviews)</span>
          </div>
        </div>

        {establishment.description && (
          <p className="description">{establishment.description}</p>
        )}

        {establishment.address && (
          <div className="info-row">
            <strong>Address:</strong> {establishment.address}
          </div>
        )}

        {establishment.phone && (
          <div className="info-row">
            <strong>Phone:</strong> {establishment.phone}
          </div>
        )}

        {establishment.website && (
          <div className="info-row">
            <strong>Website:</strong>
            <a href={establishment.website} target="_blank" rel="noopener noreferrer">
              {establishment.website}
            </a>
          </div>
        )}

        {establishment.createdBy && (
          <div className="creator-info">
            <img src={establishment.createdBy.avatar} alt={establishment.createdBy.username} />
            <div>
              <p className="creator-label">Added by</p>
              <p className="creator-name">{establishment.createdBy.username}</p>
            </div>
          </div>
        )}

        <div className="reviews-section">
          <h3>Reviews ({reviews.length})</h3>

          {loading ? (
            <p className="loading">Loading reviews...</p>
          ) : reviews.length === 0 ? (
            <p className="no-reviews">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="reviews-list">
              {reviews.map((review) => (
                <div key={review._id} className="review-item">
                  <div className="review-header">
                    <img src={review.author.avatar} alt={review.author.username} />
                    <div className="review-author">
                      <p className="author-name">{review.author.username}</p>
                      <p className="review-date">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="review-rating">
                      ★ {review.rating}
                    </div>
                  </div>

                  {review.comment && <p className="review-comment">{review.comment}</p>}

                  {review.categories && Object.keys(review.categories).length > 0 && (
                    <div className="review-categories">
                      {Object.entries(review.categories).map(([cat, rating]) => (
                        <span key={cat} className="category-tag">
                          {cat}: ★{rating}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EstablishmentDetail;
