import SampleModel from "@/models/sample.model";
import * as Yup from "yup";

const SampleSchema: Yup.ObjectSchema<SampleModel> = Yup.object().shape({
  username: Yup.string().trim().required("Username is required"),
  password: Yup.string().trim().required("Password is required"),
  name: Yup.string().trim().required("Name is required"),
  email: Yup.string().trim().required("Email is required"),
  phone: Yup.string().trim().required("Phone is required"),
  age: Yup.number(),
  gender: Yup.string().trim().required("Gender is required"),
  addressLine1: Yup.string().trim().required("Address is required"),
  addressLine2: Yup.string(),
  city: Yup.string(),
  state: Yup.string(),
  zipcode: Yup.string(),
  country: Yup.string(),
  status: Yup.boolean(),
  agreeToTerms: Yup.boolean(),
  courses: Yup.array().of(Yup.string()),
  services: Yup.array().of(Yup.string()),
});

export default SampleSchema;
