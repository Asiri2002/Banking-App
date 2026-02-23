import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const Home = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.text}>Account Card</Text>
      </View>
    </ScrollView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101010',
  },
  card: {
    backgroundColor: 'orange',   // orange rectangle
    width: '90%',                 // stretch across screen
    height: 300,                  // large block height
    borderRadius: 12,
    alignSelf: 'center',          // center horizontally
    marginTop: 20,
    padding: 12,
    justifyContent: 'flex-start', // text top
    alignItems: 'flex-start',     // text left
  },
  text: {
    color: '#000',
    fontSize: 14,                 // small text like image
    fontWeight: 'bold',
  },
});