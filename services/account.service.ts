import { injectable } from "inversify";
import { AxiosResponse } from "axios";
import { IOCTYPES } from "@/config/types";
import { useContainer } from "inversify-react";
import IAccountService from "./interfaces/iaccount.service";
import IHttpService from "./interfaces/ihttp.service";
import LoginModel from "@/models/login.model";
import { LoginDto } from "@/dtos/login.dto";
import Response from "@/dtos/response";
import PlainDto from "@/dtos/plain.dto";
import ChangePasswordModel from "@/models/password.model";
import { RegisterModel } from "@/models/register.model";
import { ApplicationUserDto } from "@/dtos/register.dto";

@injectable()
export default class AccountService implements IAccountService {
  private readonly httpService: IHttpService;

  constructor(
    httpService = useContainer().get<IHttpService>(IOCTYPES.IHttpService)
  ) {
    this.httpService = httpService;
  }

  login(model: LoginModel): Promise<AxiosResponse<Response<LoginDto>>> {
    const result = this.httpService
      .callWithoutInterceptor()
      .post<LoginDto, AxiosResponse<Response<LoginDto>>>(
        "/account/login",
        model
      );
    return result;
  }

  changePassword(
    model: ChangePasswordModel
  ): Promise<AxiosResponse<Response<PlainDto>>> {
    const result = this.httpService
      .callWithoutInterceptor()
      .post<PlainDto, AxiosResponse<Response<PlainDto>>>(
        "/account/changepassword",
        model
      );
    return result;
  }

  logout(): Promise<AxiosResponse<Response<PlainDto>>> {
    const result = this.httpService
      .call()
      .post<PlainDto, AxiosResponse<Response<PlainDto>>>("/account/logout");
    return result;
  }
  register(
    model: RegisterModel
  ): Promise<AxiosResponse<Response<ApplicationUserDto>>> {
    const result = this.httpService
      .callWithoutInterceptor()
      .post<ApplicationUserDto, AxiosResponse<Response<ApplicationUserDto>>>(
        "/account/create",
        model
      );
    return result;
  }
}
