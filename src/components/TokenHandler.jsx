// src/components/TokenHandler.jsx
import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const TokenHandler = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    const name = params.get('name');

    if (token && name) {
      // Store token and name locally (This ensures direct redirect to /home)
      localStorage.setItem('userToken', token);
      localStorage.setItem('userName', name);
      
      // Clean the URL and redirect to the base /home route
      navigate('/home', { replace: true });
    }
  }, [location, navigate]);

  return <>{children}</>;
};

export default TokenHandler;