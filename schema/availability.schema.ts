import AvailabilityModel from "@/models/availability.model";
import LoginModel from "@/models/login.model";
import BookingParams from "@/params/booking.params";
import { addDays, isAfter, parse } from "date-fns";
import * as Yup from "yup";

const AvailabilitySchema: Yup.ObjectSchema<BookingParams> = Yup.object().shape({
  fromDate: Yup.string().required("Date is required"),
  toDate: Yup.string()
    .required("Date is required")
    .test(
      "is-not-same-date",
      "FromDate and ToDate cannot be the same. Please select different times.",
      function (value) {
        return value !== this.parent.fromDate;
      }
    )
    .test(
      "is-not-before-stay-date",
      "To date cannot be before From Date",
      function (value) {
        const stayDate = parse(this.parent.fromDate, "dd/MM/yyyy", new Date());
        const checkOutDate = parse(value, "dd/MM/yyyy", new Date());
        return (
          isAfter(checkOutDate, stayDate) ||
          checkOutDate.getTime() === stayDate.getTime()
        );
      }
    )
    .test(
      "is-at-least-one-day-after",
      "To Date must be at least one day after From Date",
      function (value) {
        const stayDate = parse(this.parent.fromDate, "dd/MM/yyyy", new Date());
        const checkOutDate = parse(value, "dd/MM/yyyy", new Date());
        const oneDayAfterStayDate = addDays(stayDate, 1);
        return (
          isAfter(checkOutDate, oneDayAfterStayDate) ||
          checkOutDate.getTime() === oneDayAfterStayDate.getTime()
        );
      }
    ),
});

export default AvailabilitySchema;
