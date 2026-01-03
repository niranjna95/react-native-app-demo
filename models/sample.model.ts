export default interface SampleModel {
  username: string;
  password: string;
  name: string;
  email: string;
  phone: string;
  age?: number;
  gender: string;
  addressLine1: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  zipcode?: string;
  country?: string;
  status?: boolean;
  agreeToTerms?: boolean;
  courses?: (string | undefined)[];
  services?: (string | undefined)[];
}