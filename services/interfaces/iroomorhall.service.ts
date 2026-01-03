import { AxiosResponse } from "axios";
import Response from "@/dtos/response";
import { RoomOrHallDto } from "@/dtos/roomOrHall.dto";

export default interface IRoomOrHallService {
  get(): Promise<AxiosResponse<Response<RoomOrHallDto[]>>>;
}
