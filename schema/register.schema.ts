import LoginModel from "@/models/login.model";
import { RegisterModel } from "@/models/register.model";
import * as Yup from "yup";

const RegisterSchema: Yup.ObjectSchema<RegisterModel> = Yup.object().shape({
  parentUserId: Yup.string().optional(),
  fullName: Yup.string().required("Full Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phoneNumber: Yup.string().required("Phone Number is required"),
  password: Yup.string()
    .required("Password is required")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])[A-Za-z\d\W_]{8,}$/,
      "Password must contain at least 8 characters, including uppercase, lowercase, numbers, and special characters"
    ),
  confirmPassword: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref("password")], "Passwords must match"),
  profilePicture: Yup.string().optional(),
  roleName: Yup.string().required("Role Name is required"),
});

export default RegisterSchema;
