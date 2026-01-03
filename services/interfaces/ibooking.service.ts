import BookingParams from "@/params/booking.params";
import { AxiosResponse } from "axios";
import Response from "@/dtos/response";
import { BookingBaiscDto } from "@/dtos/bookingBasic.dto";
import { BookingModel } from "@/models/booking.model";
import { BookingDto } from "@/dtos/booking.dto";
export default interface IBookingService {
  get(): Promise<AxiosResponse<Response<BookingDto[]>>>;
  getbyDate(
    p: BookingParams
  ): Promise<AxiosResponse<Response<BookingBaiscDto>>>;
  post(model: BookingModel): Promise<AxiosResponse<Response<BookingDto>>>;
}
