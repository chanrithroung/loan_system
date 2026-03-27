import { apiRequest } from "@/services/api";
import type { Customer, CustomerPayload } from "@/types";

function normalizePayload(payload: CustomerPayload) {
  return {
    fullName: payload.fullName.trim(),
    phone: payload.phone.trim(),
    email: payload.email.trim() || null,
    address: payload.address.trim() || null,
    dateOfBirth: payload.dateOfBirth || null,
  };
}

export function listCustomers(query = "") {
  const suffix = query ? `?q=${encodeURIComponent(query)}` : "";
  return apiRequest<Customer[]>(`/customers${suffix}`);
}

export function getCustomer(id: number) {
  return apiRequest<Customer>(`/customers/${id}`);
}

export function createCustomer(payload: CustomerPayload) {
  return apiRequest<Customer>("/customers", {
    method: "POST",
    body: JSON.stringify(normalizePayload(payload)),
  });
}

export function updateCustomer(id: number, payload: CustomerPayload) {
  return apiRequest<Customer>(`/customers/${id}`, {
    method: "PUT",
    body: JSON.stringify(normalizePayload(payload)),
  });
}
