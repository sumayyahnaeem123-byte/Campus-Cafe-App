import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function MenuCard({ name, price, details, onPress }: any) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>{price}</Text>
      <Text style={styles.details}>{details ? details : "No details yet"}</Text>
    </TouchableOpacity>
  );
}

// Using StyleSheet.create as requested
const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    margin: 10,
    borderRadius: 5,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 16,
    marginVertical: 4,
  },
  details: {
    fontSize: 14,
    color: '#666',
  }
});