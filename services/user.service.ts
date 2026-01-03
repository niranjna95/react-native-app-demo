import { injectable } from "inversify";
import { AxiosResponse } from "axios";
import { IOCTYPES } from "@/config/types";
import { useContainer } from "inversify-react";
import Response from "@/dtos/response";
import IHttpService from "./interfaces/ihttp.service";
import IUserService from "./interfaces/iuser.service";
import { UserDto } from "@/dtos/user.dto";

@injectable()
export default class UserService implements IUserService {
  private readonly httpService: IHttpService;

  constructor(
    httpService = useContainer().get<IHttpService>(IOCTYPES.IHttpService)
  ) {
    this.httpService = httpService;
  }

  getCurrentUser(): Promise<AxiosResponse<Response<UserDto>>> {
    const result = this.httpService
      .call()
      .get<UserDto, AxiosResponse<Response<UserDto>>>(`/user/getcurrentuser`);
    return result;
  }
  validateUser(userName: string): Promise<AxiosResponse<Response<boolean>>> {
    const result = this.httpService
      .call()
      .get<boolean, AxiosResponse<Response<boolean>>>(
        `/user/validateuser/${userName}`
      );
    return result;
  }
  getById(userId: string): Promise<AxiosResponse<Response<UserDto>>> {
    const result = this.httpService
      .call()
      .get<UserDto, AxiosResponse<Response<UserDto>>>(
        `/user/getByUserId/${userId}`
      );
    return result;
  }
}
