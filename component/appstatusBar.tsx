import { Ionicons } from '@expo/vector-icons'; // Expo vector icons
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const AppStatusBar = () => {
  return (
    <View style={styles.statusBar}>
      {/* Left: Home icon */}
      <TouchableOpacity>
        <Ionicons name="home-outline" size={24} color="white" />
      </TouchableOpacity>

      {/* Center: Title */}
      <Text style={styles.title}>My App</Text>

      {/* Right: Profile/User icon */}
      <TouchableOpacity>
        <Ionicons name="person-outline" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default AppStatusBar;

const styles = StyleSheet.create({
  statusBar: {
    height: 60,
    backgroundColor: '#000',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // home icon left, title center, user icon right
    paddingHorizontal: 15,
    paddingTop: 15, // for safe area / notch
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
