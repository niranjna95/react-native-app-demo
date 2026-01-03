import React from "react";
import { StatusBar } from "expo-status-bar";
import { Stack } from "expo-router";
import useAuthentication from "@/hooks/authentication.hook";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "@/constants/Colors";
export default function Root() {
  return (
    <>
      <StatusBar translucent style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="(drawer)"
          options={{ title: "Home", headerShown: false }}
        />
        <Stack.Screen name="+not-found" />
      </Stack>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  loader: {
    transform: [{ scale: 2 }], // Adjust the scale value to make the loader larger
  },
});
