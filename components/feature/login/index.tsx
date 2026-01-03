import getEnvVars from "@/config/config";
import Colors from "@/constants/Colors";
import { AuthContext } from "@/context/auth-provider";
import { useLogin } from "@/hooks/service-hook/account.service.hook";
import { Link, useRouter } from "expo-router";
import React, { useContext, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  Pressable,
  TouchableOpacity,
} from "react-native";
import { Controller, useForm } from "react-hook-form";
import LoginModel from "@/models/login.model";
import { yupResolver } from "@hookform/resolvers/yup";
import loginSchema from "@/schema/login.schema";
import axios from "axios";
import ErrorText from "../../../ui/error-text"; // Adjust the import path as necessary
import PasswordInput from "@/components/password-input";
import CustomButton from "@/button/button";
import CustomModal from "@/components/modal/modal";
import Button from "@/components/button";
import CheckBox from "expo-checkbox";
import { Ionicons } from "@expo/vector-icons";

export default function Login() {
  const router = useRouter();
  const authContext = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const login = useLogin();
  const envVars = getEnvVars();
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LoginModel>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const makeLogin = async (modal: LoginModel) => {
    setIsLoading(true);
    try {
      //router.navigate("/(drawer)/(tabs)");
      const response = await login.mutateAsync(modal);
      setIsLoading(false);
      if (
        response &&
        response.status === 200 &&
        response.data?.data &&
        response.data.data?.token
      ) {
        await authContext.authenticate(response.data.data?.token);
        router.navigate("/(drawer)");
      } else {
        setAlertMessage("Invalid username or password");
        setModalVisible(true);
      }
    } catch (error) {
      setIsLoading(false);
      if (axios.isAxiosError(error)) {
        setAlertMessage("Invalid username or password");
      } else {
        setAlertMessage("Some error occured" + error);
      }
      setModalVisible(true);
    }
  };

  return (
    <>
      <View style={styles.container}>
        <Text style={styles.labelText}>Email Address</Text>
        <View style={styles.wrapper}>
          <Controller
            control={control}
            name="email"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                placeholder="Username*"
                placeholderTextColor={Colors.black}
                style={{ width: "100%" }}
                keyboardType="email-address"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value || ""}
              />
            )}
          />
        </View>
        {errors && errors.email && errors.email.message && (
          <ErrorText text={errors.email.message} />
        )}
      </View>

      <View style={styles.container}>
        <Text style={styles.labelText}>Password</Text>
        <View style={styles.wrapper}>
          <Controller
            control={control}
            name="password"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextInput
                  placeholder="Password*"
                  placeholderTextColor={Colors.black}
                  style={{ width: "100%" }}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value || ""}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity
                  style={styles.registerButton}
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Ionicons
                    name={showPassword ? "eye-off" : "eye"}
                    size={24}
                    color={Colors.black}
                  />
                </TouchableOpacity>
              </>
            )}
          />
        </View>
        {errors && errors.password && errors.password.message && (
          <ErrorText text={errors.password.message} />
        )}
      </View>

      <View style={styles.checkBoxContainer}>
        <CheckBox
          style={{ marginRight: 8 }}
          value={isChecked}
          onValueChange={setIsChecked}
          color={isChecked ? Colors.primary : undefined}
        />
        <Text>Remember Me</Text>
      </View>
      <CustomButton
        onPress={handleSubmit(makeLogin)}
        title="Login"
        icon="right-to-bracket"
        variant="secondary"
        isLoading={isLoading}
        loadingText="Please wait..."
      />

      {/* <View style={styles.alreadyAccountText}>
        <Text style={{ fontSize: 16, color: Colors.black }}>
          Dot't have an account ?
        </Text>
        <Pressable onPress={() => router.push("/register")}>
          <Text style={styles.registerText}>Register</Text>
        </Pressable>
      </View> */}

      <CustomModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        title="Information"
        message={alertMessage}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  wrapper: {
    width: "100%",
    height: 48,
    borderColor: Colors.black,
    borderWidth: 1,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    paddingLeft: 22,
  },
  wrapperMobileNumber: {
    width: "100%",
    height: 48,
    borderColor: Colors.black,
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: 22,
  },
  labelText: {
    fontSize: 16,
    fontWeight: "400",
    marginVertical: 8,
  },
  registerButton: {
    position: "absolute",
    right: 12,
  },
  checkBoxContainer: {
    flexDirection: "row",
    marginVertical: 6,
  },
  registerText: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: "bold",
    marginLeft: 6,
  },
  alreadyAccountText: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 22,
  },
});
