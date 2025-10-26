// 🧠 HomeScreen.js
// This is the first screen user sees.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>👋 Welcome to My App!</Text>
      <Text style={styles.textSmall}>Open drawer to see forms.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 20, fontWeight: '600' },
  textSmall: { fontSize: 14, color: 'gray', marginTop: 5 },
});

export default HomeScreen;
