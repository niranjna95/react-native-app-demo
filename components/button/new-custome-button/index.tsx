import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { Feather, MaterialIcons, FontAwesome6 } from "@expo/vector-icons";
import Colors from "@/constants/Colors";

// Define the icon names explicitly for each icon type
type FeatherIconNames = keyof typeof Feather.glyphMap;
type MaterialIconsNames = keyof typeof MaterialIcons.glyphMap;
type FontAwesomeIconsNames = keyof typeof FontAwesome6.glyphMap;

interface CustomButtonProps {
  iconName: FeatherIconNames | MaterialIconsNames | FontAwesomeIconsNames;
  iconType: "Feather" | "MaterialIcons" | "FontAwesome6";
  label: string;
  onPress: () => void;
  isActive: boolean;
  variant?: "default" | "submit"; // New variant prop
}

const NewCustomButton: React.FC<CustomButtonProps> = ({
  iconName,
  iconType,
  label,
  onPress,
  isActive,
  variant, // Default style
}) => {
  const IconComponent =
    iconType === "Feather"
      ? Feather
      : iconType === "MaterialIcons"
      ? MaterialIcons
      : FontAwesome6;
  return (
    <TouchableOpacity
      style={[
        styles.button,
        variant === "submit"
          ? styles.submitButton
          : { backgroundColor: Colors.primary },
      ]}
      onPress={onPress}
    >
      <View style={styles.iconContainer}>
        <IconComponent name={iconName as any} size={24} color={Colors.white} />
      </View>
      <Text style={[styles.label, { color: Colors.white }]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
    backgroundColor: Colors.primary,
  },
  iconContainer: {
    marginRight: 10,
  },
  label: {
    fontSize: 16,
    color: Colors.white,
  },
  submitButton: {
    backgroundColor: Colors.light.tint, // Change background color
    borderRadius: 10, // Rounded button like Submit
    paddingVertical: 12,
    justifyContent: "center",
  },
});

export default NewCustomButton;
