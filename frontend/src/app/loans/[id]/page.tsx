"use client";

import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { EmptyState } from "@/components/empty-state";
import { LoanForm } from "@/components/loan-form";
import { PageHeader } from "@/components/page-header";
import { ProtectedPage } from "@/components/protected-page";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import { formatCurrency, formatDate } from "@/lib/format";
import { useSession } from "@/lib/session-context";
import { listCustomers } from "@/services/customer-service";
import {
  approveLoan,
  disburseLoan,
  getLoan,
  listLoanRepayments,
  recordRepayment,
  rejectLoan,
  updateLoan,
} from "@/services/loan-service";
import type { Customer, Loan, LoanPayload, Repayment } from "@/types";

export default function LoanDetailPage() {
  const params = useParams<{ id: string }>();
  const loanId = Number(params.id);
  const { loading: sessionLoading, session } = useSession();

  const [loan, setLoan] = useState<Loan | null>(null);
  const [repayments, setRepayments] = useState<Repayment[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [error, setError] = useState("");

  const isAdmin = session?.user.role === "ADMIN";

  const loadLoan = async () => {
    setLoading(true);
    setError("");

    try {
      const [loanData, repaymentData, customerData] = await Promise.all([
        getLoan(loanId),
        listLoanRepayments(loanId),
        listCustomers(),
      ]);
      setLoan(loanData);
      setRepayments(repaymentData);
      setCustomers(customerData);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load loan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (sessionLoading || !session) {
      return;
    }

    if (Number.isNaN(loanId)) {
      setError("Invalid loan id");
      setLoading(false);
      return;
    }

    void loadLoan();
  }, [loanId, session, sessionLoading]);

  const overdueCount = useMemo(
    () => repayments.filter((repayment) => repayment.status === "OVERDUE").length,
    [repayments],
  );

  const handleAction = async (action: "approve" | "reject" | "disburse") => {
    if (!loan) {
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      if (action === "approve") {
        await approveLoan(loan.id);
      }
      if (action === "reject") {
        await rejectLoan(loan.id);
      }
      if (action === "disburse") {
        await disburseLoan(loan.id);
      }
      await loadLoan();
    } catch (actionError) {
      setError(actionError instanceof Error ? actionError.message : "Unable to update loan");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async (payload: LoanPayload) => {
    if (!loan) {
      return;
    }

    setSubmitting(true);
    try {
      await updateLoan(loan.id, payload);
      setShowEdit(false);
      await loadLoan();
    } finally {
      setSubmitting(false);
    }
  };

  const handlePayment = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!loan) {
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const repaymentData = await recordRepayment(loan.id, {
        amount: Number(paymentAmount),
        paidDate: paymentDate || undefined,
      });
      const refreshedLoan = await getLoan(loan.id);
      setRepayments(repaymentData);
      setLoan(refreshedLoan);
      setPaymentAmount("");
      setPaymentDate("");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to record repayment");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ProtectedPage>
      <div className="page-stack">
        <PageHeader
          title={loan ? `Loan ${loan.loanCode}` : "Loan detail"}
          description="Review the application, update terms while pending, and manage the repayment lifecycle."
          backHref="/loans"
          action={
            loan && isAdmin && (
              <div className="flex gap-2">
                {loan.status === "PENDING" && (
                  <>
                    <button className="button" disabled={submitting} onClick={() => void handleAction("approve")} type="button">
                      Approve
                    </button>
                    <button className="button button-secondary" style={{ backgroundColor: "rgba(255, 62, 29, 0.1)", color: "var(--danger)" }} disabled={submitting} onClick={() => void handleAction("reject")} type="button">
                      Reject
                    </button>
                  </>
                )}
                {loan.status === "APPROVED" && (
                  <button className="button" disabled={submitting} onClick={() => void handleAction("disburse")} type="button">
                    Disburse Loan
                  </button>
                )}
              </div>
            )
          }
        />

        {error ? <div className="form-error">{error}</div> : null}

        {loading ? (
          <div className="flex items-center justify-center p-12">
             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : !loan ? (
          <EmptyState title="Loan not found" description="The requested loan could not be loaded." />
        ) : (
          <>
            <div className="grid grid-cols-4 gap-6 mb-6">
              <div className="card">
                <span className="text-xs text-muted uppercase font-semibold">Principal</span>
                <h4 className="text-xl font-bold mt-1">{formatCurrency(loan.principalAmount)}</h4>
                <p className="text-xs mt-1">Original loan amount</p>
              </div>
              <div className="card">
                <span className="text-xs text-muted uppercase font-semibold">Total Payable</span>
                <h4 className="text-xl font-bold mt-1">{formatCurrency(loan.totalPayment)}</h4>
                <p className="text-xs mt-1">Principal + interest</p>
              </div>
              <div className="card">
                <span className="text-xs text-muted uppercase font-semibold">Collected</span>
                <h4 className="text-xl font-bold mt-1 text-success">{formatCurrency(loan.totalPaid)}</h4>
                <p className="text-xs mt-1">Payments posted</p>
              </div>
              <div className="card">
                <span className="text-xs text-muted uppercase font-semibold">Outstanding</span>
                <h4 className="text-xl font-bold mt-1 text-danger">{formatCurrency(loan.outstandingBalance)}</h4>
                <p className="text-xs mt-1">{overdueCount} overdue items</p>
              </div>
            </div>

            <div className="dashboard-grid">
              <SectionCard title="Loan Information">
                <dl className="detail-list">
                  <div>
                    <dt>Status</dt>
                    <dd><StatusBadge status={loan.status} /></dd>
                  </div>
                  <div>
                    <dt>Interest Rate</dt>
                    <dd>{loan.interestRate}% Flat</dd>
                  </div>
                  <div>
                    <dt>Term</dt>
                    <dd>{loan.termMonths} Months</dd>
                  </div>
                  <div>
                    <dt>Monthly Payment</dt>
                    <dd className="text-primary">{formatCurrency(loan.monthlyPayment)}</dd>
                  </div>
                  <div>
                    <dt>Disbursement Date</dt>
                    <dd>{formatDate(loan.disbursementDate) || "Pending"}</dd>
                  </div>
                  <div>
                    <dt>Created At</dt>
                    <dd>{formatDate(loan.createdAt)}</dd>
                  </div>
                </dl>

                {loan.status === "PENDING" ? (
                  <div className="mt-4 pt-4 border-t">
                    <button className="button button-secondary text-sm" onClick={() => setShowEdit((current) => !current)} type="button">
                      {showEdit ? "Cancel Editing" : "Edit Loan Terms"}
                    </button>
                  </div>
                ) : null}
              </SectionCard>

              <SectionCard title="Customer Summary">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold text-lg">
                      {loan.customer.fullName[0]}
                   </div>
                   <div>
                      <h5 className="font-bold text-heading">{loan.customer.fullName}</h5>
                      <p className="text-sm">{loan.customer.customerCode}</p>
                   </div>
                </div>
                <dl className="detail-list">
                  <div>
                    <dt>Phone Number</dt>
                    <dd>{loan.customer.phone}</dd>
                  </div>
                  <div>
                    <dt>Email Address</dt>
                    <dd>{loan.customer.email || "N/A"}</dd>
                  </div>
                </dl>
                <div className="mt-4 pt-4 border-t">
                  <Link className="text-primary text-sm font-semibold hover:underline" href="/customers">
                    View Full Profile
                  </Link>
                </div>
              </SectionCard>
            </div>

            {showEdit ? (
              <SectionCard title="Update loan terms" description="Pending applications can be corrected before approval.">
                <LoanForm
                  key={loan.id}
                  customers={customers}
                  initialValues={{
                    customerId: loan.customer.id,
                    principalAmount: loan.principalAmount,
                    interestRate: loan.interestRate,
                    termMonths: loan.termMonths,
                  }}
                  onSubmit={handleUpdate}
                  submitLabel="Save loan changes"
                  submitting={submitting}
                />
              </SectionCard>
            ) : null}

            {loan.status === "DISBURSED" ? (
              <SectionCard title="Record repayment" description="Post incoming payments against the earliest outstanding installments.">
                <form className="form-grid compact-form" onSubmit={handlePayment}>
                  <label className="field">
                    <span>Payment amount</span>
                    <input
                      min="0.01"
                      required
                      step="0.01"
                      type="number"
                      value={paymentAmount}
                      onChange={(event) => setPaymentAmount(event.target.value)}
                    />
                  </label>

                  <label className="field">
                    <span>Paid date</span>
                    <input type="date" value={paymentDate} onChange={(event) => setPaymentDate(event.target.value)} />
                  </label>

                  <div className="field-full form-actions">
                    <button className="button" disabled={submitting} type="submit">
                      {submitting ? "Posting..." : "Record payment"}
                    </button>
                  </div>
                </form>
              </SectionCard>
            ) : null}

            <SectionCard title="Repayment schedule" description="The schedule generated after disbursement plus live payment tracking.">
              {repayments.length === 0 ? (
                <EmptyState
                  title="No repayment schedule yet"
                  description="Approve and disburse the loan to generate installment records."
                />
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Due date</th>
                        <th>Amount due</th>
                        <th>Paid</th>
                        <th>Outstanding</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {repayments.map((repayment) => (
                        <tr key={repayment.id}>
                          <td>{repayment.installmentNumber}</td>
                          <td>{formatDate(repayment.dueDate)}</td>
                          <td>{formatCurrency(repayment.amountDue)}</td>
                          <td>{formatCurrency(repayment.amountPaid)}</td>
                          <td>{formatCurrency(repayment.outstandingAmount)}</td>
                          <td>
                            <StatusBadge status={repayment.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </SectionCard>
          </>
        )}
      </div>
    </ProtectedPage>
  );
}
