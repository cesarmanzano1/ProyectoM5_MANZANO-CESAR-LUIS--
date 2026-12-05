//src/types/Auth.types.ts
export type Role = "user" | "customer" | "admin";

export interface AuthUser {
  uid: string;
  email: string;
  displayName?: string;
  role: Role;
}