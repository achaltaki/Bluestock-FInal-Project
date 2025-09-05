import React, { useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from './AuthContext';

const GoogleAuthSuccess = () => {
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    // Call backend to get current user (session-based)
    axios.get(`${import.meta.env.VITE_API_URL}/api/auth/user`
    , { withCredentials: true })
      .then(res => {
        const user = res.data;
        localStorage.setItem('user', JSON.stringify(user));
        setUser(user);

        if (user.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/');
        }
      })
      .catch(err => {
        console.error('Google login failed or session missing:', err);
        navigate('/signin');
      });
  }, [navigate, setUser]);

  return <div>Logging in via Google... Please wait.</div>;
};

export default GoogleAuthSuccess;
