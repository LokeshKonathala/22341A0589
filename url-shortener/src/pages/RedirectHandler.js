import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const RedirectHandler = () => {
  const { shortcode } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const mapping = JSON.parse(localStorage.getItem('mappings') || '{}');
    if (mapping[shortcode]) {
      window.location.href = mapping[shortcode].original;
    } else {
      alert('Shortcode not found or expired');
      navigate('/');
    }
  }, [shortcode, navigate]);

  return <p>Redirecting...</p>;
};

export default RedirectHandler;
