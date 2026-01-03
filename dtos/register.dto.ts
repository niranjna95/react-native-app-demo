export interface ApplicationUserDto {
  id: string;
  userName: string;
  fullName: string;
  email: string;
  emailConfirmed: boolean;
  profilePicture: string;
  phoneNumber: string;
  phoneNumberConfirmed: boolean;
  twoFactorEnabled: boolean;
  timezoneId: string;
  isActive: boolean;
  registerDate: string;
}
