import { container } from "@/config/ioc";
import { IOCTYPES } from "@/config/types";
import { UserDto } from "@/dtos/user.dto";
import IUnitOfService from "@/services/interfaces/iunitof.service";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { string } from "yup";

export default function ProfileScreen() {
  const [user, setUser] = useState<UserDto | null>(null);
  const unitOfService = container.get<IUnitOfService>(IOCTYPES.IUnitOfService);
  const getUserByUserId = async () => {
    var userId = await AsyncStorage.getItem("userId");

    if (userId) {
      const response = await unitOfService.UserService.getById(userId);
      if (response.status === 200 && response.data?.data) {
        setUser(response.data?.data);
      }
    } else {
      console.error("User ID is null");
    }
  };

  useEffect(() => {
    getUserByUserId();
  }, []); // Empty dependency array to call fetchFullName only once

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* <Text style={styles.title}>Basic Details</Text> */}
        {/* <Image
          style={styles.profileImage}
          source={{ uri: "https://via.placeholder.com/150" }}
        /> */}
        <Text style={styles.name}>{user?.fullName}</Text>
        {/* <Text style={styles.role}>Software Engineer</Text> */}
        <View style={styles.infoContainer}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{user?.email}</Text>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.label}>Phone:</Text>
          <Text style={styles.value}>{user?.phoneNumber}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // alignItems: "center",
    /// justifyContent: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    //marginBottom: 20,
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    width: "100%",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  role: {
    fontSize: 16,
    color: "#777",
    marginBottom: 15,
  },
  infoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#555",
  },
  value: {
    fontSize: 16,
    color: "#333",
  },
});
