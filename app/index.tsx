import React from "react";
import { StyleSheet, Text, View } from "react-native";
const Index = () => {
  return (
    <View style={styles.container}>
      {/* Header Text */}
      <Text style={styles.headerText}>Asiri Madhuranga</Text>
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,                  // fill the screen
    justifyContent: "flex-start", // align items at top
    alignItems: "center",         // center horizontally
    paddingTop: 50,           // space from the top (adjust as needed)
    backgroundColor: "#fff",  // optional: background color
  },
  headerText: {
    color: "red",             // red text
    fontSize: 24,             // bigger font size for header
    fontWeight: "bold",       // bold text
  },
});