import React, { useContext, useEffect, useState } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";
import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { router, usePathname, useRouter } from "expo-router";
import { Text, View, StyleSheet, Image, ActivityIndicator } from "react-native";
import Colors from "@/constants/Colors";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthContext } from "@/context/auth-provider";
import useAuthentication from "@/hooks/authentication.hook";
import { useLogout } from "@/hooks/service-hook/account.service.hook";
import NewCustomButton from "@/components/button/new-custome-button";
import { LinearGradient } from "expo-linear-gradient";

import { DrawerContentComponentProps } from "@react-navigation/drawer";

const CustomDrawerContent = (props: DrawerContentComponentProps) => {
  const pathName = usePathname();
  const [fullName, setFullName] = useState<string | null>(null);
  const router = useRouter();
  const authContext = useContext(AuthContext);
  const { isTryingLoading, isAuthenticated } = useAuthentication();
  const logout = useLogout();

  useEffect(() => {
    const fetchFullName = async () => {
      const name = await AsyncStorage.getItem("fullName");
      setFullName(name);
    };
    fetchFullName();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{ flex: 1, justifyContent: "space-between" }}
      >
        <View>
          <View style={styles.userInfoWrapper}>
            <Image source={require("../../assets/image/profile.png")} />
            <View style={styles.userDetailsWrapper}>
              <Text style={styles.hiMessage}>Hi</Text>
              <Text style={styles.userName}>{fullName}</Text>
            </View>
          </View>
          <DrawerItem
            icon={() => (
              <MaterialIcons name="home" size={24} color={Colors.black} />
            )}
            label="Home"
            labelStyle={styles.navItemLabel}
            onPress={() => router.navigate("/(drawer)")}
          />
          <DrawerItem
            icon={() => (
              <MaterialIcons
                name="event-available"
                size={24}
                color={Colors.black}
              />
            )}
            label="Availability"
            labelStyle={styles.navItemLabel}
            onPress={() => router.navigate("/check-availability")}
          />
          <DrawerItem
            icon={() => (
              <Feather name="calendar" size={24} color={Colors.black} />
            )}
            label="New Booking"
            labelStyle={styles.navItemLabel}
            onPress={() => router.navigate("/(drawer)/(tabs)/booking")}
          />
          <DrawerItem
            icon={() => <Feather name="list" size={24} color={Colors.black} />}
            label="All Bookings"
            labelStyle={styles.navItemLabel}
            onPress={() => router.navigate("/(drawer)/allbooking")}
          />
          <DrawerItem
            icon={() => <Feather name="user" size={24} color={Colors.black} />}
            label="Profile"
            labelStyle={styles.navItemLabel}
            onPress={() => router.navigate("/(drawer)/profile")}
          />
        </View>
      </DrawerContentScrollView>
      <View style={styles.logoutContainer}>
        {isAuthenticated && (
          <NewCustomButton
            iconName="right-to-bracket"
            iconType="FontAwesome6"
            label="Logout"
            onPress={async () => {
              await authContext.logout();
              router.replace("/login");
            }}
            isActive={false}
            variant="submit"
          />
        )}
      </View>
    </View>
  );
};

export default function DrawerLayout() {
  const { isTryingLoading, isAuthenticated } = useAuthentication();
  const router = useRouter();
  useEffect(() => {
    if (!isTryingLoading) {
      if (isAuthenticated) {
        router.replace("/(drawer)");
      } else {
        router.replace("/login");
      }
    }
  }, [isTryingLoading, isAuthenticated]);

  if (isTryingLoading) {
    return (
      <LinearGradient
        colors={[Colors.primary, Colors.secondary]}
        style={styles.container}
      >
        <View style={styles.loaderWrapper}>
          <ActivityIndicator size="large" color={Colors.white} />
        </View>
      </LinearGradient>
    );
  }
  if (!isAuthenticated) return null;
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Drawer.Screen
        name="allbooking"
        options={{ headerShown: true, title: "Bookings" }}
      />
      <Drawer.Screen
        name="profile"
        options={{ headerShown: true, title: "Profile" }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  navItemLabel: { fontSize: 16, color: Colors.black },
  userInfoWrapper: {
    flexDirection: "row",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.grey,
  },
  userDetailsWrapper: { marginLeft: 10, marginTop: 10 },
  hiMessage: { fontSize: 16, color: Colors.black, fontWeight: "bold" },
  userName: { fontSize: 16, color: Colors.black, fontStyle: "italic" },
  logoutContainer: {
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.grey,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  loaderWrapper: { flex: 1, justifyContent: "center", alignItems: "center" },
});
