import React, { useState, useEffect } from 'react';
import { userAPI } from '../utils/api';
import './UserProfile.css';

const UserProfile = ({ userId, onClose }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserProfile();
  }, [userId]);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getProfile(userId);
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching user profile:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="user-profile">
        <div className="profile-overlay" onClick={onClose} />
        <div className="profile-card">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="user-profile">
        <div className="profile-overlay" onClick={onClose} />
        <div className="profile-card">
          <p>User not found</p>
        </div>
      </div>
    );
  }

  const avgRating = user.reviews?.length > 0
    ? (user.reviews.reduce((sum, r) => sum + r.rating, 0) / user.reviews.length).toFixed(1)
    : 'N/A';

  return (
    <div className="user-profile">
      <div className="profile-overlay" onClick={onClose} />
      <div className="profile-card">
        <button className="close-btn" onClick={onClose}>✕</button>

        <div className="profile-header">
          <img src={user.avatar} alt={user.username} className="profile-avatar" />
          <div className="profile-info">
            <h2>{user.username}</h2>
            <p className="email">{user.email}</p>
            {user.location && <p className="location">📍 {user.location}</p>}
            {user.bio && <p className="bio">{user.bio}</p>}
          </div>
        </div>

        <div className="stats-section">
          <div className="stat">
            <span className="stat-value">{user.totalReviews || 0}</span>
            <span className="stat-label">Reviews</span>
          </div>
          <div className="stat">
            <span className="stat-value">{user.totalEstablishments || 0}</span>
            <span className="stat-label">Places Added</span>
          </div>
          <div className="stat">
            <span className="stat-value">★ {avgRating}</span>
            <span className="stat-label">Avg Rating</span>
          </div>
        </div>

        {user.reviews && user.reviews.length > 0 && (
          <div className="reviews-section">
            <h3>Recent Reviews</h3>
            <div className="user-reviews">
              {user.reviews.slice(0, 5).map((review) => (
                <div key={review._id} className="user-review">
                  <div className="review-header">
                    <span className="establishment-name">{review.establishment?.name}</span>
                    <span className="rating">★ {review.rating}</span>
                  </div>
                  {review.comment && (
                    <p className="review-comment">{review.comment}</p>
                  )}
                  <span className="review-date">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
