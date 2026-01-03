import { CountryDto, StateDto } from '@/dtos/country.dto';
import Response from '@/dtos/response';
import { AxiosResponse } from 'axios';

export default interface ICountryService {
  getAllCountries(): Promise<AxiosResponse<Response<CountryDto[]>>>;
  getAllStates(): Promise<AxiosResponse<Response<StateDto[]>>>;
}
