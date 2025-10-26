// App.js

import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
// Import the single initialization function from the database folder
import { initializeDatabase } from './database'; 
import DrawerNavigator from './navigation/DrawerNavigator';
import { NavigationContainer } from '@react-navigation/native';
import Navigation from "./navigation";

export default function App() {
  const [dbReady, setDbReady] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const setupApp = async () => {
      try {
        // Only one function call needed to set up everything
        await initializeDatabase(); 
        setDbReady(true);
      } catch (e) {
        setError(e.message || 'Database Setup Failed');
        console.error(e);
      }
    };
    
    setupApp();
  }, []);

  return (
    
      <Navigation></Navigation>
    
  
  );
}