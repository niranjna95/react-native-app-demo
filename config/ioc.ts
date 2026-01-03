import { Container } from "inversify";
import { IOCTYPES } from "./types";

import IUnitOfService from "@/services/interfaces/iunitof.service";
import IHttpService from "@/services/interfaces/ihttp.service";
import IErrorHandlerService from "@/services/interfaces/ierror-handler.service";
import IDateTimeService from "@/services/interfaces/idatetime.service";
import IAccountService from "@/services/interfaces/iaccount.service";
import IUserService from "@/services/interfaces/iuser.service";
import IMiscellaneousService from "@/services/interfaces/imiscellaneous.service";
import ICountryService from "@/services/interfaces/icountry.service";

import UnitOfService from "@/services/unitof.service";
import HttpService from "@/services/http.service";
import ErrorHandlerService from "@/services/error-handler.service";
import DateTimeService from "@/services/datetime.service";
import AccountService from "@/services/account.service";
import UserService from "@/services/user.service";
import MiscellaneousService from "@/services/miscellaneous.service";
import CountryService from "@/services/country.service";
import BookingService from "@/services/booking.service";
import IBookingService from "@/services/interfaces/ibooking.service";
import IPurposeService from "@/services/interfaces/ipurpose.service";
import PurposeService from "@/services/purpose.service";
import IRoomOrHallService from "@/services/interfaces/iroomorhall.service";
import RoomOrHallService from "@/services/roomorhall.service";
import TypesService from "@/services/types.service";
import ITypesService from "@/services/interfaces/itypes.service";
import IResourceService from "@/services/interfaces/iresource.service";
import ResourceService from "@/services/resource.service";

const container = new Container();

container.bind<IUnitOfService>(IOCTYPES.IUnitOfService).to(UnitOfService);
container.bind<IHttpService>(IOCTYPES.IHttpService).to(HttpService);
container
  .bind<IErrorHandlerService>(IOCTYPES.IErrorHandlerService)
  .to(ErrorHandlerService);
container.bind<IDateTimeService>(IOCTYPES.IDateTimeService).to(DateTimeService);
container.bind<IAccountService>(IOCTYPES.IAccountService).to(AccountService);
container.bind<IUserService>(IOCTYPES.IUserService).to(UserService);
container
  .bind<IMiscellaneousService>(IOCTYPES.IMiscellaneousService)
  .to(MiscellaneousService);
container.bind<ICountryService>(IOCTYPES.ICountryService).to(CountryService);
container.bind<IBookingService>(IOCTYPES.IBookingService).to(BookingService);
container.bind<IPurposeService>(IOCTYPES.IPurposeService).to(PurposeService);
container.bind<ITypesService>(IOCTYPES.ITypesService).to(TypesService);
container
  .bind<IRoomOrHallService>(IOCTYPES.IRoomOrHallService)
  .to(RoomOrHallService);
container.bind<IResourceService>(IOCTYPES.IResourceService).to(ResourceService);
export { container };
