import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

interface Product {
  id: string;
  nome: string;
  preco: number;
}

export function HomeScreen() {
  const products: Product[] = [
    { id: 'ps5-slim', nome: 'PlayStation 5 Slim', preco: 3899 },
    { id: 'iphone-15', nome: 'iPhone 15 128 GB', preco: 5499 },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>EncontraLar</Text>
      <Text style={styles.subtitle}>Encontre o que procura</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Text style={styles.productName}>{item.nome}</Text>
            <Text style={styles.productPrice}>R$ {item.preco}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#FBF8F2' },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#5E5566', marginBottom: 24 },
  card: { padding: 16, backgroundColor: '#FFFFFF', borderRadius: 16, marginBottom: 12 },
  productName: { fontSize: 18, fontWeight: '600', marginBottom: 4 },
  productPrice: { fontSize: 16, color: '#5E5566' },
});
