import { apiRequest } from "@/services/api";
import type { SessionData, SessionUser } from "@/types";

export function login(email: string, password: string) {
  return apiRequest<SessionData>("/auth/login", {
    method: "POST",
    skipAuth: true,
    body: JSON.stringify({ email, password }),
  });
}

export function me() {
  return apiRequest<SessionUser>("/auth/me");
}
