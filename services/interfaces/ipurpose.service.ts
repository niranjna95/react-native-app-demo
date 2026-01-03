import { AxiosResponse } from "axios";
import Response from "@/dtos/response";
import { PurposeDto } from "@/dtos/purpose.dto";

export default interface IPurposeService {
  get(): Promise<AxiosResponse<Response<PurposeDto[]>>>;
}
