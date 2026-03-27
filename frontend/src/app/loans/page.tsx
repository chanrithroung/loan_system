"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { ProtectedPage } from "@/components/protected-page";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import { formatCurrency, formatDate } from "@/lib/format";
import { useSession } from "@/lib/session-context";
import { listLoans } from "@/services/loan-service";
import type { Loan } from "@/types";

const loanStatuses = ["", "PENDING", "APPROVED", "REJECTED", "DISBURSED", "CLOSED"];

export default function LoansPage() {
  const { loading: sessionLoading, session } = useSession();
  const [loans, setLoans] = useState<Loan[]>([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (sessionLoading || !session) {
      return;
    }

    const load = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await listLoans({ status: status || undefined });
        setLoans(data);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Unable to load loans");
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [session, sessionLoading, status]);

  return (
    <ProtectedPage>
      <div className="page-stack">
        <PageHeader
          title="Loans"
          description="Review applications, watch statuses change, and drill into repayment schedules."
          action={
            <Link className="button" href="/loans/new">
              Create loan
            </Link>
          }
        />

        <SectionCard title="Filter loans">
          <div className="search-row">
            <div className="field" style={{ width: "200px" }}>
               <select value={status} onChange={(event) => setStatus(event.target.value)}>
                 {loanStatuses.map((option) => (
                   <option key={option || "ALL"} value={option}>
                     {option || "All statuses"}
                   </option>
                 ))}
               </select>
            </div>
          </div>
          {error ? <div className="form-error">{error}</div> : null}
        </SectionCard>

        <SectionCard title="Loan list">
          {loading ? (
             <div className="flex items-center justify-center p-8">
               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
             </div>
          ) : loans.length === 0 ? (
            <EmptyState title="No loans found" description="Create a loan application to populate this list." />
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Loan Code</th>
                    <th>Customer</th>
                    <th>Principal</th>
                    <th>Monthly</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {loans.map((loan) => (
                    <tr key={loan.id}>
                      <td className="font-semibold text-primary">{loan.loanCode}</td>
                      <td className="font-semibold">{loan.customer.fullName}</td>
                      <td className="font-bold">{formatCurrency(loan.principalAmount)}</td>
                      <td className="font-bold">{formatCurrency(loan.monthlyPayment)}</td>
                      <td>
                        <StatusBadge status={loan.status} />
                      </td>
                      <td className="text-muted">{formatDate(loan.createdAt)}</td>
                      <td>
                        <Link className="button button-secondary text-sm" href={`/loans/${loan.id}`}>
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>
      </div>
    </ProtectedPage>
  );
}
