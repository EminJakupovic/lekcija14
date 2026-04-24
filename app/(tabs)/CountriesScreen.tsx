import React, { useEffect, useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    View
} from 'react-native';

import data from '../../data/countries.json';

export type Country = {
    id: number;
    name: string;
    country: string;
    description: string;
};
export default function CountriesScreen() {
    const [countries, setCountries] = useState<Country[]>([]);

    useEffect(() => {
        setCountries(data);
    }, []);

const renderItem = ({ item }: { item: Country }) => (
    <View style={styles.card}>
        <Text style={styles.title}>{item.name}</Text>
        <Text>Country: {item.country}</Text>
        <Text>{item.description}</Text>
    </View>
);

return (
    <View style={styles.container}>
    <Text style={styles.header}>Countries Screen</Text>

<FlatList
    data={countries}
    keyExtractor={(item) => item.id.toString()}
    renderItem={renderItem}
/>
    </View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },

  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10
  },

  card: {
    backgroundColor: '#eee',
    padding: 10,
    marginVertical: 5,
    borderRadius: 8
  },

  title: {
    fontSize: 16,
    fontWeight: 'bold'
  }
}); 