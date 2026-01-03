import { UserDto } from "./user.dto";

export interface LoginDto {
  token: string | null;
  expiration: Date;
  //refreshToken: string | null;
  user: UserDto;
}
