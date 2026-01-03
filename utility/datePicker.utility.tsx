import React, { useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
  Platform,
  Text,
  Appearance,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import Colors from "@/constants/Colors";

interface DatePickerProps {
  label: string;
  value: string;
  onChange: (date: string) => void;
  error?: string;
}

const DatePicker: React.FC<DatePickerProps> = ({
  label,
  value,
  onChange,
  error,
}) => {
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const formatDate = (rawDate: Date) => {
    let date = new Date(rawDate);
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();
    const formattedMonth = month < 10 ? `0${month}` : month;
    const formattedDay = day < 10 ? `0${day}` : day;
    return `${formattedDay}/${formattedMonth}/${year}`;
  };

  const toggleDatepicker = () => {
    setShowPicker(!showPicker);
  };

  const onChangeDate = (event: any, selectedDate?: Date) => {
    if (event.type === "set" && selectedDate) {
      const currentDate = selectedDate;
      setDate(currentDate);
      onChange(formatDate(currentDate));
      if (Platform.OS === "android") {
        toggleDatepicker();
      }
    } else {
      toggleDatepicker();
    }
  };
  const currentTheme = Appearance.getColorScheme() || "dark";
  return (
    <>
      {showPicker && (
        <DateTimePicker
          mode="date"
          display="spinner"
          value={date}
          onChange={onChangeDate}
          minimumDate={new Date()}
          themeVariant="light"
          positiveButton={{ label: "OK", textColor: currentTheme }}
          negativeButton={{ label: "Cancel", textColor: currentTheme }}
        />
      )}
      {!showPicker && (
        <Pressable onPress={toggleDatepicker}>
          <TextInput
            placeholder="Date*"
            placeholderTextColor={Colors.black}
            style={styles.textInput}
            value={value}
            editable={false}
          />
        </Pressable>
      )}
    </>
    // <View style={styles.container}>
    //   <Text style={styles.labelText}>{label}</Text>
    //   <View style={styles.dateWrapper}>
    //     {showPicker && (
    //       <DateTimePicker
    //         mode="date"
    //         display="spinner"
    //         value={date}
    //         onChange={onChangeDate}
    //         minimumDate={new Date()}
    //         themeVariant="light"
    //         positiveButton={{ label: "OK", textColor: Colors.white }}
    //         negativeButton={{ label: "Cancel", textColor: Colors.white }}
    //       />
    //     )}
    //     {!showPicker && (
    //       <Pressable onPress={toggleDatepicker}>
    //         <TextInput
    //           placeholder="Date*"
    //           placeholderTextColor={Colors.black}
    //           style={styles.textInput}
    //           value={value}
    //           editable={false}
    //         />
    //       </Pressable>
    //     )}
    //   </View>
    //   {error && <Text style={styles.errorText}>{error}</Text>}
    // </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  labelText: {
    fontSize: 16,
    marginBottom: 5,
  },
  dateWrapper: {
    borderWidth: 1,
    borderColor: Colors.black,
    borderRadius: 8,
    padding: 4,
  },
  textInput: {
    width: "100%",
    color: Colors.black,
  },
  errorText: {
    color: "red",
  },
});

export default DatePicker;
