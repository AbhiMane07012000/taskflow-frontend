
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
  refreshAccessToken,
} from "@/lib/auth";
import { setAccessToken, clearAccessToken } from "@/lib/token-store";

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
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
    };
  }, []);

  function login(user: User, token: string) {
    setAccessToken(token);
    setAccessTokenState(token);
    setUser(user);
    setIsLoading(false);
  }

  function logout() {
    clearAccessToken();
    setAccessTokenState(null);
    setUser(null);
    setIsLoading(false);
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
