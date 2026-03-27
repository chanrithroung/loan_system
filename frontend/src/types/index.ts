export type UserRole = "ADMIN" | "LOAN_OFFICER";
export type LoanStatus = "PENDING" | "APPROVED" | "REJECTED" | "DISBURSED" | "CLOSED";
export type RepaymentStatus = "UNPAID" | "PAID" | "OVERDUE" | "PARTIAL";

export interface SessionUser {
  id: number;
  fullName: string;
  email: string;
  role: UserRole;
}

export interface SessionData {
  token: string;
  user: SessionUser;
}

export interface DashboardSummary {
  totalCustomers: number;
  totalActiveLoans: number;
  overdueLoansCount: number;
  totalCollectedAmount: number;
}

export interface Customer {
  id: number;
  customerCode: string;
  fullName: string;
  phone: string;
  email: string | null;
  address: string | null;
  dateOfBirth: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerPayload {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  dateOfBirth: string;
}

export interface LoanCustomerSummary {
  id: number;
  customerCode: string;
  fullName: string;
  phone: string;
  email: string | null;
}

export interface Loan {
  id: number;
  loanCode: string;
  customer: LoanCustomerSummary;
  principalAmount: number;
  interestRate: number;
  termMonths: number;
  monthlyPayment: number;
  totalPayment: number;
  totalPaid: number;
  outstandingBalance: number;
  status: LoanStatus;
  disbursementDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LoanPayload {
  customerId: number;
  principalAmount: number;
  interestRate: number;
  termMonths: number;
}

export interface Repayment {
  id: number;
  loanId: number;
  loanCode: string;
  customerName: string;
  installmentNumber: number;
  dueDate: string;
  amountDue: number;
  amountPaid: number;
  outstandingAmount: number;
  paidDate: string | null;
  status: RepaymentStatus;
}

export interface RecordRepaymentPayload {
  amount: number;
  paidDate?: string;
}

export interface ApiError {
  message?: string;
  validationErrors?: Record<string, string>;
}
