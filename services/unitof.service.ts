import { injectable } from "inversify";
import { IOCTYPES } from "@/config/types";
import { useContainer } from "inversify-react";

import IUnitOfService from "./interfaces/iunitof.service";
import IHttpService from "./interfaces/ihttp.service";
import IErrorHandlerService from "./interfaces/ierror-handler.service";
import IDateTimeService from "./interfaces/idatetime.service";
import IAccountService from "./interfaces/iaccount.service";
import IUserService from "./interfaces/iuser.service";
import IMiscellaneousService from "./interfaces/imiscellaneous.service";
import ICountryService from "./interfaces/icountry.service";
import IBookingService from "./interfaces/ibooking.service";
import IPurposeService from "./interfaces/ipurpose.service";
import ITypesService from "./interfaces/itypes.service";
import IRoomOrHallService from "./interfaces/iroomorhall.service";
import IResourceService from "./interfaces/iresource.service";

@injectable()
export default class UnitOfService implements IUnitOfService {
  public HttpService: IHttpService;
  public ErrorHandlerService: IErrorHandlerService;
  public DateTimeService: IDateTimeService;
  public AccountService: IAccountService;
  public UserService: IUserService;
  public MiscellaneousService: IMiscellaneousService;
  public CountryService: ICountryService;
  public BookingService: IBookingService;
  public PurposeService: IPurposeService;
  public Types: ITypesService;
  public RoomOrHall: IRoomOrHallService;
  public Resource: IResourceService;

  constructor(
    httpService = useContainer().get<IHttpService>(IOCTYPES.IHttpService),
    errorHandlerService = useContainer().get<IErrorHandlerService>(
      IOCTYPES.IErrorHandlerService
    ),
    dateTimeService = useContainer().get<IDateTimeService>(
      IOCTYPES.IDateTimeService
    ),
    accountService = useContainer().get<IAccountService>(
      IOCTYPES.IAccountService
    ),
    userService = useContainer().get<IUserService>(IOCTYPES.IUserService),
    miscellaneousService = useContainer().get<IMiscellaneousService>(
      IOCTYPES.IMiscellaneousService
    ),
    countryService = useContainer().get<ICountryService>(
      IOCTYPES.ICountryService
    ),
    bookingService = useContainer().get<IBookingService>(
      IOCTYPES.IBookingService
    ),
    purposeService = useContainer().get<IPurposeService>(
      IOCTYPES.IPurposeService
    ),
    typesService = useContainer().get<ITypesService>(IOCTYPES.ITypesService),
    roomOrHallService = useContainer().get<IRoomOrHallService>(
      IOCTYPES.IRoomOrHallService
    ),
    resourceService = useContainer().get<IResourceService>(
      IOCTYPES.IResourceService
    )
  ) {
    this.HttpService = httpService;
    this.ErrorHandlerService = errorHandlerService;
    this.DateTimeService = dateTimeService;
    this.AccountService = accountService;
    this.UserService = userService;
    this.MiscellaneousService = miscellaneousService;
    this.CountryService = countryService;
    this.BookingService = bookingService;
    this.PurposeService = purposeService;
    this.Types = typesService;
    this.RoomOrHall = roomOrHallService;
    this.Resource = resourceService;
  }
}
