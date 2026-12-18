
import { api } from "@/lib/api";

import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  MeResponse,
  RefreshResponse,
} from "@/types/auth";

export async function registerUser(
  payload: RegisterRequest
): Promise<RegisterResponse> {
  const response = await api.post<RegisterResponse>(
    "/api/auth/register",
    payload
  );

  return response.data;
}

export async function loginUser(
  payload: LoginRequest
): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>(
    "/api/auth/login",
    payload
  );

  return response.data;
}

export async function getCurrentUser(
  accessToken: string
): Promise<MeResponse> {
  const response = await api.get<MeResponse>(
    "/api/auth/me",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return response.data;
}

export async function refreshAccessToken(): Promise<RefreshResponse> {
  const response = await api.post<RefreshResponse>(
    "/api/auth/refresh"
  );

  return response.data;
}

export async function logoutUser(
  accessToken: string
): Promise<{ message: string }> {
  const response = await api.post<{ message: string }>(
    "/api/auth/logout",
    {},
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return response.data;
}
