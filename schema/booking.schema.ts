import { BookingModel } from "@/models/booking.model";
import { addDays, parse, isAfter } from "date-fns";
import * as Yup from "yup";

const BookingSchema: Yup.ObjectSchema<BookingModel> = Yup.object().shape({
  name: Yup.string()
    .required("Full Name is required")
    .matches(/^[A-Za-z\s]+$/, "Full Name must contain only letters and spaces"),
  mobileNo: Yup.string()
    .required("Mobile Number is required")
    .matches(/^[0-9]+$/, "Mobile Number must be a valid number")
    .length(10, "Mobile Number must be exactly 10 digits"),
  address: Yup.string().required("Address is required"),
  city: Yup.string().optional(), // city can be undefined
  state: Yup.string().optional(), // state can be undefined
  pinCode: Yup.number()
    //.nullable() // Allows `null` values
    .optional() // Allows the field to be skipped
    .typeError("Pin Code must be a number"),
  purposeId: Yup.number()
    .required("Purpose is required")
    .test("is-not-zero", "Please select purpose", (value) => value !== 0),
  roomOrHallId: Yup.number()
    .required("Room and Hall selection is required")
    .test("is-not-zero", "Please select Room and Hall", (value) => value !== 0),
  typesId: Yup.number()
    .required("Service type is required")
    .test("is-not-zero", "Please select service type", (value) => value !== 0),
  resourceId: Yup.number()
    .required("Resource selection is required")
    .test("is-not-zero", "Please select resource", (value) => value !== 0),
  totalPerson: Yup.number()
    .required("Total person is required")
    .test(
      "is-not-zero",
      "Total person must be greater than 0",
      (value) => value !== 0
    ),
  stayDate: Yup.string().required("Stay Date is required"),
  stayTime: Yup.string().required("Stay Time is required"),
  checkOutDate: Yup.string()
    .required("Check Out Date is required")
    .test(
      "is-not-same-date",
      "Check Out Date cannot be the same as Stay Date",
      function (value) {
        return value !== this.parent.stayDate;
      }
    )
    .test(
      "is-not-before-stay-date",
      "Check Out Date cannot be before Stay Date",
      function (value) {
        const stayDate = parse(this.parent.stayDate, "dd/MM/yyyy", new Date());
        const checkOutDate = parse(value, "dd/MM/yyyy", new Date());
        return (
          isAfter(checkOutDate, stayDate) ||
          checkOutDate.getTime() === stayDate.getTime()
        );
      }
    )
    .test(
      "is-at-least-one-day-after",
      "Check Out Date must be at least one day after Stay Date",
      function (value) {
        const stayDate = parse(this.parent.stayDate, "dd/MM/yyyy", new Date());
        const checkOutDate = parse(value, "dd/MM/yyyy", new Date());
        const oneDayAfterStayDate = addDays(stayDate, 1);
        return (
          isAfter(checkOutDate, oneDayAfterStayDate) ||
          checkOutDate.getTime() === oneDayAfterStayDate.getTime()
        );
      }
    ),

  checkOutTime: Yup.string()
    .required("Check Out Time is required")
    .test(
      "is-not-same-time",
      "Check Out Time cannot be the same as Stay Time",
      function (value) {
        return value !== this.parent.stayTime;
      }
    ),
  totalAmount: Yup.number()
    .required("Total Amount is required")
    .test(
      "is-not-zero",
      "Total Amount must be greater than 0",
      (value) => value !== 0
    ),
  paidAmount: Yup.number().required("Paid Amount is required"),
  dueAmount: Yup.number().required("Due Amount is required"),
});

export default BookingSchema;
