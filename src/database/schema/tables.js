// 🧠 tables.js
// This defines SQL queries for creating tables.
// Example: CREATE TABLE forms (id, name, fields JSON)
// 🧠 tables.js
// Defines how your tables look (SQL query format).

// export const createTables = `
//   CREATE TABLE IF NOT EXISTS forms (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     name TEXT,
//     fields TEXT
//   );
// `;
// database/schema/tables.js

// Export as an array, even if it currently holds only one query.
export const createTables  = [
  `
    CREATE TABLE IF NOT EXISTS forms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      fields TEXT
    );
  `
];
;