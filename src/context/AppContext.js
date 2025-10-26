// 🧠 AppContext.js
// Global context for storing app-level data (like current user or theme).
// 🧠 AppContext.js
// Creates global context, even if not used yet, so no crash.

import React, { createContext } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  return (
    <AppContext.Provider value={{}}>
      {children}
    </AppContext.Provider>
  );
};
