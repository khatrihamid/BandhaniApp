// 🧠 CustomButton.js
// A reusable button component used across the app.
// Example: "Save", "Submit", "Cancel" etc.
// 🧠 CustomButton.js
// A small button that won’t break anything.

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const CustomButton = ({ title = 'Click Me', onPress = () => {} }) => {
  return (
    <TouchableOpacity style={styles.btn} onPress={onPress}>
      <Text style={styles.txt}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: { backgroundColor: '#2196f3', padding: 10, borderRadius: 6, margin: 5 },
  txt: { color: '#fff', textAlign: 'center', fontWeight: '600' },
});

export default CustomButton;
