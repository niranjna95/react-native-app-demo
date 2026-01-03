import BookingForm from "@/components/booking-form";
import Colors from "@/constants/Colors";
import React from "react";
import { Text, View, StyleSheet, SafeAreaView, ScrollView } from "react-native";

export default function BookingScreen() {
  return (
    <>
      <SafeAreaView style={styles.mainContainer}>
        <ScrollView>
          <View style={styles.container}>
            {/* <Text style={styles.connectWithText}>
              Please fill in the booking details
            </Text> */}
            <BookingForm />
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.white,

    //marginVertical: 40,
  },
  container: {
    //flex: 1,
    marginHorizontal: 22,

    // marginVertical: 40,
  },
  createAccountText: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.black,
    marginVertical: 10,
  },
  connectWithText: {
    fontSize: 14,
    color: Colors.black,
    marginVertical: 5,
    fontWeight: "bold",
  },
});
