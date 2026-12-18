
import axios, { type InternalAxiosRequestConfig } from "axios";
import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from "@/lib/token-store";

declare module "axios" {
  interface InternalAxiosRequestConfig {
    authRetryAttempted?: boolean;
  }
}

let refreshRequest: Promise<string> | null = null;

function publishAuthEvent(name: string, token?: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(name, { detail: { token } }));
  }
}

export async function refreshSession(): Promise<string> {
  if (!refreshRequest) {
    refreshRequest = api
      .post<{ accessToken: string }>("/api/auth/refresh")
      .then(({ data }) => {
        setAccessToken(data.accessToken);
        publishAuthEvent("auth:token-refreshed", data.accessToken);
        return data.accessToken;
      })
      .catch((error: unknown) => {
        clearAccessToken();
        publishAuthEvent("auth:session-expired");
        throw error;
      })
      .finally(() => {
        refreshRequest = null;
      });
  }

  return refreshRequest;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_URL is not configured");
}

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
  timeout: 15000,
});

// Attach access token automatically to API requests.
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error) || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const request = error.config;
    const requestUrl = request?.url ?? "";
    const isAuthEndpoint = requestUrl.includes("/api/auth/");
    const hadAccessToken = Boolean(request?.headers?.get("Authorization"));

    if (!request || isAuthEndpoint || !hadAccessToken || request.authRetryAttempted) {
      return Promise.reject(error);
    }

    request.authRetryAttempted = true;

    try {
      const token = await refreshSession();
      request.headers.Authorization = `Bearer ${token}`;
      return api(request);
    } catch {
      return Promise.reject(error);
    }
  }
);
