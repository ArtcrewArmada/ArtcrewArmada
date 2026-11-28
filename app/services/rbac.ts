export type UserRole = "super_admin" | "admin" | "operator" | "member" | "guest";

export interface SessionUser {
  email: string;
  name: string;
  role: UserRole;
}

export function canAccessAdmin(role?: UserRole): boolean {
  return role === "super_admin" || role === "admin" || role === "operator";
}

export function canManageRoles(role?: UserRole): boolean {
  return role === "super_admin" || role === "admin";
}
