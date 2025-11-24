import React, { useState, useEffect } from 'react';
import MapView from '../components/MapView';
import EstablishmentDetail from '../components/EstablishmentDetail';
import AddEstablishment from '../components/AddEstablishment';
import AddReview from '../components/AddReview';
import UserSearch from '../components/UserSearch';
import UserProfile from '../components/UserProfile';
import { useAuth } from '../utils/useAuth';
import './Home.css';

const Home = ({ onLogout }) => {
  const { user } = useAuth();
  const [selectedEstablishment, setSelectedEstablishment] = useState(null);
  const [showAddPlace, setShowAddPlace] = useState(false);
  const [showAddReview, setShowAddReview] = useState(false);
  const [addPlaceCoords, setAddPlaceCoords] = useState(null);
  const [showUserProfile, setShowUserProfile] = useState(null);
  const [refreshMapTrigger, setRefreshMapTrigger] = useState(0);

  const handleMapAddPlace = (lat, lng) => {
    if (user) {
      setAddPlaceCoords({ lat, lng });
      setShowAddPlace(true);
    } else {
      alert('Please login to add a place');
    }
  };

  const handleMarkerClick = (establishment) => {
    setSelectedEstablishment(establishment);
  };

  const handleEstablishmentAdded = (newEstablishment) => {
    setShowAddPlace(false);
    setAddPlaceCoords(null);
    setRefreshMapTrigger(prev => prev + 1);
  };

  const handleAddReviewClick = () => {
    setShowAddReview(true);
  };

  const handleReviewAdded = () => {
    setShowAddReview(false);
    setRefreshMapTrigger(prev => prev + 1);
  };

  const handleUserSelect = (selectedUser) => {
    setShowUserProfile(selectedUser._id);
  };

  return (
    <div className="home-container">
      <header className="app-header">
        <div className="header-left">
          <h1>🗺️ Places Rating</h1>
        </div>

        <div className="header-middle">
          {user && <UserSearch onUserSelect={handleUserSelect} />}
        </div>

        <div className="header-right">
          {user && (
            <div className="user-menu">
              <img src={user.avatar} alt={user.username} className="user-avatar" title={user.username} />
              <span className="username">{user.username}</span>
              <button className="btn-logout" onClick={onLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      <div className="map-wrapper">
        <MapView
          onMarkerClick={handleMarkerClick}
          onAddPlace={handleMapAddPlace}
          refreshTrigger={refreshMapTrigger}
        />
      </div>

      {selectedEstablishment && (
        <>
          <EstablishmentDetail
            establishment={selectedEstablishment}
            onClose={() => setSelectedEstablishment(null)}
            onReviewAdded={() => {
              handleReviewAdded();
            }}
          />
          {user && (
            <button
              className="btn-add-review-floating"
              onClick={handleAddReviewClick}
            >
              + Add Review
            </button>
          )}
        </>
      )}

      {showAddReview && selectedEstablishment && (
        <AddReview
          establishmentId={selectedEstablishment._id}
          onReviewAdded={handleReviewAdded}
          onClose={() => setShowAddReview(false)}
        />
      )}

      {showAddPlace && addPlaceCoords && (
        <AddEstablishment
          lat={addPlaceCoords.lat}
          lng={addPlaceCoords.lng}
          onEstablishmentAdded={handleEstablishmentAdded}
          onClose={() => {
            setShowAddPlace(false);
            setAddPlaceCoords(null);
          }}
        />
      )}

      {showUserProfile && (
        <UserProfile
          userId={showUserProfile}
          onClose={() => setShowUserProfile(null)}
        />
      )}

      <div className="map-hint">
        <p>💡 Click on the map to add a new place</p>
      </div>
    </div>
  );
};

export default Home;
