import ChangePasswordModel from "@/models/password.model";
import * as Yup from "yup";

const ChangePasswordSchema: Yup.ObjectSchema<ChangePasswordModel> =
  Yup.object().shape({
    oldPassword: Yup.string().required("Old password is required"),
    newPassword: Yup.string()
      .required("New password is required")
      .matches(
        /^.*(?=.{8,})((?=.*[!@#$%^&*()\-_=+{};:,<.>]){1})(?=.*\d)((?=.*[a-z]){1})((?=.*[A-Z]){1}).*$/,
        "Password must contain at least 8 characters, one uppercase, one number and one special case character"
      ),
    confirmPassword: Yup.string()
      .required("Re-enter new password")
      .oneOf([Yup.ref("newPassword")], "Password didn't match"),
  });

export default ChangePasswordSchema;
