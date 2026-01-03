import { injectable } from 'inversify';
import axios, { AxiosResponse } from 'axios';
import Response from '@/dtos/response';
import IErrorHandlerService from './interfaces/ierror-handler.service';
import PlainDto from '@/dtos/plain.dto';

@injectable()
export default class ErrorHandlerService implements IErrorHandlerService {
  constructor() {}

  getErrorMessage<T>(error: AxiosResponse<Response<T>>): string {
    try {
      if (axios.isAxiosError(error)) {
        const actualError: Response<T> = error.response?.data;

        if (actualError) {
          if (actualError.errors) return actualError.errors.join('<br/>');
          else if (actualError.message) return actualError.message;
          else if (actualError.data) {
            return actualError.data as string;
          } else {
            return actualError as unknown as string;
          }
        }
      } else {
        if (error?.data) {
          const actualError: Response<T> = error?.data;

          if (actualError) {
            if (actualError.errors) return actualError.errors.join('<br/>');
            else if (actualError.message) return actualError.message;
            else if (actualError.data) {
              return actualError.data as string;
            } else {
              return actualError as unknown as string;
            }
          } else {
            const castedError = error.data as Response<PlainDto>;
            if (castedError.data) return castedError.errors.join('<br/>');
            else if (castedError.message) return castedError.message;
          }
        } else {
          if (typeof error.data === 'string') {
            return error.data;
          }

          const castedError = error.data as Response<PlainDto>;

          if (castedError) {
            if (castedError.data) return castedError.errors.join('<br/>');
            else if (castedError.message) return castedError.message;
          } else {
            const formattedError = error as unknown as Response<PlainDto>;
            if (formattedError.errors) return formattedError.errors.join('<br/>');
            else if (formattedError.message) return formattedError.message;
          }
        }
      }
      return 'Some error occured';
    } catch (err) {
      return 'Some error occured.';
    }
  }
}
