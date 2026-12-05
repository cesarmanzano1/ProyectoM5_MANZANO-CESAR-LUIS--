// src/services/auth.service.ts
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../config/firebase";
import type { AuthUser, Role } from "../types/Auth.types";

const googleProvider = new GoogleAuthProvider();

export async function getUserProfile(
  uid: string,
  fallbackEmail = "",
  fallbackName?: string | null,
): Promise<AuthUser> {
  const userRef = doc(db, "users", uid);
  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) {
    const defaultUser: AuthUser = {
      uid,
      email: fallbackEmail,
      displayName: fallbackName ?? undefined,
      role: "customer",
    };
    await setDoc(userRef, {
      email: defaultUser.email,
      displayName: defaultUser.displayName ?? "",
      role: defaultUser.role,
      createdAt: serverTimestamp(),
    });
    return defaultUser;
  }

  const data = snapshot.data();
  const validRoles: Role[] = ["user", "customer", "admin"];
  const role: Role = validRoles.includes(data.role) ? data.role : "customer";

  return {
    uid,
    email: data.email ?? fallbackEmail,
    displayName: data.displayName ?? fallbackName ?? undefined,
    role,
  };
}

export async function signupService(
  email: string,
  password: string,
  fullName?: string,
  role: Role = "customer",
): Promise<AuthUser> {
  const credentials = await createUserWithEmailAndPassword(auth, email.trim(), password);
  const firebaseUser = credentials.user;

  if (fullName?.trim()) {
    await updateProfile(firebaseUser, { displayName: fullName.trim() });
  }

  const userRef = doc(db, "users", firebaseUser.uid);
  await setDoc(userRef, {
    email: firebaseUser.email ?? email.trim(),
    displayName: fullName?.trim() ?? "",
    role,
    createdAt: serverTimestamp(),
  });

  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email ?? email.trim(),
    displayName: fullName?.trim(),
    role,
  };
}

export async function signinService(email: string, password: string): Promise<AuthUser> {
  const credentials = await signInWithEmailAndPassword(auth, email.trim(), password);
  return getUserProfile(
    credentials.user.uid,
    credentials.user.email ?? email.trim(),
    credentials.user.displayName,
  );
}

export async function signinWithGoogleService(): Promise<AuthUser> {
  const credentials = await signInWithPopup(auth, googleProvider);
  return getUserProfile(
    credentials.user.uid,
    credentials.user.email ?? "",
    credentials.user.displayName,
  );
}

export async function logoutService(): Promise<void> {
  await signOut(auth);
}