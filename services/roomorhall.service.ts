import BookingParams from "@/params/booking.params";
import IBookingService from "./interfaces/ibooking.service";
import { AxiosResponse } from "axios";
import { BookingBaiscDto } from "@/dtos/bookingBasic.dto";
import Response from "@/dtos/response";
import { injectable } from "inversify";
import IHttpService from "./interfaces/ihttp.service";
import { useContainer } from "inversify-react";
import { IOCTYPES } from "@/config/types";
import IPurposeService from "./interfaces/ipurpose.service";
import { BookingDto } from "@/dtos/booking.dto";
import { PurposeDto } from "@/dtos/purpose.dto";
import IRoomOrHallService from "./interfaces/iroomorhall.service";
import { RoomOrHallDto } from "@/dtos/roomOrHall.dto";

@injectable()
export default class RoomOrHallService implements IRoomOrHallService {
  private readonly httpService: IHttpService;

  constructor(
    httpService = useContainer().get<IHttpService>(IOCTYPES.IHttpService)
  ) {
    this.httpService = httpService;
  }

  get(): Promise<AxiosResponse<Response<RoomOrHallDto[]>>> {
    const result = this.httpService
      .call()
      .get<RoomOrHallDto[], AxiosResponse<Response<RoomOrHallDto[]>>>(
        `/roomorhall`
      );
    return result;
  }
}
