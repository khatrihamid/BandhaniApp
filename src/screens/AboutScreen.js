// 🧠 AboutScreen.js
// Shows info about app or developer.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>📊 About US</Text>
      <Text >Hi, This is Hamid Khatri.
            I have develped this app to simplify my life and other peoples,s Life
             by creating specific need app.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 22, fontWeight: '600' },
});
