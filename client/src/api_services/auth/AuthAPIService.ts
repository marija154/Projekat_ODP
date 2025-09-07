import axios from "axios";
import type { UserAuthDataDto } from "../types/UserAuthDataDto";

const API_URL = "http://localhost:4000/api/v1/auth";

const unwrap = (response: any): UserAuthDataDto => {
  // backend može vratiti { success, message, data } ili direktno DTO
  if (!response) return {} as UserAuthDataDto;
  if (response.data !== undefined) {
    // response je axios response; response.data može biti wrapper
    const payload = response.data;
    return payload.data ?? payload; // ako postoji payload.data uzmi njega, inače payload
  }
  return response as UserAuthDataDto;
};

export const authService = {
  login: async (username: string, password: string): Promise<UserAuthDataDto> => {
    try {
      const resp = await axios.post(`${API_URL}/prijava`, {
        korisnickoIme: username,
        lozinka: password,
      });
      return unwrap(resp);
    } catch (err: any) {
      // loguj za debug; možeš i baciti dalje ili vratiti prazan DTO
      console.error("authService.login error:", err?.response?.data ?? err);
      return {} as UserAuthDataDto;
    }
  },

  register: async (username: string, password: string, role: string): Promise<UserAuthDataDto> => {
    try {
      const resp = await axios.post(`${API_URL}/registracija`, {
        korisnickoIme: username,
        lozinka: password,
        uloga: role,
      });
      return unwrap(resp);
    } catch (err: any) {
      console.error("authService.register error:", err?.response?.data ?? err);
      return {} as UserAuthDataDto;
    }
  },
}

