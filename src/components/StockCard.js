import React from 'react';
import { View, Text } from 'react-native';

export default function StockCard({ item }) {
  return (
    <View style={{padding:12,margin:8,backgroundColor:'#fff',borderRadius:8}}>
      <Text style={{fontWeight:'600'}}>{item.name}</Text>
      <Text>Qty: {item.quantity}</Text>
    </View>
  );
}
