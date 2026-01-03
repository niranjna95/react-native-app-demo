import BookingParams from "@/params/booking.params";
import IBookingService from "./interfaces/ibooking.service";
import { AxiosResponse } from "axios";
import { BookingBaiscDto } from "@/dtos/bookingBasic.dto";
import Response from "@/dtos/response";
import { injectable } from "inversify";
import IHttpService from "./interfaces/ihttp.service";
import { useContainer } from "inversify-react";
import { IOCTYPES } from "@/config/types";
import { PurposeDto } from "@/dtos/purpose.dto";
import ITypesService from "./interfaces/itypes.service";
import { TypesDto } from "@/dtos/types.dto";

@injectable()
export default class TypesService implements ITypesService {
  private readonly httpService: IHttpService;

  constructor(
    httpService = useContainer().get<IHttpService>(IOCTYPES.IHttpService)
  ) {
    this.httpService = httpService;
  }

  get(): Promise<AxiosResponse<Response<TypesDto[]>>> {
    const result = this.httpService
      .call()
      .get<TypesDto[], AxiosResponse<Response<TypesDto[]>>>(`/types`);
    return result;
  }
}
