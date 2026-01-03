import React, { ReactNode, createContext, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserDto } from "@/dtos/user.dto";
import { jwtDecode } from "jwt-decode";
import { LoginDto } from "@/dtos/login.dto";

interface AuthContextProps {
  token: string | undefined | null;
  isAuthenticated: boolean;
  authenticate: (token: string) => Promise<string | null | undefined>;
  logout: () => Promise<boolean | null | undefined>;
  decodeJwt: () => Promise<UserDto | null | undefined>;
}

export const AuthContext = createContext<AuthContextProps>({
  token: null,
  isAuthenticated: false,
  authenticate: (token: string) => Promise.resolve(null),
  logout: () => Promise.resolve(null),
  decodeJwt: () => Promise.resolve(null),
});

interface AuthContextProviderProps {
  children: ReactNode;
}
const AuthContextProvider: React.FC<AuthContextProviderProps> = ({
  children,
}) => {
  const [authToken, setAuthToken] = useState<string | undefined | null>();

  const authenticate = async (token: string) => {
    setAuthToken(token);
    await AsyncStorage.setItem("token", token);
    const decodedToken = jwtDecode<UserDto>(token);
    if (decodedToken) {
      await AsyncStorage.setItem("userId", decodedToken.Id);
      await AsyncStorage.setItem("emailId", decodedToken.Email);
      await AsyncStorage.setItem("fullName", decodedToken.FullName);
    }
    return "";
  };

  async function logout() {
    try {
      setAuthToken(null);
      await AsyncStorage.removeItem("token");
      await AsyncStorage.removeItem("userId");
      await AsyncStorage.removeItem("emailId");
      await AsyncStorage.removeItem("fullName");
      return true;
    } catch {
      return false;
    }
  }

  async function decodeJwt() {
    const token = await AsyncStorage.getItem("token");
    if (token) {
      try {
        const decodedToken = jwtDecode<UserDto>(token);
        return decodedToken;
      } catch (error) {
        return null;
      }
    }
  }

  const value: AuthContextProps = {
    token: authToken,
    isAuthenticated: !!authToken,
    authenticate: authenticate,
    logout: logout,
    decodeJwt: decodeJwt,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContextProvider;
