export interface UserAuthDataDto {
  id?: number;
  korisnickoIme?: string;
  uloga?: "ADMIN" | "USER";
  token?: string;
  success?: boolean;
  message?: string;
}
