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
import { listRepayments } from "@/services/repayment-service";
import type { Repayment } from "@/types";

const statuses = ["", "UNPAID", "PARTIAL", "OVERDUE", "PAID"];

export default function RepaymentsPage() {
  const { loading: sessionLoading, session } = useSession();
  const [status, setStatus] = useState("");
  const [repayments, setRepayments] = useState<Repayment[]>([]);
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
        const data = await listRepayments(status);
        setRepayments(data);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Unable to load repayments");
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
          title="Repayments"
          description="A portfolio-wide installment view for unpaid, partial, and overdue items."
        />

        <SectionCard title="Filter repayments">
          <div className="search-row">
            <div className="field" style={{ width: "200px" }}>
               <select value={status} onChange={(event) => setStatus(event.target.value)}>
                 {statuses.map((option) => (
                   <option key={option || "ALL"} value={option}>
                     {option || "All statuses"}
                   </option>
                 ))}
               </select>
            </div>
          </div>
          {error ? <div className="form-error">{error}</div> : null}
        </SectionCard>

        <SectionCard title="Repayment ledger">
          {loading ? (
             <div className="flex items-center justify-center p-8">
               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
             </div>
          ) : repayments.length === 0 ? (
            <EmptyState title="No repayments found" description="Disbursed loans will appear here with their installment schedules." />
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Loan Code</th>
                    <th>Customer</th>
                    <th>Installment</th>
                    <th>Due Date</th>
                    <th>Amount Due</th>
                    <th>Paid</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {repayments.map((repayment) => (
                    <tr key={repayment.id}>
                      <td className="font-semibold text-primary">{repayment.loanCode}</td>
                      <td className="font-semibold">{repayment.customerName}</td>
                      <td>{repayment.installmentNumber}</td>
                      <td className="text-muted">{formatDate(repayment.dueDate)}</td>
                      <td className="font-bold">{formatCurrency(repayment.amountDue)}</td>
                      <td className="font-bold">{formatCurrency(repayment.amountPaid)}</td>
                      <td>
                        <StatusBadge status={repayment.status} />
                      </td>
                      <td>
                        <Link className="button button-secondary text-sm" href={`/loans/${repayment.loanId}`}>
                          Open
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
