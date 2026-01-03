import React from "react";
import { Text, StyleSheet } from "react-native";

interface ErrorTextProps {
  text: string;
}

const ErrorText: React.FC<ErrorTextProps> = ({ text }) => {
  return <Text style={styles.errorText}>{text}</Text>;
};

const styles = StyleSheet.create({
  errorText: {
    color: "red",
    fontSize: 12,
    marginTop: 5,
    paddingHorizontal: 8,
  },
});

export default ErrorText;
