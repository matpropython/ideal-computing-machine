import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { establishmentAPI } from '../utils/api';
import './Map.css';

// Fix Leaflet marker icons
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIconRetina,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const MapView = ({ onMarkerClick, onAddPlace, refreshTrigger }) => {
  const [establishments, setEstablishments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEstablishments();
  }, [refreshTrigger]);

  const fetchEstablishments = async () => {
    try {
      setLoading(true);
      const response = await establishmentAPI.getAll();
      setEstablishments(response.data);
    } catch (error) {
      console.error('Error fetching establishments:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTypeColor = (type) => {
    const colors = {
      restaurant: '#FF6B6B',
      bar: '#4ECDC4',
      activity: '#FFE66D'
    };
    return colors[type] || '#667eea';
  };

  const getMarkerIcon = (type) => {
    return L.icon({
      iconUrl: `data:image/svg+xml;base64,${btoa(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32">
          <path fill="${getTypeColor(type)}" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6z"/>
        </svg>
      `)}`,
      iconSize: [32, 32],
      popupAnchor: [0, -15]
    });
  };

  const handleMapClick = (e) => {
    const { lat, lng } = e.latlng;
    onAddPlace?.(lat, lng);
  };

  return (
    <div className="map-container">
      {loading ? (
        <div className="loading">Loading establishments...</div>
      ) : (
        <MapContainer
          center={[48.8566, 2.3522]} // Paris default
          zoom={13}
          className="leaflet-container"
          onClick={handleMapClick}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />

          {establishments.map((establishment) => (
            <Marker
              key={establishment._id}
              position={[establishment.latitude, establishment.longitude]}
              icon={getMarkerIcon(establishment.type)}
              eventHandlers={{
                click: () => onMarkerClick?.(establishment)
              }}
            >
              <Popup>
                <div className="popup-content">
                  <h3>{establishment.name}</h3>
                  <p className="type">{establishment.type.toUpperCase()}</p>
                  {establishment.address && <p className="address">{establishment.address}</p>}
                  <div className="rating">
                    <span className="stars">★ {establishment.averageRating?.toFixed(1) || 'N/A'}</span>
                    <span className="count">({establishment.totalReviews || 0} reviews)</span>
                  </div>
                  <button 
                    className="btn-details"
                    onClick={() => onMarkerClick?.(establishment)}
                  >
                    View Details
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      )}
    </div>
  );
};

export default MapView;
