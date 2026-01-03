import { AxiosResponse } from "axios";
import Response from "@/dtos/response";
import { ResourceDto } from "@/dtos/resource.dto";

export default interface IResourceService {
  get(): Promise<AxiosResponse<Response<ResourceDto[]>>>;
}
