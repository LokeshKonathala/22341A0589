import React, { createContext, useContext } from 'react';

const LoggingContext = createContext();

export const LoggingProvider = ({ children }) => {
  const log = (message, data) => {
    fetch('/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, data, timestamp: new Date() })
    });
  };

  return (
    <LoggingContext.Provider value={{ log }}>
      {children}
    </LoggingContext.Provider>
  );
};

export const useLogger = () => useContext(LoggingContext);
