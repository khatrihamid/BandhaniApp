// database/dbconfig.js

import { open } from 'react-native-nitro-sqlite';

let db = null; 

/**
 * Gets the database instance. Opens the database if it hasn't been opened yet.
 * @returns The initialized database instance.
 */
export async function getDB() {
  if (db) {
    // Return existing instance to ensure a single connection
    return db; 
  }
  
  try {
    const instance = await open({
      name: 'MyAwesomeApp.db',
      location: 'default',
    });

    console.log('Database connection established.');
    db = instance; 
    return db;

  } catch (error) {
    console.error('Failed to open database:', error);
    throw error; 
  }
}