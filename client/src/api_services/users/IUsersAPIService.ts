import type { UserDto } from '../types/UserDto';

export interface IUsersAPIService {
  list(): Promise<UserDto[]>;
  getById(id: number): Promise<UserDto>;
  delete(id: number): Promise<void>;
}