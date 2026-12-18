
export type UserRole = "SUPER_ADMIN" | "ADMIN" | "USER";

export interface User {
  id: string;
  email: string;
  username: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  role: "USER";
}

export interface LoginResponse {
  accessToken: string;
}

export interface RegisterResponse {
  message: string;
  data: {
    UserId: string;
  };
}

export interface MeResponse {
  user: User;
}

export interface RefreshResponse {
  accessToken: string;
}
