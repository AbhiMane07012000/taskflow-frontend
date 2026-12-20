
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import axios from "axios";
import { useQueryClient } from "@tanstack/react-query";

import type { User } from "@/types/auth";
import { getCurrentUser, logoutUser } from "@/lib/auth";
import { refreshAccessToken, setAuthFailureHandler } from "@/lib/api";
import { getErrorMessage } from "@/lib/error-message";
import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from "@/lib/token-store";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  authError: string | null;
  login: (user: User, token: string) => void;
  logout: () => Promise<void>;
}

interface AuthProviderProps {
  children: ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: AuthProviderProps) {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const clearSession = useCallback((message?: string) => {
    clearAccessToken();
    setUser(null);
    setIsLoading(false);
    setAuthError(message ?? null);
    queryClient.clear();
  }, [queryClient]);

  useEffect(() => {
    let isMounted = true;
    const handleAuthFailure = () => {
      clearSession("Your session expired. Please sign in again.");
    };

    setAuthFailureHandler(handleAuthFailure);

    async function restoreSession() {
      try {
        const tokenResponse = await refreshAccessToken();
        const token = tokenResponse.accessToken;

        const userResponse = await getCurrentUser(token);

        if (isMounted) {
          setUser(userResponse.user);
          setAuthError(null);
        }
      } catch (error) {
        clearAccessToken();

        if (isMounted) {
          setUser(null);

          if (
            !axios.isAxiosError(error) ||
            (error.response?.status !== 401 && error.response?.status !== 403)
          ) {
            setAuthError(
              getErrorMessage(error, "Unable to restore your session."),
            );
          }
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
      setAuthFailureHandler(null);
    };
  }, [clearSession]);

  function login(user: User, token: string) {
    queryClient.clear();
    setAccessToken(token);
    setUser(user);
    setIsLoading(false);
    setAuthError(null);
  }

  async function logout() {
    const token = getAccessToken();

    try {
      if (token) {
        await logoutUser(token);
      }
    } catch (error) {
      clearSession(getErrorMessage(error, "Unable to complete server logout."));
      return;
    }

    clearSession();
  }

  const value: AuthContextType = {
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    authError,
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
