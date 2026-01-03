import Colors from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Pressable,
} from "react-native";
import CheckBox from "expo-checkbox";
import Button from "@/components/button";
import { router, useRouter } from "expo-router";
import CustomButton from "@/button/button";
import CustomModal from "@/components/modal/modal";
import { Controller, useForm } from "react-hook-form";
import axios from "axios";
import { AuthContext } from "@/context/auth-provider";
import { useLogin } from "@/hooks/service-hook/account.service.hook";
import getEnvVars from "@/config/config";
import { RegisterModel } from "@/models/register.model";
import { yupResolver } from "@hookform/resolvers/yup";
import RegisterSchema from "@/schema/register.schema";
import ErrorText from "@/ui/error-text";
import { container } from "@/config/ioc";
import IUnitOfService from "@/services/interfaces/iunitof.service";
import { IOCTYPES } from "@/config/types";
export default function Register() {
  const unitOfService = container.get<IUnitOfService>(IOCTYPES.IUnitOfService);
  const router = useRouter();
  const authContext = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [isUsernameValid, setIsUsernameValid] = useState(true);
  const login = useLogin();
  const envVars = getEnvVars();
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterModel>({
    resolver: yupResolver(RegisterSchema),
    defaultValues: {
      email: "",
      password: "",
      fullName: "",
      phoneNumber: "",
      confirmPassword: "",
      parentUserId: "",
      roleName: "User",
      profilePicture: "",
    },
  });

  const makeRegister = async (modal: RegisterModel) => {
    setIsLoading(true);
    var isUser = await validateUsername(modal.email);
    if (isUser) {
      setAlertMessage("Username already exists.");
      setModalVisible(true);
      setIsLoading(false);
      return;
    }
    try {
      //router.navigate("/(drawer)/(tabs)");
      const response = await unitOfService.AccountService.register(modal);
      setIsLoading(false);
      if (response && response.status === 201 && response.data?.data) {
        router.navigate("/login");
      } else {
        setIsLoading(false);
        setAlertMessage("IAn unexpected error occurred.");
        setModalVisible(true);
      }
    } catch (error) {
      setIsLoading(false);
      if (axios.isAxiosError(error)) {
        setAlertMessage("Failed to submit data. Please try again." + error);
      } else {
        setAlertMessage("Some error occured" + error);
      }
      setModalVisible(true);
    }
  };
  const validateUsername = async (username: string) => {
    try {
      const response = await unitOfService.UserService.validateUser(username);
      if (response && response.status === 200 && response.data?.data) {
        setIsUsernameValid(false);
        return true;
      } else {
        setIsUsernameValid(true);
        return false;
      }
    } catch (error) {
      setIsUsernameValid(true);
      return false;
    }
  };

  return (
    <>
      <View>
        <Text style={styles.labelText}>Full Name*</Text>
        <View style={styles.wrapper}>
          <Controller
            control={control}
            name="fullName"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                placeholder="Full Name*"
                placeholderTextColor={Colors.black}
                style={{ width: "100%" }}
                keyboardType="default"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value || ""}
              />
            )}
          />
        </View>
        {errors && errors.fullName && errors.fullName.message && (
          <ErrorText text={errors.fullName.message} />
        )}
      </View>
      <View>
        <Text style={styles.labelText}>Email*</Text>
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
                onChangeText={(text) => {
                  onChange(text);
                  validateUsername(text);
                }}
                onBlur={onBlur}
                value={value || ""}
              />
            )}
          />
        </View>
        {!isUsernameValid && <ErrorText text="Username already exists." />}
        {errors && errors.email && errors.email.message && (
          <ErrorText text={errors.email.message} />
        )}
      </View>

      <View>
        <Text style={styles.labelText}>Mobile No*</Text>
        <View style={styles.wrapper}>
          <Controller
            control={control}
            name="phoneNumber"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                placeholder="Mobile Number*"
                placeholderTextColor={Colors.black}
                style={{ width: "100%" }}
                keyboardType="phone-pad"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value || ""}
              />
            )}
          />
        </View>
        {errors && errors.phoneNumber && errors.phoneNumber.message && (
          <ErrorText text={errors.phoneNumber.message} />
        )}
      </View>

      <View>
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

      <View>
        <Text style={styles.labelText}>Confirm Password</Text>
        <View style={styles.wrapper}>
          <Controller
            control={control}
            name="confirmPassword"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextInput
                  placeholder="Confirm Password*"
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
        {errors && errors.confirmPassword && errors.confirmPassword.message && (
          <ErrorText text={errors.confirmPassword.message} />
        )}
      </View>

      <CustomButton
        onPress={handleSubmit(makeRegister)}
        title="Submit"
        icon="right-to-bracket"
        variant="secondary"
        isLoading={isLoading}
        loadingText="Please wait..."
      />

      <View style={styles.alreadyAccountText}>
        <Text style={{ fontSize: 16, color: Colors.black }}>
          Dot't have an account ?
        </Text>
        <Pressable onPress={() => router.push("/login")}>
          <Text style={styles.registerText}>Login</Text>
        </Pressable>
      </View>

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
