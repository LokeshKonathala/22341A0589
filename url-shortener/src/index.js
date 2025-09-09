import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { LoggingProvider } from './context/LoggingContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <LoggingProvider>
    <App />
  </LoggingProvider>
);
