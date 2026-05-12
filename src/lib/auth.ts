import { User, Role } from '@/types';
import { mockUsers, loginCredentials } from '@/data/mockData';

export const login = (id: string, password: string): User | null => {
  const cred = loginCredentials.find((c) => c.id === id && c.password === password);
  if (!cred) return null;
  return mockUsers.find((u) => u.id === cred.userId) ?? null;
};

export const saveSession = (user: User) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('lch_user', JSON.stringify(user));
  }
};

export const getSession = (): User | null => {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem('lch_user');
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
};

export const clearSession = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('lch_user');
  }
};

export const getRoleLabel = (role: Role): string => {
  const map: Record<Role, string> = {
    admin: '管理者',
    staff: '事務員',
    driver: 'ドライバー',
  };
  return map[role];
};
