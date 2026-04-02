import api from './api';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  name: string;
  role: 'worker' | 'manager';
}

export interface User {
  id: string;
  email: string;
  name?: string;
  role: 'worker' | 'manager';
}

export const authService = {
  login: async (payload: LoginPayload) => {
    const { data } = await api.post('/auth/login', payload);
    return data.data as { token: string; user: User };
  },

  register: async (payload: RegisterPayload) => {
    const { data } = await api.post('/auth/register', payload);
    return data.data as { token: string; user: User };
  },

  me: async () => {
    const { data } = await api.get('/auth/me');
    return data.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};