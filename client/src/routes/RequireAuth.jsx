// src/routes/RequireAuth.jsx
import React, { useContext } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { AuthContext } from '../pages/login/AuthContext'; // adjust path as needed

const RequireAuth = () => {
  const { user } = useContext(AuthContext);

  if (user === null) return <div>Loading...</div>; // waiting for context to initialize
  if (!user) return <Navigate to="/signin" />;

  return <Outlet />;
};

export default RequireAuth;
