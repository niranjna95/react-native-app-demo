import { ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "@/constants/Colors";
import Register from "@/components/feature/register";

type Props = {};

const RegisterScreen = (props: Props) => {
  return (
    <SafeAreaView style={styles.mainContainer}>
      <ScrollView>
        <View style={styles.container}>
          <Text style={styles.createAccountText}>Create Account</Text>
          <Text style={styles.connectWithText}>
            Connect with your dashbard!
          </Text>
          <Register />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  container: {
    flex: 1,
    marginHorizontal: 22,
  },
  createAccountText: {
    fontSize: 20,
    fontWeight: "bold",

    color: Colors.black,
  },
  connectWithText: {
    fontSize: 16,
    color: Colors.black,
    // marginVertical: 12,
  },
});
