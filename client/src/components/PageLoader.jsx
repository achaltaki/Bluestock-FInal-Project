import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Loader from './Loader';

const PageLoader = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const timeout = setTimeout(() => {
      setLoading(false);
    }, 500); // Adjust delay for smooth UX

    return () => clearTimeout(timeout);
  }, [location]);

  return loading ? (
    <div className="absolute inset-0 z-50 bg-white flex items-center justify-center">
      <Loader />
    </div>
  ) : null;
};

export default PageLoader;
