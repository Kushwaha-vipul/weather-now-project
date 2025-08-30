import React, { useEffect, useState } from 'react';
import { fetchProtectedData, logout } from '../auth/authService';

function ProtectedPage() {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProtectedData()
      .then(data => setMessage(data.message))
      .catch(() => setError('Failed to fetch protected data. Please login.'));
  }, []);

  return (
    <div>
      <h2>Protected Page</h2>
      {message && <p>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button onClick={() => {
        logout();
        window.location.reload();
      }}>
        Logout
      </button>
    </div>
  );
}

export default ProtectedPage;
