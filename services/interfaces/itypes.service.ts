import { AxiosResponse } from "axios";
import Response from "@/dtos/response";
import { TypesDto } from "@/dtos/types.dto";

export default interface ITypesService {
  get(): Promise<AxiosResponse<Response<TypesDto[]>>>;
}
