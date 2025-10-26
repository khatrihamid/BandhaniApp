// 🧠 formSchema.js
// This describes structure of each form (which fields, their type, label, validation).
// Later you can load this dynamically from DB.
// src/screens/FormScreen.js
// 📱 This screen shows the dynamic form for the selected table

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useRoute } from "@react-navigation/native";
import DynamicForm from "../components/DynamicForm";
import { tableSchemas } from "../database/tableSchema";

const FormScreen = () => {
  // 🚪 Get the table name passed from the drawer navigation
  const route = useRoute();
  const { tableName } = route.params;

  // 📄 Find the matching schema
  const formSchema = tableSchemas[tableName];

  // 🛑 If no schema found (typo or missing entry)
  if (!formSchema) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>No schema found for {tableName}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{tableName} Form</Text>
      {/* 📋 Show dynamic form */}
      <DynamicForm tableName={tableName} fields={formSchema} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  errorText: { fontSize: 16, color: "red" },
});

export default FormScreen;
