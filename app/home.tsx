import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

const Home = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.text}>Home</Text>
    </ScrollView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101010', // dark background
  },
  text: {
    color: '#fff', // make text visible on dark background
    fontSize: 20,
    textAlign: 'center',
    marginTop: 20,
  },
});
