import React, { useState } from 'react';
import { View, Text, FlatList, Button, SafeAreaView, StyleSheet } from 'react-native';
import MenuCard from '../components/MenuCard';

export default function App() {
  const menuItems = [
    { id: '1', name: 'Espresso', price: 'Rs. 150', details: 'Strong coffee' },
    { id: '2', name: 'Cappuccino', price: 'Rs. 220', details: 'Milk foam' },
    { id: '3', name: 'Panini', price: 'Rs. 450', details: '' }, 
    { id: '4', name: 'Croissant', price: 'Rs. 180', details: '' }, 
    { id: '5', name: 'Iced Latte', price: 'Rs. 250', details: 'Cold coffee' },
  ];

  const [itemCount, setItemCount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  // Function starts with 'handle' as required
  const handleAddItem = (priceString: string) => {
    const numericPrice = parseInt(priceString.replace(/[^0-9]/g, ''), 10);
    setItemCount(itemCount + 1);
    setTotalPrice(totalPrice + numericPrice);
  };

  // Function starts with 'handle' as required
  const handleClear = () => {
    setItemCount(0);
    setTotalPrice(0);
  };

  return (
    <SafeAreaView style={styles.container}> 
      
      <View style={styles.header}>
        <Text style={styles.title}>Campus Cafe</Text>
        {/* Q1: Show length of array */}
        <Text>{menuItems.length} items on the menu</Text>
      </View>

      <View style={styles.listContainer}>
        {/* Q1: FlatList */}
        <FlatList
          data={menuItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MenuCard
              name={item.name}
              price={item.price}
              details={item.details}
              onPress={() => handleAddItem(item.price)} // Q3: onPress passed
            />
          )}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.totalText}>Items: {itemCount}</Text>
        <Text style={styles.totalText}>Total: Rs. {totalPrice}</Text>
        <View style={styles.buttonContainer}>
           <Button title="Clear Order" onPress={handleClear} /> 
        </View>
      </View>

    </SafeAreaView>
  );
}

// Using StyleSheet.create as requested
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  listContainer: {
    flex: 1,
  },
  footer: {
    borderTopWidth: 1,
    padding: 20,
  },
  totalText: {
    fontSize: 18,
  },
  buttonContainer: {
    marginTop: 10,
  }
});