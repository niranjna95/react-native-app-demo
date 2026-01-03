import { FontAwesome6 } from "@expo/vector-icons";
import React, { useState } from "react";

import {
  TextInputProps,
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";

interface PasswordInputProps extends TextInputProps {}
const PasswordInput: React.FC<PasswordInputProps> = ({
  style,
  value,
  onChangeText,
  ...rest
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false);
  const [password, setPassword] = useState<string>(value || "");
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <View style={styles.passwordContainer}>
      <TextInput
        style={[styles.textInput, style]}
        placeholderTextColor={"#969a9e"}
        secureTextEntry={!isPasswordVisible}
        value={password}
        onChangeText={(text) => {
          onChangeText?.(text);
          setPassword(text);
        }}
        {...rest}
      />
      {password.length > 0 && (
        <TouchableOpacity
          onPress={togglePasswordVisibility}
          style={styles.eyeIcon}
        >
          <FontAwesome6
            name={isPasswordVisible ? "eye-slash" : "eye"}
            size={15}
            color="#969a9e"
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            style={styles.eyeIcon}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};
export default PasswordInput;
const styles = StyleSheet.create({
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    position: "relative",
  },
  textInput: {
    minWidth: "100%",
    paddingVertical: 10,
    paddingHorizontal: 20,
    paddingRight: 45,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 5,
  },
  eyeIcon: {
    position: "absolute",
    right: 10,
  },
});
