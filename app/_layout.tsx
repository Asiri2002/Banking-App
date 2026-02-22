import { Ionicons } from '@expo/vector-icons';
import { Link, Slot } from "expo-router";
import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

const Layout = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Slot />

      {/* Custom Bottom Status Bar with Icons */}
      <View style={styles.bottomStatusBar}>
        {/* Home Icon */}
        <Link href="/home" style={styles.iconButton}>
          <Ionicons name="home-outline" size={28} color="white" />
          <Text style={styles.iconText}>Home</Text>
        </Link>

        {/* Profile Icon */}
        <Link href="/profile" style={styles.iconButton}>
          <Ionicons name="person-outline" size={28} color="white" />
          <Text style={styles.iconText}>Profile</Text>
        </Link>

        {/* User Icon */}
        <Link href="/user" style={styles.iconButton}>
          <Ionicons name="person-circle-outline" size={28} color="white" />
          <Text style={styles.iconText}>User</Text>
        </Link>
      </View>
    </SafeAreaView>
  );
};

export default Layout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  bottomStatusBar: {
    height: 80,
    backgroundColor: "#000",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  iconButton: {
    justifyContent: "center",
    alignItems: "center",
  },
  iconText: {
    color: "#fff",
    fontSize: 12,
    marginTop: 2,
  },
});
