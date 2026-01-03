import { BookingModel } from "@/models/booking.model";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { View, Text, TextInput, StyleSheet } from "react-native";
import bookngSchema from "@/schema/booking.schema";
import { Colors } from "react-native/Libraries/NewAppScreen";
import ErrorText from "@/ui/error-text";
import CustomButton from "@/button/button";
import CustomModal from "../modal/modal";
import { Dropdown } from "react-native-element-dropdown";
import DatePicker from "@/utility/datePicker.utility";
import TimePicker from "@/utility/timePicker.utility";
import { FormatTime } from "@/utility/formatTime.utility";
import { FormatDate } from "@/utility/formatDate.utility";
import { PurposeDto } from "@/dtos/purpose.dto";
import { container } from "@/config/ioc";
import IUnitOfService from "@/services/interfaces/iunitof.service";
import { IOCTYPES } from "@/config/types";
import axios from "axios";
import { RoomOrHallDto } from "@/dtos/roomOrHall.dto";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import { TypesDto } from "@/dtos/types.dto";
import { ResourceDto } from "@/dtos/resource.dto";
import { BookingDto } from "@/dtos/booking.dto";
const BookingForm = () => {
  const unitOfService = container.get<IUnitOfService>(IOCTYPES.IUnitOfService);

  const [isLoading, setIsLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [isStateFocus, setIsStateFocus] = useState(false);
  const [isPurposeFocus, setIsPurposeFocus] = useState(false);
  const [isRoomOrHallFocus, setIsRoomOrHallFocus] = useState(false);
  const [isTypeFocus, setIsTypeFocus] = useState(false);
  const [isResourceFocus, setIsResourceFocus] = useState(false);
  const [bookingData, setBookingData] = useState<BookingDto | null>(null);
  const [isPrintRecipt, setPrintRecipt] = useState(false);

  const currentDate = FormatDate(new Date());
  const currentTime = FormatTime(new Date());

  const [purpose, setPurpose] = useState<{ label: string; value: number }[]>(
    []
  );
  const [roomOrHall, setRoomOrHall] = useState<
    { label: string; value: number }[]
  >([]);

  const [types, setTypes] = useState<{ label: string; value: number }[]>([]);
  const [resource, setResource] = useState<{ label: string; value: number }[]>(
    []
  );
  const fetchPurpose = async () => {
    setIsLoading(true);
    try {
      const response = await unitOfService.PurposeService.get();
      if (response && response.status === 200) {
        const mappedPurposeData = response.data.data.map((p: PurposeDto) => ({
          label: p.name,
          value: p.id,
        }));
        setPurpose(mappedPurposeData);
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

  const fetchRoomOrHall = async () => {
    setIsLoading(true);
    try {
      const response = await unitOfService.RoomOrHall.get();
      if (response && response.status === 200) {
        const mappedPurposeData = response.data.data.map(
          (p: RoomOrHallDto) => ({
            label: p.name,
            value: p.id,
          })
        );
        setRoomOrHall(mappedPurposeData);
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

  const fetchTypes = async () => {
    setIsLoading(true);
    try {
      const response = await unitOfService.Types.get();
      if (response && response.status === 200) {
        const mappedPurposeData = response.data.data.map((p: TypesDto) => ({
          label: p.name,
          value: p.id,
        }));
        setTypes(mappedPurposeData);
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

  const fetchResource = async () => {
    setIsLoading(true);
    try {
      const response = await unitOfService.Resource.get();
      if (response && response.status === 200) {
        const mappedPurposeData = response.data.data.map((p: ResourceDto) => ({
          label: p.name,
          value: p.id,
        }));
        setResource(mappedPurposeData);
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

  useEffect(() => {
    fetchPurpose();
    fetchRoomOrHall();
    fetchTypes();
    fetchResource();
  }, []);

  const {
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<BookingModel>({
    resolver: yupResolver(bookngSchema),
    defaultValues: {
      name: "",
      pinCode: 0,
      stayDate: currentDate,
      stayTime: currentTime,
      checkOutDate: currentDate,
      checkOutTime: currentTime,
      totalAmount: 0,
      paidAmount: 0,
      dueAmount: 0,
      totalPerson: 0,
    },
  });
  const generatePDF = async (data: BookingDto) => {
    const htmlContent = `
       <!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Booking Receipt</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 20px;
      background-color: #f8f8f8;
    }
    .receipt-container {
      max-width: 600px;
      margin: auto;
      background: #fff;
      padding: 20px;
      border-radius: 10px;
      box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    }
    h4, h2 {
      text-align: center;
      color: #333;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 10px;
    }
    th, td {
      border: 1px solid #ddd;
      padding: 8px;
      text-align: left;
    }
    th {
      background-color: #f4f4f4;
    }
    .footer {
      text-align: center;
      margin-top: 20px;
      font-size: 12px;
      color: #777;
      border-top: 1px solid #ddd;
      padding-top: 10px;
    }
  </style>
</head>
<body>
  <div class="receipt-container">
    <h2>Happy Utsav Palace</h2>
    <p style="text-align: center; font-size: 14px; color: #555;">Address: Anaith Bazari Maohalla, Ara</p>
    <p style="text-align: center; font-size: 14px; color: #555;">Mobile: 8574857474</p>
    <h4>Receipt</h4>
    <table>
      <tr><td><strong>Name</strong></td><td>${data.name}</td></tr>
      <tr><td><strong>Mobile No</strong></td><td>${data.mobileNo}</td></tr>
      <tr><td><strong>Purpose</strong></td><td>${
        data.purpose.name ?? ""
      }</td></tr>
      <tr><td><strong>Room Or Hall</strong></td><td>${
        data.roomOrHall.name ?? ""
      }</td></tr>
      <tr><td><strong>Type</strong></td><td>${data.types.name ?? ""}</td></tr>
      <tr><td><strong>Resource</strong></td><td>${
        data.resource.name ?? ""
      }</td></tr>
      <tr><td><strong>Address</strong></td><td>${data.address}</td></tr>
      <tr><td><strong>City</strong></td><td>${data.city}</td></tr>
      <tr><td><strong>State</strong></td><td>${data.state}</td></tr>
      <tr><td><strong>Pincode</strong></td><td>${data.pinCode}</td></tr>
      <tr><td><strong>Booking Date</strong></td><td>${FormatDate(
        new Date(data.stayDate)
      )}</td></tr>
      <tr><td><strong>Booking Time</strong></td><td>${data.stayTime}</td></tr>
      <tr><td><strong>Check Out Date</strong></td><td>${FormatDate(
        new Date(data.checkOutDate)
      )}</td></tr>
      <tr><td><strong>Check Out Time</strong></td><td>${
        data.checkOutTime
      }</td></tr>
      <tr><td><strong>Total Person</strong></td><td>${
        data.totalPerson
      }</td></tr>
      <tr><td><strong>Total Amount</strong></td><td>${
        data.totalAmount
      }</td></tr>
      <tr><td><strong>Paid Amount</strong></td><td>${data.paidAmount}</td></tr>
      <tr><td><strong>Due Amount</strong></td><td>${data.dueAmount}</td></tr>
    </table>
    <div class="footer">
      <p><strong>Print Date:</strong> ${currentDate}</p>
    </div>
  </div>
</body>
</html>
    `;

    let options = {
      html: htmlContent,
      fileName: "BookingDetails",
      directory: "Documents",
    };

    try {
      const { uri } = await Print.printToFileAsync({ html: htmlContent });
      await Sharing.shareAsync(uri);
    } catch (error) {
      console.error("Error generating PDF:", error);
    }
  };
  const submitBooking = async (model: BookingModel) => {
    setIsLoading(true);
    model.totalAmount = parseFloat(model.totalAmount.toString());
    model.paidAmount = parseFloat(model.paidAmount.toString());
    model.dueAmount = parseFloat(model.dueAmount.toString());

    //return false;
    try {
      const response = await unitOfService.BookingService.post(model);
      if (response && response.status === 201 && response.data?.data) {
        setPrintRecipt(true);
        setBookingData(response.data.data);
        setAlertMessage(
          "New booking successfully submitted. Please print the receipt."
        );
        setModalVisible(true);
        setIsLoading(false);
        reset();
      } else if (response.status === 200) {
        setIsLoading(false);
        setPrintRecipt(false);
        setBookingData(null);
        setAlertMessage(response.data.message);
        setModalVisible(true);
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

  const totalAmount = watch("totalAmount");
  const paidAmount = watch("paidAmount");
  const stayDate = watch("stayDate");
  useEffect(() => {
    const dueAmount = totalAmount - paidAmount;
    setValue("dueAmount", dueAmount);
  }, [totalAmount, paidAmount, setValue]);

  const stateData = [{ label: "Bihar", value: "Bihar" }];
  return (
    <>
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Personal Information</Text>
      </View>
      <View style={styles.container}>
        <Text style={styles.labelText}>Full Name*</Text>
        <View style={styles.wrapper}>
          <Controller
            control={control}
            name="name"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                placeholder="Enter your full name*"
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
        {errors && errors.name && errors.name.message && (
          <ErrorText text={errors.name.message} />
        )}
      </View>

      <View style={styles.container}>
        <Text style={styles.labelText}>Mobile Number*</Text>
        <View style={styles.wrapper}>
          <Controller
            control={control}
            name="mobileNo"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                placeholder="Enter 10-digit mobile number*"
                placeholderTextColor={Colors.black}
                style={{ width: "100%" }}
                keyboardType="number-pad"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value || ""}
              />
            )}
          />
        </View>
        {errors && errors.mobileNo && errors.mobileNo.message && (
          <ErrorText text={errors.mobileNo.message} />
        )}
      </View>

      <View style={styles.container}>
        <Text style={styles.labelText}>Address*</Text>
        <View style={styles.textAreaWrapper}>
          <Controller
            control={control}
            name="address"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                placeholder="Enter your address*"
                editable
                multiline
                numberOfLines={4}
                maxLength={40}
                placeholderTextColor={Colors.black}
                style={[{ width: "100%" }, styles.textArea]}
                // keyboardType="number-pad"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value || ""}
              />
            )}
          />
        </View>
        {errors && errors.address && errors.address.message && (
          <ErrorText text={errors.address.message} />
        )}
      </View>

      <View style={styles.innerContainer}>
        <View style={styles.mostInnerContainer}>
          <Text style={styles.labelText}>City</Text>
          <View style={styles.innerWrapper}>
            <Controller
              control={control}
              name="city"
              rules={{ required: true }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  placeholder="Enter city"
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
        </View>

        <View style={styles.mostInnerContainer}>
          <Text style={styles.labelText}>State</Text>
          <View style={styles.innerWrapper}>
            <Controller
              control={control}
              name="state"
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <Dropdown
                  data={stateData}
                  // search
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  placeholder={!isStateFocus ? "Select item" : "..."}
                  // searchPlaceholder="Search..."
                  value={value}
                  onFocus={() => setIsStateFocus(true)}
                  onBlur={() => setIsStateFocus(false)}
                  onChange={(item) => {
                    onChange(item.value);
                    setIsStateFocus(false);
                  }}
                />
              )}
            />
          </View>
        </View>
      </View>

      <View style={styles.container}>
        <Text style={styles.labelText}>Pincode</Text>
        <View style={styles.wrapper}>
          <Controller
            control={control}
            name="pinCode"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                placeholder="Enter 6-digit pincode"
                placeholderTextColor={Colors.black}
                style={{ width: "100%" }}
                keyboardType="number-pad"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value ? String(value) : ""}
                maxLength={6}
              />
            )}
          />
        </View>
      </View>

      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Booking Details</Text>
      </View>

      <View style={styles.innerContainer}>
        <View style={styles.mostInnerContainer}>
          <Text style={styles.labelText}>Booking Date*</Text>
          <View style={styles.innerWrapper}>
            <Controller
              control={control}
              name="stayDate"
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  label="Stay Date*"
                  value={value}
                  onChange={onChange}
                />
              )}
            />
          </View>
          {errors && errors.stayDate && errors.stayDate.message && (
            <ErrorText text={errors.stayDate.message} />
          )}
        </View>

        <View style={styles.mostInnerContainer}>
          <Text style={styles.labelText}>Booking Time</Text>
          <View style={styles.innerWrapper}>
            <Controller
              control={control}
              name="stayTime"
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <TimePicker
                  label="Stay Time*"
                  value={value}
                  onChange={onChange}
                />
              )}
            />
          </View>
        </View>
        {errors && errors.stayTime && errors.stayTime.message && (
          <ErrorText text={errors.stayTime.message} />
        )}
      </View>

      <View style={styles.innerContainer}>
        <View style={styles.mostInnerContainer}>
          <Text style={styles.labelText}>Check Out Date*</Text>
          <View style={styles.innerWrapper}>
            <Controller
              control={control}
              name="checkOutDate"
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  label="Check Out Date*"
                  value={value}
                  onChange={onChange}
                />
              )}
            />
          </View>
          {errors && errors.checkOutDate && errors.checkOutDate.message && (
            <ErrorText text={errors.checkOutDate.message} />
          )}
        </View>

        <View style={styles.mostInnerContainer}>
          <Text style={styles.labelText}>Check Out Time</Text>
          <View style={styles.innerWrapper}>
            <Controller
              control={control}
              name="checkOutTime"
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <TimePicker
                  label="Check Out Time*"
                  value={value}
                  onChange={onChange}
                />
              )}
            />
          </View>
          {errors && errors.checkOutTime && errors.checkOutTime.message && (
            <ErrorText text={errors.checkOutTime.message} />
          )}
        </View>
      </View>
      <View style={styles.mostInnerContainer}>
        <Text style={styles.labelText}>Purpose*</Text>
        <View style={styles.innerWrapper}>
          <Controller
            control={control}
            name="purposeId"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <Dropdown
                data={purpose}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={!isPurposeFocus ? "Select Purpose" : "..."}
                searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsPurposeFocus(true)}
                onBlur={() => {
                  setIsPurposeFocus(false);
                  onBlur();
                }}
                onChange={(item) => {
                  onChange(item.value);
                  setIsPurposeFocus(false);
                }}
              />
            )}
          />
        </View>
        {errors && errors.purposeId && errors.purposeId.message && (
          <ErrorText text={errors.purposeId.message} />
        )}
      </View>

      <View style={styles.mostInnerContainer}>
        <Text style={styles.labelText}>Room/Hall*</Text>
        <View style={styles.innerWrapper}>
          <Controller
            control={control}
            name="roomOrHallId"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <Dropdown
                data={roomOrHall}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={!isRoomOrHallFocus ? "Select Room Or Hall" : "..."}
                searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsRoomOrHallFocus(true)}
                onBlur={() => {
                  setIsRoomOrHallFocus(false);
                  onBlur();
                }}
                onChange={(item) => {
                  onChange(item.value);
                  setIsRoomOrHallFocus(false);
                }}
              />
            )}
          />
        </View>
        {errors && errors.purposeId && errors.purposeId.message && (
          <ErrorText text={errors.purposeId.message} />
        )}
      </View>
      <View style={styles.mostInnerContainer}>
        <Text style={styles.labelText}>Types*</Text>
        <View style={styles.innerWrapper}>
          <Controller
            control={control}
            name="typesId"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <Dropdown
                data={types}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={!isTypeFocus ? "Select Type" : "..."}
                searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsTypeFocus(true)}
                onBlur={() => {
                  setIsTypeFocus(false);
                  onBlur();
                }}
                onChange={(item) => {
                  onChange(item.value);
                  setIsTypeFocus(false);
                }}
              />
            )}
          />
        </View>
        {errors && errors.typesId && errors.typesId.message && (
          <ErrorText text={errors.typesId.message} />
        )}
      </View>

      <View style={styles.mostInnerContainer}>
        <Text style={styles.labelText}>Resource*</Text>
        <View style={styles.innerWrapper}>
          <Controller
            control={control}
            name="resourceId"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <Dropdown
                data={resource}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={!isResourceFocus ? "Select Resource" : "..."}
                searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsResourceFocus(true)}
                onBlur={() => {
                  setIsResourceFocus(false);
                  onBlur();
                }}
                onChange={(item) => {
                  onChange(item.value);
                  setIsResourceFocus(false);
                }}
              />
            )}
          />
        </View>
        {errors && errors.resourceId && errors.resourceId.message && (
          <ErrorText text={errors.resourceId.message} />
        )}
      </View>

      <View style={styles.container}>
        <Text style={styles.labelText}>Total Person*</Text>
        <View style={styles.wrapper}>
          <Controller
            control={control}
            name="totalPerson"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                placeholder="Enter number of persons*"
                placeholderTextColor={Colors.black}
                style={{ width: "100%" }}
                keyboardType="number-pad"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value ? String(value) : ""}
                maxLength={3}
              />
            )}
          />
        </View>
        {errors && errors.totalPerson && errors.totalPerson.message && (
          <ErrorText text={errors.totalPerson.message} />
        )}
      </View>

      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Payment Details</Text>
      </View>

      <View style={styles.container}>
        <Text style={styles.labelText}>Total Amount*</Text>
        <View style={styles.wrapper}>
          <Controller
            control={control}
            name="totalAmount"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                placeholder="0.00*"
                placeholderTextColor={Colors.black}
                style={{ width: "100%" }}
                keyboardType="decimal-pad"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value ? String(value) : ""}
              />
            )}
          />
        </View>
        {errors && errors.totalAmount && errors.totalAmount.message && (
          <ErrorText text={errors.totalAmount.message} />
        )}
      </View>

      <View style={styles.container}>
        <Text style={styles.labelText}>Paid Amount*</Text>
        <View style={styles.wrapper}>
          <Controller
            control={control}
            name="paidAmount"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                placeholder="0.00*"
                placeholderTextColor={Colors.black}
                style={{ width: "100%" }}
                keyboardType="decimal-pad"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value ? String(value) : ""}
              />
            )}
          />
        </View>
        {errors && errors.paidAmount && errors.paidAmount.message && (
          <ErrorText text={errors.paidAmount.message} />
        )}
      </View>

      <View style={styles.container}>
        <Text style={styles.labelText}>Due Amount*</Text>
        <View style={styles.wrapper}>
          <Controller
            control={control}
            name="dueAmount"
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                placeholder="0.00*"
                placeholderTextColor={Colors.black}
                style={{ width: "100%" }}
                keyboardType="number-pad"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value ? String(value) : ""}
                editable={false}
                selectTextOnFocus={false}
              />
            )}
          />
        </View>
        {errors && errors.dueAmount && errors.dueAmount.message && (
          <ErrorText text={errors.dueAmount.message} />
        )}
      </View>
      <CustomButton
        onPress={handleSubmit(submitBooking)}
        title="Submit Booking"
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
        onPrint={() => {
          if (bookingData !== null) {
            generatePDF(bookingData);
          }

          setModalVisible(true);
        }}
        isPrint={isPrintRecipt}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    //marginBottom: 5,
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
    marginVertical: 5,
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
  textAreaWrapper: {
    borderColor: Colors.black,
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
  },
  textArea: {
    height: 50,
    justifyContent: "flex-start",
    textAlignVertical: "top", // Align text to the top of the TextInput
    color: Colors.black,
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
  mostInnerContainer: {
    flex: 1,
    marginHorizontal: 5,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginVertical: 5,
  },
  dateWrapper: {
    width: "100%",
    height: 48,
    borderColor: Colors.black,
    borderWidth: 1,
    borderRadius: 8,
    paddingLeft: 22,
  },
});

export default BookingForm;
