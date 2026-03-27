import { apiRequest } from "@/services/api";
import type { Loan, LoanPayload, RecordRepaymentPayload, Repayment } from "@/types";

interface LoanFilters {
  status?: string;
  customerId?: number;
}

export function listLoans(filters: LoanFilters = {}) {
  const searchParams = new URLSearchParams();
  if (filters.status) {
    searchParams.set("status", filters.status);
  }
  if (filters.customerId) {
    searchParams.set("customerId", String(filters.customerId));
  }

  const suffix = searchParams.toString() ? `?${searchParams.toString()}` : "";
  return apiRequest<Loan[]>(`/loans${suffix}`);
}

export function getLoan(id: number) {
  return apiRequest<Loan>(`/loans/${id}`);
}

export function createLoan(payload: LoanPayload) {
  return apiRequest<Loan>("/loans", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateLoan(id: number, payload: LoanPayload) {
  return apiRequest<Loan>(`/loans/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function approveLoan(id: number) {
  return apiRequest<Loan>(`/loans/${id}/approve`, {
    method: "POST",
  });
}

export function rejectLoan(id: number) {
  return apiRequest<Loan>(`/loans/${id}/reject`, {
    method: "POST",
  });
}

export function disburseLoan(id: number, disbursementDate?: string) {
  return apiRequest<Loan>(`/loans/${id}/disburse`, {
    method: "POST",
    body: JSON.stringify(disbursementDate ? { disbursementDate } : {}),
  });
}

export function listLoanRepayments(id: number) {
  return apiRequest<Repayment[]>(`/loans/${id}/repayments`);
}

export function recordRepayment(id: number, payload: RecordRepaymentPayload) {
  return apiRequest<Repayment[]>(`/loans/${id}/repayments/pay`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
