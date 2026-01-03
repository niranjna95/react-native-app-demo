export default interface IMiscellaneousService {
  getIpAddress(): Promise<string>;
  requestImageLibraryPermission(): Promise<boolean>;
}
