import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function ProductScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Produto</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#FBF8F2' },
  title: { fontSize: 32, fontWeight: 'bold' },
});
