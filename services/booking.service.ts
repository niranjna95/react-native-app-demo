import BookingParams from "@/params/booking.params";
import IBookingService from "./interfaces/ibooking.service";
import { AxiosResponse } from "axios";
import { BookingBaiscDto } from "@/dtos/bookingBasic.dto";
import Response from "@/dtos/response";
import { injectable } from "inversify";
import IHttpService from "./interfaces/ihttp.service";
import { useContainer } from "inversify-react";
import { IOCTYPES } from "@/config/types";
import { BookingModel } from "@/models/booking.model";
import { BookingDto } from "@/dtos/booking.dto";
@injectable()
export default class BookingService implements IBookingService {
  private readonly httpService: IHttpService;

  constructor(
    httpService = useContainer().get<IHttpService>(IOCTYPES.IHttpService)
  ) {
    this.httpService = httpService;
  }
  get(): Promise<AxiosResponse<Response<BookingDto[]>>> {
    const result = this.httpService
      .call()
      .get<BookingDto[], AxiosResponse<Response<BookingDto[]>>>(`/bookings`);
    return result;
  }

  getbyDate(
    p: BookingParams
  ): Promise<AxiosResponse<Response<BookingBaiscDto>>> {
    const result = this.httpService
      .call()
      .get<BookingBaiscDto, AxiosResponse<Response<BookingBaiscDto>>>(
        `/bookings/getbydate`,
        {
          params: p,
        }
      );
    return result;
  }
  post(model: BookingModel): Promise<AxiosResponse<Response<BookingDto>>> {
    const result = this.httpService
      .call()
      .post<BookingDto, AxiosResponse<Response<BookingDto>>>(
        `/bookings`,
        model
      );
    return result;
  }
}
