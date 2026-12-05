// src/contexts/auth/AuthContext.ts
import { createContext } from "react";
import type { AuthUser, Role } from "../../types/Auth.types";

export interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  role: Role | "guest";
  isAdmin: boolean;
  canBuy: boolean;
  signup: (email: string, password: string, fullName?: string) => Promise<AuthUser>;
  signin: (email: string, password: string) => Promise<AuthUser>;
  signinWithGoogle: () => Promise<AuthUser>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);