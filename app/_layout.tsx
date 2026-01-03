import "reflect-metadata";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import Root from "../components/root";
import { useContext, useEffect } from "react";
import React from "react";
import { Provider } from "inversify-react";
import { container } from "@/config/ioc";
import ReactQueryProvider from "@/context/react-query-provider";
import ReduxStoreProvider from "@/context/redux-store-provider";
import AuthContextProvider, { AuthContext } from "@/context/auth-provider";
import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { useRouter } from "expo-router";
import useAuthentication from "@/hooks/authentication.hook";

SplashScreen.preventAutoHideAsync();
export default function RootLayout() {
  const [loaded, error] = useFonts({
    PoppinsRegular: require("../assets/fonts/Poppins-Regular.ttf"),
    PoppinsItalic: require("../assets/fonts/Poppins-Italic.ttf"),
    PoppinsBold: require("../assets/fonts/Poppins-Bold.ttf"),
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null; // Show a loading screen until fonts are loaded
  }
  return <RootLayoutNav />;
}

function RootLayoutNav() {
  return (
    <Provider key={container.id} container={container}>
      <ReactQueryProvider>
        <ReduxStoreProvider>
          <AuthContextProvider>
            <ThemeProvider value={DefaultTheme}>
              <Root />
            </ThemeProvider>
          </AuthContextProvider>
        </ReduxStoreProvider>
      </ReactQueryProvider>
    </Provider>
  );
}
