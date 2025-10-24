import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PartyScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>🎉 Party Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 22, fontWeight: '600' },
});
