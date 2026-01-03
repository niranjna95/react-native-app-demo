import { LoginDto } from "@/dtos/login.dto";
import PlainDto from "@/dtos/plain.dto";
import { ApplicationUserDto } from "@/dtos/register.dto";
import Response from "@/dtos/response";
import LoginModel from "@/models/login.model";
import ChangePasswordModel from "@/models/password.model";
import { RegisterModel } from "@/models/register.model";
import { AxiosResponse } from "axios";

export default interface IAccountService {
  login(model: LoginModel): Promise<AxiosResponse<Response<LoginDto>>>;
  changePassword(
    model: ChangePasswordModel
  ): Promise<AxiosResponse<Response<PlainDto>>>;
  logout(): Promise<AxiosResponse<Response<PlainDto>>>;
  register(
    model: RegisterModel
  ): Promise<AxiosResponse<Response<ApplicationUserDto>>>;
}
