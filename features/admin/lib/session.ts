/**
 * @edit-guide
 * The signed-in staff member, shared from AdminShell to dashboard pages.
 */
"use client";

import { createContext, useContext } from "react";
import type { User } from "@netlify/identity";

export const AdminUserContext = createContext<User | null>(null);

export function useAdminUser() {
  const user = useContext(AdminUserContext);
  if (!user) throw new Error("useAdminUser must be used inside AdminShell");
  return user;
}

export function displayName(user: User) {
  return user.name || user.email?.split("@")[0] || "there";
}
