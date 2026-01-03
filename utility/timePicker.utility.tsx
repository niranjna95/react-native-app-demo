import React, { useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
  Platform,
  Text,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import Colors from "@/constants/Colors";

interface TimePickerProps {
  label: string;
  value: string;
  onChange: (date: string) => void;
  error?: string;
}

const TimePicker: React.FC<TimePickerProps> = ({
  label,
  value,
  onChange,
  error,
}) => {
  const [time, setTime] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const formatTime = (date: Date): string => {
    let hours = date.getHours();
    let minutes = date.getMinutes();
    const formattedHours = hours < 10 ? `0${hours}` : hours;
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
    return `${formattedHours}:${formattedMinutes}`;
  };

  const toggleTimepicker = () => {
    setShowPicker(!showPicker);
  };

  const onChangeTime = (event: any, selectedDate?: Date) => {
    if (event.type === "set" && selectedDate) {
      const currentDate = selectedDate;
      setTime(currentDate);
      onChange(formatTime(currentDate));
      if (Platform.OS === "android") {
        toggleTimepicker();
      }
    } else {
      toggleTimepicker();
    }
  };

  return (
    <>
      {showPicker && (
        <DateTimePicker
          mode="time"
          display="spinner"
          value={time}
          onChange={onChangeTime}
          minimumDate={new Date()}
          themeVariant="light"
          positiveButton={{ label: "OK", textColor: Colors.white }}
          negativeButton={{ label: "Cancel", textColor: Colors.white }}
        />
      )}
      {!showPicker && (
        <Pressable onPress={toggleTimepicker}>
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

export default TimePicker;
