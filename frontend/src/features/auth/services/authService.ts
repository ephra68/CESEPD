import { post } from '../../../services/api';
import type { LoginCredentials, LoginResponse, User } from '../../../types';

export const authService = {
  login: (credentials: LoginCredentials) =>
    post<LoginResponse>('/auth/login', credentials),

  logout: () =>
    post<void>('/auth/logout'),

  me: () =>
    post<User>('/auth/me'),
};