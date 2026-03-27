import { clearSession, readSession } from "@/lib/storage";
import type { ApiError } from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080/api";

type RequestOptions = RequestInit & {
  skipAuth?: boolean;
};

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { skipAuth, headers, body, ...rest } = options;
  const session = readSession();

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...(skipAuth ? {} : session?.token ? { Authorization: `Bearer ${session.token}` } : {}),
      ...(headers ?? {}),
    },
    body: body ? body : undefined,
  });

  const contentType = response.headers.get("content-type") ?? "";
  const payload = contentType.includes("application/json")
    ? ((await response.json()) as ApiError | T)
    : await response.text();

  if (!response.ok) {
    if (response.status === 401) {
      clearSession();
    }

    const errorPayload = (typeof payload === "string" ? {} : payload) as ApiError;
    const message =
      typeof payload === "string"
        ? payload
        : errorPayload.message ||
          (errorPayload.validationErrors
            ? Object.values(errorPayload.validationErrors).join(", ")
            : "Request failed");

    throw new Error(message);
  }

  return payload as T;
}
