
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { User } from "@/types/auth";
import {
  getCurrentUser,
  logoutUser,
  refreshAccessToken,
} from "@/lib/auth";
import axios from "axios";
import { setAccessToken, clearAccessToken } from "@/lib/token-store";

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User, token: string) => void;
  logout: () => Promise<void>;
}

interface AuthProviderProps {
  children: ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessTokenState] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    function handleTokenRefreshed(event: Event) {
      const token = (event as CustomEvent<{ token?: string }>).detail?.token;
      if (isMounted && token) setAccessTokenState(token);
    }

    function handleSessionExpired() {
      clearAccessToken();
      if (isMounted) {
        setAccessTokenState(null);
        setUser(null);
      }
    }

    window.addEventListener("auth:token-refreshed", handleTokenRefreshed);
    window.addEventListener("auth:session-expired", handleSessionExpired);

    async function restoreSession() {
      try {
        const tokenResponse = await refreshAccessToken();
        const token = tokenResponse.accessToken;

        setAccessToken(token);

        const userResponse = await getCurrentUser(token);

        if (isMounted) {
          setAccessTokenState(token);
          setUser(userResponse.user);
        }
      } catch {
        clearAccessToken();

        if (isMounted) {
          setAccessTokenState(null);
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    restoreSession();

    return () => {
      isMounted = false;
      window.removeEventListener("auth:token-refreshed", handleTokenRefreshed);
      window.removeEventListener("auth:session-expired", handleSessionExpired);
    };
  }, []);

  function login(user: User, token: string) {
    setAccessToken(token);
    setAccessTokenState(token);
    setUser(user);
    setIsLoading(false);
  }

  async function logout() {
    const token = accessToken;

    try {
      if (token) {
        try {
          await logoutUser(token);
        } catch (error) {
          if (!axios.isAxiosError(error) || error.response?.status !== 401) {
            throw error;
          }

          const refreshed = await refreshAccessToken();
          setAccessToken(refreshed.accessToken);
          await logoutUser(refreshed.accessToken);
        }
      }
    } finally {
      clearAccessToken();
      setAccessTokenState(null);
      setUser(null);
      setIsLoading(false);
    }
  }

  const value: AuthContextType = {
    user,
    accessToken,
    isAuthenticated: Boolean(user && accessToken),
    isLoading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
