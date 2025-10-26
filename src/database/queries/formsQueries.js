// 🧠 formsQueries.js
// This file will have all CRUD queries for form data (insert, update, delete, select).
// 🧠 formsQueries.js
// We’ll put CRUD (Create, Read, Update, Delete) queries here later.

//export const getAllForms = `SELECT * FROM forms;`;


// src/database/queries/formsQueries.js

export const insertForm = `
  INSERT INTO forms (name, fields)
  VALUES (?, ?);
`;

export const getAllForms = `
  SELECT * FROM forms;
`;
