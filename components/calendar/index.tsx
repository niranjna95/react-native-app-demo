import CustomButton from "@/button/button";
import Colors from "@/constants/Colors";
import AvailabilityModel from "@/models/availability.model";
import AvailabilitySchema from "@/schema/availability.schema";
import ErrorText from "@/ui/error-text";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  TextInput,
  View,
  StyleSheet,
  Text,
  Pressable,
  Platform,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { container } from "@/config/ioc";
import IUnitOfService from "@/services/interfaces/iunitof.service";
import { IOCTYPES } from "@/config/types";
import BookingParams from "@/params/booking.params";
import axios from "axios";
import CustomModal from "../modal/modal";
import DatePicker from "@/utility/datePicker.utility";
export default function Calendars() {
  const unitOfService = container.get<IUnitOfService>(IOCTYPES.IUnitOfService);
  const [isLoading, setIsLoading] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [date, setDate] = useState(new Date());
  const [bookingDate, setBookingDate] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const formatDate = (rawDate: Date) => {
    let date = new Date(rawDate);

    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();

    const formattedMonth = month < 10 ? `0${month}` : month;
    const formattedDay = day < 10 ? `0${day}` : day;
    return `${formattedDay}/${formattedMonth}/${year}`;
  };
  const currentDate = formatDate(new Date());
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<BookingParams>({
    resolver: yupResolver(AvailabilitySchema),
    defaultValues: {
      fromDate: currentDate,
      toDate: currentDate,
    },
  });

  useEffect(() => {
    setValue("fromDate", currentDate);
    setValue("toDate", currentDate);
  }, []);
  const submitData = async (formData: BookingParams) => {
    setIsLoading(true);
    try {
      const response = await unitOfService.BookingService.getbyDate(formData);
      if (response && response.status === 200) {
        setAlertMessage(response.data.message);
        setModalVisible(true);
        setIsLoading(false);
      } else {
        setIsLoading(false);
        setAlertMessage("An unexpected error occurred.");
        setModalVisible(true);
      }
    } catch (error) {
      setIsLoading(false);
      if (axios.isAxiosError(error)) {
        setAlertMessage("Failed to submit data. Please try again.");
      } else {
        setAlertMessage("Some error occured" + error);
      }
      setModalVisible(true);
    }
  };

  return (
    <>
      <View style={styles.innerContainer}>
        <View style={styles.mostInnerContainer}>
          <Text style={styles.labelText}>From*</Text>
          <View style={styles.innerWrapper}>
            <Controller
              control={control}
              name="fromDate"
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  label="From Date*"
                  value={value}
                  onChange={onChange}
                />
              )}
            />
          </View>
          {errors && errors.fromDate && errors.fromDate.message && (
            <ErrorText text={errors.fromDate.message} />
          )}
        </View>

        <View style={styles.mostInnerContainer}>
          <Text style={styles.labelText}>To*</Text>
          <View style={styles.innerWrapper}>
            <Controller
              control={control}
              name="toDate"
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  label="To Date*"
                  value={value}
                  onChange={onChange}
                />
              )}
            />
          </View>
          {errors && errors.toDate && errors.toDate.message && (
            <ErrorText text={errors.toDate.message} />
          )}
        </View>
      </View>

      <CustomButton
        onPress={handleSubmit(submitData)}
        title="Submit"
        icon="paper-plane"
        variant="secondary"
        isLoading={isLoading}
        loadingText="Please wait..."
      />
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
    //justifyContent: "center",
    // alignItems: "center",
    paddingLeft: 22,
  },
  wrapperMobileNumber: {
    width: "100%",
    height: 48,
    borderColor: Colors.black,
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: "row",
    // justifyContent: "space-between",
    // alignItems: "center",
    //paddingLeft: 22,
  },
  labelText: {
    fontSize: 16,
    fontWeight: "400",
    marginVertical: 8,
  },
  mostInnerContainer: {
    flex: 1,
    marginHorizontal: 5,
  },
  innerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    //width: "100%",
  },
  innerWrapper: {
    width: "100%",
    height: 48,
    borderColor: Colors.black,
    borderWidth: 1,
    borderRadius: 8,
    justifyContent: "center",
    //alignItems: "center",
    paddingLeft: 22,
  },
});
