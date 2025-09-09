import React from 'react';

const StatisticsPage = () => {
  const data = JSON.parse(localStorage.getItem('mappings') || '{}');
  return (
    <div style={{ padding: 20 }}>
      <h1>Statistics</h1>
      {Object.entries(data).map(([code, info]) => (
        <div key={code}>
          <p>Short URL: {window.location.origin}/{code}</p>
          <p>Created: {info.created}</p>
          <p>Expires: {info.expiry}</p>
          <p>Clicks: {info.clicks}</p>
          {/* Click data table */}
        </div>
      ))}
    </div>
  );
};

export default StatisticsPage;
