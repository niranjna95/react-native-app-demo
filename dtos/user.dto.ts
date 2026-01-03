import RoleDto from "./role.dto";

export interface UserDto {
  //AuthToken: string;
  FullName: string;
  Id: string;
  Email: string;
  role: string;
}

export interface UserBasicDto {
  lastLoginDate: string;
  lastLogoutDate: string;
  fName: string;
  userId: number;
}

export interface UserDto {
  id: string;
  userName: string;
  normalizedUserName: string;
  email: string;
  normalizedEmail: string;
  emailConfirmed: boolean;
  fullName: string;
  companyName: string;
  profilePicture: string;
  isActive: boolean;
  phoneNumber: string;
  phoneNumberConfirmed: boolean;
  twoFactorEnabled: boolean;
  registerDate: string;
  lockoutEnd: string | null;
  lockoutEnabled: boolean;
  accessFailedCount: number;
  timezoneId: string;
  roles: RoleDto[];
}
