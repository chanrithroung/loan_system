import { apiRequest } from "@/services/api";
import type { Repayment } from "@/types";

export function listRepayments(status = "") {
  const suffix = status ? `?status=${encodeURIComponent(status)}` : "";
  return apiRequest<Repayment[]>(`/repayments${suffix}`);
}
