import { injectable } from 'inversify';
import { AxiosResponse } from 'axios';
import { IOCTYPES } from '@/config/types';
import { useContainer } from 'inversify-react';
import IHttpService from './interfaces/ihttp.service';
import Response from '@/dtos/response';
import ICountryService from './interfaces/icountry.service';
import { CountryDto, StateDto } from '@/dtos/country.dto';

@injectable()
export default class CountryService implements ICountryService {
  private readonly httpService: IHttpService;

  constructor(httpService = useContainer().get<IHttpService>(IOCTYPES.IHttpService)) {
    this.httpService = httpService;
  }

  getAllCountries(): Promise<AxiosResponse<Response<CountryDto[]>>> {
    const result = this.httpService.call().get<CountryDto[], AxiosResponse<Response<CountryDto[]>>>('/country');
    return result;
  }

  getAllStates(): Promise<AxiosResponse<Response<StateDto[]>>> {
    const result = this.httpService.call().get<StateDto[], AxiosResponse<Response<StateDto[]>>>('/states');
    return result;
  }
}
