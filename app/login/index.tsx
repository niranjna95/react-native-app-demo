import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import { Link } from "expo-router";
import getEnvVars from "@/config/config";
import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { FontAwesome6 } from "@expo/vector-icons";
import Login from "@/components/feature/login";
import Colors from "@/constants/Colors";
const LoginPage = () => {
  const { LOGO_PATH } = getEnvVars();

  return (
    <>
      {/* <StatusBar translucent style="dark" />
      <LinearGradient colors={["#ffffff", "#eaf6fd"]} style={styles.gradient}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.container}
        >
          <View style={styles.logoContainer}>
            <Link href="/">
              <Image
                source={{ uri: `${LOGO_PATH}/icon.png` }}
                style={styles.logo}
              />
            </Link>
          </View>
          <Login />
          <View style={styles.registerBlock}>
            <Text>
              Don't have account!{" "}
              <Link href="/register" style={styles.linkText}>
                <FontAwesome6 name="user-plus" solid={false} color="#0965ac" />
                <Text>Register</Text>
              </Link>
            </Text>
          </View>
        </KeyboardAvoidingView>
      </LinearGradient> */}

      <SafeAreaView style={styles.mainContainer}>
        <View style={styles.container}>
          <Text style={styles.createAccountText}>Hay Welcome Back !!</Text>
          <Text style={styles.connectWithText}>
            Please enter the details below to continue!
          </Text>
          <Login />
        </View>
      </SafeAreaView>
    </>
  );
};

export default LoginPage;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.white,
    //marginVertical: 40,
  },
  container: {
    flex: 1,
    marginHorizontal: 22,
    marginVertical: 80,
  },
  createAccountText: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.black,
  },
  connectWithText: {
    fontSize: 16,
    color: Colors.black,
    marginVertical: 5,
  },
});
