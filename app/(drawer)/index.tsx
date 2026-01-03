import Button from "@/components/button";
import getEnvVars from "@/config/config";
import Colors from "@/constants/Colors";
import { AuthContext } from "@/context/auth-provider";
import useAuthentication from "@/hooks/authentication.hook";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Href, Link, usePathname, useRouter } from "expo-router";
import React, { useContext, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const authContext = useContext(AuthContext);
  return (
    <>
      <LinearGradient
        colors={[Colors.primary, Colors.secondary]}
        style={styles.container}
      >
        <Text style={styles.title}>Welcome to Happy Ustav Palace</Text>
        <Text style={styles.subtitle}>Book your stay with us</Text>

        <View style={styles.cardContainer}>
          {/* Check Hall Availability */}
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push("/(drawer)/(tabs)/check-availability")}
          >
            <Ionicons name="calendar-outline" size={30} color="#6A11CB" />
            <Text style={styles.cardTitle}>Check Hall Availability</Text>
          </TouchableOpacity>

          {/* New Booking */}
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push("/(drawer)/(tabs)/booking")}
          >
            <Ionicons name="add-circle-outline" size={30} color="#6A11CB" />
            <Text style={styles.cardTitle}>New Booking</Text>
          </TouchableOpacity>

          {/* All Bookings */}
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push("/(drawer)/allbooking")}
          >
            <Ionicons name="list-outline" size={30} color="#6A11CB" />
            <Text style={styles.cardTitle}>All Bookings</Text>
          </TouchableOpacity>

          {/* Logout */}
          <TouchableOpacity
            style={[styles.card, styles.logoutCard]}
            onPress={async () => {
              await authContext.logout();
              router.replace("/login");
            }}
          >
            <Ionicons name="log-out-outline" size={30} color="#D9534F" />
            <Text style={[styles.cardTitle, { color: "#D9534F" }]}>Logout</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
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
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#ddd",
    marginVertical: 10,
    textAlign: "center",
  },
  cardContainer: {
    marginTop: 30,
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
  },
  logoutCard: {
    backgroundColor: "#fff5f5",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 5,
    color: "#333",
  },
});
