import { container } from "@/config/ioc";
import { IOCTYPES } from "@/config/types";
import { BookingDto } from "@/dtos/booking.dto";
import IUnitOfService from "@/services/interfaces/iunitof.service";
import React, { useEffect, useState } from "react";
import { Text, View, StyleSheet, FlatList } from "react-native";
import { format } from "date-fns";

export default function AllBookingsScreen() {
  const [bookings, setBookings] = useState<BookingDto[]>([]);
  const unitOfService = container.get<IUnitOfService>(IOCTYPES.IUnitOfService);
  const getBookings = async () => {
    const response = await unitOfService.BookingService.get();
    if (response.status === 200) {
      const bookingsDetails = response.data.data;
      setBookings(bookingsDetails);
    }
  };
  useEffect(() => {
    const fetchBookings = async () => {
      await getBookings();
    };
    fetchBookings();
  }, []);
  return (
    <View style={styles.container}>
      {/* <Text style={styles.title}>All Bookings</Text> */}

      {bookings.length === 0 ? (
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>No bookings available</Text>
        </View>
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.detail}>
                <Text style={styles.label}>Booking Date: </Text>
                {format(new Date(item.stayDate), "dd-MM-yyyy")}
              </Text>
              <Text style={styles.detail}>
                <Text style={styles.label}>Check-Out Date: </Text>
                {format(new Date(item.checkOutDate), "dd-MM-yyyy")}
              </Text>
              <Text style={styles.detail}>
                <Text style={styles.label}>Phone: </Text>
                {item.mobileNo}
              </Text>
              <Text style={styles.detail}>
                <Text style={styles.label}>Address: </Text>
                {item.address}
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  detail: {
    fontSize: 16,
    color: "#555",
    marginBottom: 3,
  },
  label: {
    fontWeight: "600",
    color: "#333",
  },
  noDataContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  noDataText: {
    fontSize: 18,
    color: "#888",
  },
});
