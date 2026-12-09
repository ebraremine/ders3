import apiClient from './client';
import type { User } from '../types/campus-event';

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

function normalizeUser(raw: User & { id?: string }): User {
  return {
    _id: raw._id || raw.id || '',
    name: raw.name,
    email: raw.email,
  };
}

// Yeni kullanıcı kaydı (POST /auth/register)
export async function register(payload: RegisterPayload): Promise<AuthResponse> {
  const { data } = await apiClient.post('/auth/register', payload);
  return {
    token: data.token,
    user: data.user ? normalizeUser(data.user) : ({} as User),
  };
}

// Kullanıcı girişi (POST /auth/login)
export async function login(payload: LoginPayload): Promise<AuthResponse> {
  const { data } = await apiClient.post('/auth/login', payload);
  return {
    token: data.token,
    user: normalizeUser(data.user),
  };
}

// Token ile mevcut giriş yapmış kullanıcıyı getirir (GET /auth/me)
export async function getCurrentUser(): Promise<User> {
  const { data } = await apiClient.get('/auth/me');
  const rawUser = data.user ? data.user : data;
  return normalizeUser(rawUser);
}