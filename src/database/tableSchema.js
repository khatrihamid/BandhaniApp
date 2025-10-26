// src/db/tableSchema.js
// 🧠 This file defines the structure (fields) for each table.
// Each table has an array of field objects (name, label, type).

export const tableSchemas = {
  // 👇 Example table: "Customers"
  Customers: [
    { name: "id", label: "ID", type: "number", editable: false },
    { name: "name", label: "Customer Name", type: "text" },
    { name: "email", label: "Email", type: "text" },
    { name: "phone", label: "Phone Number", type: "text" },
  ],

  // 👇 You can add more tables here later
  Orders: [
    { name: "order_id", label: "Order ID", type: "number", editable: false },
    { name: "customer_id", label: "Customer ID", type: "number" },
    { name: "amount", label: "Amount", type: "number" },
  ],
};
export default tableSchemas;