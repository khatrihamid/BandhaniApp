// 🧠 useDatabase.js
// Custom hook to interact with SQLite DB easily.
// Example: const {insert, fetch, deleteRow} = useDatabase()
// 🧠 useDatabase.js
// A helper hook for database access.
// Right now it’s empty but won’t crash your app.

// //*const useDatabase = () => {
//   const test = () => console.log('DB Hook ready ✅');
//   return { test };
// };

// export default useDatabase;  
// *//


// src/hooks/useDatabase.js
import db from '../database/config/dbConfig';
import { getAllForms, insertForm } from '../database/queries/formsQueries';

const useDatabase = () => {

  // Add a new form (you can test this once)
  const addForm = (name, fieldsJson) => {
    db.executeSql(insertForm, [name, fieldsJson]);
  };

  // Fetch all forms
  const fetchForms = async (callback) => {
    try {
      const result = await db.executeSql(getAllForms);
      const rows = result[0].rows.raw(); // get array of form rows
      callback(rows);
    } catch (err) {
      console.log('⚠️ Error fetching forms:', err);
      callback([]);
    }
  };

  return { addForm, fetchForms };
};

export default useDatabase;
