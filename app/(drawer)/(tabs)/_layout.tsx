import Colors from "@/constants/Colors";
import { AuthContext } from "@/context/auth-provider";
import useAuthentication from "@/hooks/authentication.hook";
import { useLogout } from "@/hooks/service-hook/account.service.hook";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";
import { Tabs, useRouter } from "expo-router";
import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, TouchableOpacity } from "react-native";
import { string } from "yup";

function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>["name"];
  color: string;
}) {
  return <FontAwesome size={28} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
  const router = useRouter();
  const authContext = useContext(AuthContext);
  const { isTryingLoading, isAuthenticated } = useAuthentication();
  const [isLoading, setIsLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const logout = useLogout();

  useEffect(() => {
    if (!isTryingLoading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isTryingLoading, isAuthenticated, router]);

  return (
    <Tabs
    // screenOptions={{
    //   headerRight: () => (
    //     <TouchableOpacity
    //       onPress={handleSubmit(makeLogout)}
    //       style={{ marginRight: 10 }}
    //     >
    //       <FontAwesome name="sign-out" size={24} color={Colors.black} />
    //     </TouchableOpacity>
    //   ),
    // }}
    >
      <Tabs.Screen
        name="check-availability"
        options={{
          title: "Availability",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="event-available" size={30} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="booking"
        options={{
          title: "New Booking",
          tabBarIcon: ({ color }) => (
            <TabBarIcon name="calendar" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
