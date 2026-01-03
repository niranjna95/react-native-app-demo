import { AuthContext } from "@/context/auth-provider";
import { UserDto } from "@/dtos/user.dto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useContext, useEffect, useState } from "react";
import { useGetCurrentUser } from "./service-hook/user.service.hook";

function useAuthentication() {
  const authContext = useContext(AuthContext);
  const [isTryingLoading, setIsTryingLoading] = useState<boolean>(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<UserDto | undefined | null>();
  //const currentUserFromDb = useGetCurrentUser(false); //uncomment this code if you want to fetch current user details from DATABASE

  useEffect(() => {
    (async () => {
      setIsTryingLoading(true);
      const storedToken = await AsyncStorage.getItem("token");
      if (storedToken) {
        authContext.authenticate(storedToken);
      }
      setTimeout(() => {
        setIsTryingLoading(false);
      }, 2000);
    })();
  }, []);

  useEffect(() => {
    setIsAuthenticated(authContext.isAuthenticated);

    (async () => {
      const user = await authContext.decodeJwt();
      setCurrentUser(user);
    })();

    // if (authContext.isAuthenticated) {
    //   currentUserFromDb.refetch();
    // }
  }, [authContext.isAuthenticated]);

  // useEffect(() => {
  //   if (
  //     currentUserFromDb?.status === "success" &&
  //     currentUserFromDb?.data?.data?.data
  //   ) {
  //   }
  // }, [currentUserFromDb?.status, currentUserFromDb?.data?.data]);

  return { isTryingLoading, isAuthenticated, currentUser };
}

export default useAuthentication;
