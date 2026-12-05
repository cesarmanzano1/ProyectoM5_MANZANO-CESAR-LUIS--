// src/contexts/auth/AuthProvider.tsx
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../config/firebase";
import {
  getUserProfile,
  logoutService,
  signinService,
  signinWithGoogleService,
  signupService,
} from "../../services/auth.service";
import type { AuthUser } from "../../types/Auth.types";
import { AuthContext, type AuthContextValue } from "./AuthContext";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      const uid = firebaseUser.uid;
      const email = firebaseUser.email ?? "";
      const displayName = firebaseUser.displayName ?? undefined;

      try {
        const profile = await getUserProfile(uid, email, displayName);
        setUser(profile);
      } catch (error) {
        console.error("Error al cargar perfil de usuario:", error);
        setUser({
          uid,
          email,
          displayName,
          role: "customer",
        });
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const signup = useCallback(async (email: string, password: string, fullName?: string) => {
    const profile = await signupService(email, password, fullName, "customer");
    setUser(profile);
    return profile;
  }, []);

  const signin = useCallback(async (email: string, password: string) => {
    const profile = await signinService(email, password);
    setUser(profile);
    return profile;
  }, []);

  const signinWithGoogle = useCallback(async () => {
    const profile = await signinWithGoogleService();
    setUser(profile);
    return profile;
  }, []);

  const logout = useCallback(async () => {
    await logoutService();
    setUser(null);
  }, []);

  const role = user?.role ?? "guest";
  const isAdmin = user?.role === "admin";
  const canBuy = user?.role === "customer" || user?.role === "admin";

  const value: AuthContextValue = useMemo(
    () => ({
      user,
      loading,
      role,
      isAdmin,
      canBuy,
      signup,
      signin,
      signinWithGoogle,
      logout,
    }),
    [user, loading, role, isAdmin, canBuy, signup, signin, signinWithGoogle, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}