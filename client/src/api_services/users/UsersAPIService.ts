import type { IUserService } from './IUsersAPIService';
import type { UserDto } from '../types/UserDto';

const API_BASE = '/api/v1/users';

class UserAPIService implements IUserService {
  async list(): Promise<UserDto[]> {
    const res = await fetch(API_BASE, {
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error('Failed to fetch users');
    return res.json();
  }

  async getById(id: number): Promise<UserDto> {
    const res = await fetch(`${API_BASE}/${id}`, {
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error('Failed to fetch user');
    return res.json();
  }
}

export const userService: IUserService = new UserAPIService();
