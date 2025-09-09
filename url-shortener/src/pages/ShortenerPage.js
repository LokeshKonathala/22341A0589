import React, { useState } from 'react';
import UrlShortenerForm from '../components/UrlShortenerForm';
import { useLogger } from '../context/LoggingContext';

const ShortenerPage = () => {
  const [shortened, setShortened] = useState([]);
  const { log } = useLogger();

  const handleShorten = urls => {
    const results = urls.map(u => {
      const code = u.shortcode || Math.random().toString(36).substring(2, 7);
      const expiry = new Date(Date.now() + (u.validity || 30) * 60000);
      return {
        original: u.url,
        short: `${window.location.origin}/${code}`,
        expiry
      };
    });
    log('URLs shortened', results);
    setShortened(results);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>URL Shortener</h1>
      <UrlShortenerForm onShorten={handleShorten} />
      <h2>Results</h2>
      {shortened.map((s, idx) => (
        <div key={idx}>
          <p>Original: {s.original}</p>
          <p>Short: <a href={s.short}>{s.short}</a></p>
          <p>Expires: {s.expiry.toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default ShortenerPage;
