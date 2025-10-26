// 🧠 DynamicFormScreen.js
// When user selects a form from drawer, this screen opens.
// It loads form schema and renders it dynamically using FormRenderer.
// src/screens/DynamicFormScreen.js
// src/components/DynamicForm.js
// 🧩 This creates a dynamic form based on the schema passed from FormScreen

import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from "react-native";
const DynamicForm = ({ tableName, fields }) => {
  // 🧠 Create a state to store form values
  const [formData, setFormData] = useState({});

  // 📥 Handle typing in input fields
  const handleChange = (fieldName, value) => {
    setFormData({ ...formData, [fieldName]: value });
  };

  // 📤 When pressing Save (for now, just log it)
  const handleSave = () => {
    console.log(`Saving to ${tableName}:`, formData);
    alert("Form data logged to console 😄");
  };

  return (
    <ScrollView style={styles.container}>
      {fields.map((field, index) => (
        <View key={index} style={styles.inputContainer}>
          <Text style={styles.label}>{field.label}</Text>
          <TextInput
            style={styles.input}
            placeholder={`Enter ${field.label}`}
            editable={field.editable !== false} // disable ID fields
            keyboardType={field.type === "number" ? "numeric" : "default"}
            onChangeText={(value) => handleChange(field.name, value)}
          />
        </View>
      ))}

      <Button title="Save" onPress={handleSave} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  inputContainer: { marginBottom: 15 },
  label: { fontSize: 16, fontWeight: "500", marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
});

export default DynamicForm;
