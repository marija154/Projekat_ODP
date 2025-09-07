export interface UserDto {
  id: number;
  username: string;
  role: 'USER' | 'ADMIN';
}