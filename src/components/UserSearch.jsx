import React, { useState, useEffect } from 'react';
import { userAPI } from '../utils/api';
import './UserSearch.css';

const UserSearch = ({ onUserSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim()) {
        handleSearch();
      } else {
        setResults([]);
        setSearched(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearch = async () => {
    try {
      setLoading(true);
      setSearched(true);
      const response = await userAPI.search(searchQuery);
      setResults(response.data);
    } catch (error) {
      console.error('Error searching users:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-search">
      <input
        type="text"
        placeholder="Search users..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="search-input"
      />

      {loading && <div className="search-loading">Searching...</div>}

      {searched && results.length === 0 && !loading && (
        <div className="search-empty">No users found</div>
      )}

      <div className="search-results">
        {results.map((user) => (
          <div
            key={user._id}
            className="user-result"
            onClick={() => onUserSelect?.(user)}
          >
            <img src={user.avatar} alt={user.username} />
            <div className="user-info">
              <p className="username">{user.username}</p>
              <p className="email">{user.email}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserSearch;
