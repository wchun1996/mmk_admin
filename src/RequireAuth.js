import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { onAuthStateChanged } from './services/firebaseService';

// Blocks admin routes until Firebase confirms a signed-in user
const RequireAuth = ({ children }) => {
  const location = useLocation();
  const [state, setState] = useState({ loading: true, user: null });

  useEffect(() => onAuthStateChanged((user) => setState({ loading: false, user })), []);

  if (state.loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-gray-500">Loading...</div>
    );
  }
  if (!state.user) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }
  return children;
};

export default RequireAuth;
