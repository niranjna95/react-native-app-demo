import IAccountService from "./iaccount.service";
import IBookingService from "./ibooking.service";
import ICountryService from "./icountry.service";
import IDateTimeService from "./idatetime.service";
import IErrorHandlerService from "./ierror-handler.service";
import IHttpService from "./ihttp.service";
import IMiscellaneousService from "./imiscellaneous.service";
import IPurposeService from "./ipurpose.service";
import IRoomOrHallService from "./iroomorhall.service";
import ITypesService from "./itypes.service";
import IUserService from "./iuser.service";
import IResourceService from "./iresource.service";

export default interface IUnitOfService {
  HttpService: IHttpService;
  ErrorHandlerService: IErrorHandlerService;
  DateTimeService: IDateTimeService;
  AccountService: IAccountService;
  UserService: IUserService;
  MiscellaneousService: IMiscellaneousService;
  CountryService: ICountryService;
  BookingService: IBookingService;
  PurposeService: IPurposeService;
  Types: ITypesService;
  RoomOrHall: IRoomOrHallService;
  Resource: IResourceService;
}
