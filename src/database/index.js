// database/index.js

import { getDB } from './config/dbConfig';
// Assuming your SQL array is exported from this path:
import { createTables } from './schema/tables'; 

/**
 * Public function to run all one-time database setup tasks (Open DB + Create Tables).
 * This is the function App.js should call.
 */
export const initializeDatabase = async () => {
  try {
    // 1. Get the DB instance (will open connection if needed)
    const db = await getDB();
    
    // 2. Run all table creation commands
    for (const query of createTables) {
      await db.execute(query); 
    }
    
    console.log('✅ Database initialized and tables created successfully!');
    
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    throw error;
  }
};