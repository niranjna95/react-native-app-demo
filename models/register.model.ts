export interface RegisterModel {
  parentUserId?: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  profilePicture?: string;
  roleName: string;
}
