import Colors from "@/constants/Colors";
import { FontAwesome6 } from "@expo/vector-icons";
import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from "react-native";

interface CustomButtonProps {
  onPress: () => void;
  title: string;
  icon?: React.ReactNode;
  variant?: "primary" | "secondary";
  isLoading?: boolean;
  loadingText?: string;
  disabled?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  onPress,
  title,
  icon,
  variant = "primary",
  isLoading = false,
  loadingText,
  disabled = false,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        variant === "secondary" && styles.buttonSecondary,
        disabled && styles.buttonDisabled,
      ]}
      onPress={onPress}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color="#FFFFFF" />
          {loadingText && (
            <Text style={styles.buttonLoadingText}>{loadingText}</Text>
          )}
        </View>
      ) : (
        <>
          {icon && (
            <View style={styles.iconContainer}>
              <FontAwesome6 name={icon} size={20} color="#FFFFFF" />
            </View>
          )}
          <Text style={styles.buttonText}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    //padding: 10,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    paddingVertical: 10,
    borderColor: Colors.primary,
    borderWidth: 2,
    borderRadius: 12,
    marginTop: 10,
  },
  buttonSecondary: {
    backgroundColor: Colors.primary,
  },
  buttonDisabled: {
    backgroundColor: "#A9A9A9",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  buttonLoadingText: {
    color: "#FFFFFF",
    marginLeft: 5,
  },
  iconContainer: {
    marginRight: 5,
  },
});

export default CustomButton;
