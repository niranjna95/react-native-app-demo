import Calendars from "@/components/calendar";
import Colors from "@/constants/Colors";
import React from "react";
import { Text, View, StyleSheet, SafeAreaView } from "react-native";

export default function ChecKAvailabilityScreen() {
  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.container}>
        <Text style={styles.createAccountText}>Check Hall Availability</Text>
        <Text style={styles.connectWithText}>
          Select the date you want to check if the hall is available
        </Text>
        <Calendars />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.white,
    //marginVertical: 40,
  },
  container: {
    flex: 1,
    marginHorizontal: 22,
    marginVertical: 40,
  },
  createAccountText: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.black,
  },
  connectWithText: {
    fontSize: 12,
    color: Colors.black,
    marginVertical: 5,
  },
});
