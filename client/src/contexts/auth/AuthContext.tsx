import { createContext, useState, useContext, type ReactNode } from 'react';
import { authService } from '../../api_services/auth/AuthAPIService';
import type { UserAuthDataDto } from '../../api_services/types/UserAuthDataDto';

interface AuthContextType {
  user: UserAuthDataDto | null;
  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, password: string, role?: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface Props {
  children: ReactNode;
}

export const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<UserAuthDataDto | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? (JSON.parse(saved) as UserAuthDataDto) : null;
  });

const persistUser = (u: UserAuthDataDto | null) => {
  if (u) {
    localStorage.setItem('user', JSON.stringify(u));
    if (u.token) localStorage.setItem('token', u.token);
  } else {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }
};

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      const res = await authService.login(username, password);
      if (res && (res.id || res.token)) {
        setUser(res);
        persistUser(res);
        return true;
      }
      return false;
    } catch (err) {
      console.error('login error', err);
      return false;
    }
  };

  const register = async (username: string, password: string, role: string = 'USER'): Promise<boolean> => {
    try {
      const res = await authService.register(username, password, role);
      if (res && (res.id || res.token)) {
        setUser(res);
        persistUser(res);
        return true;
      }
      return false;
    } catch (err) {
      console.error('register error', err);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    persistUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};