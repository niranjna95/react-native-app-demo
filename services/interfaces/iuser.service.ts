import Response from "@/dtos/response";
import { UserDto } from "@/dtos/user.dto";
import { AxiosResponse } from "axios";

export default interface IUserService {
  getCurrentUser(): Promise<AxiosResponse<Response<UserDto>>>;
  validateUser(userName: string): Promise<AxiosResponse<Response<boolean>>>;
  getById(userId: string): Promise<AxiosResponse<Response<UserDto>>>;
}
