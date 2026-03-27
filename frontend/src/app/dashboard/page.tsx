"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Users, 
  Banknote, 
  AlertTriangle, 
  DollarSign,
  TrendingUp,
  MoreVertical
} from "lucide-react";

import { ProtectedPage } from "@/components/protected-page";
import { StatusBadge } from "@/components/status-badge";
import { formatCurrency, formatDate } from "@/lib/format";
import { useSession } from "@/lib/session-context";
import { getDashboardSummary } from "@/services/dashboard-service";
import { listLoans } from "@/services/loan-service";
import type { DashboardSummary, Loan } from "@/types";

// New Components
import { CongratulationsCard } from "@/components/dashboard/CongratulationsCard";
import { StatisticsCard } from "@/components/dashboard/StatisticsCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { OrderStatistics } from "@/components/dashboard/OrderStatistics";

export default function DashboardPage() {
  const { loading: sessionLoading, session } = useSession();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [recentLoans, setRecentLoans] = useState<Loan[]>([]);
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
        const [summaryData, loans] = await Promise.all([getDashboardSummary(), listLoans()]);
        setSummary(summaryData);
        setRecentLoans(loans.slice(0, 5));
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Unable to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [session, sessionLoading]);

  if (loading && !summary) {
    return (
      <ProtectedPage>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </ProtectedPage>
    );
  }

  return (
    <ProtectedPage>
      <div className="dashboard-grid">
        {/* Row 1 */}
        <div className="col-8">
          <CongratulationsCard 
            name={session?.user.fullName.split(" ")[0] ?? "John"} 
            count={72} 
          />
        </div>
        <div className="col-4 grid grid-cols-2 gap-6">
           <StatisticsCard 
             title="Customers"
             value={String(summary?.totalCustomers ?? 0)}
             icon={Users}
             variant="success"
             trend={{ value: "12.5%", isPositive: true }}
           />
           <StatisticsCard 
             title="Active Loans"
             value={String(summary?.totalActiveLoans ?? 0)}
             icon={Banknote}
             variant="info"
             trend={{ value: "8.2%", isPositive: true }}
           />
        </div>

        {/* Row 2 */}
        <div className="col-8">
          <RevenueChart />
        </div>
        <div className="col-4 flex flex-col gap-6">
           <StatisticsCard 
             title="Overdue"
             value={String(summary?.overdueLoansCount ?? 0)}
             icon={AlertTriangle}
             variant="danger"
             trend={{ value: "2.1%", isPositive: false }}
           />
           <StatisticsCard 
             title="Collected"
             value={formatCurrency(summary?.totalCollectedAmount ?? 0)}
             icon={DollarSign}
             variant="warning"
             trend={{ value: "15.3%", isPositive: true }}
           />
        </div>

        {/* Row 3 */}
        <div className="col-4">
          <OrderStatistics />
        </div>
        <div className="col-8">
          <div className="card h-full">
            <div className="flex justify-between items-center mb-4">
              <h5 className="card-title">Recent Transactions</h5>
              <button className="p-1 hover:bg-gray-100 rounded-full" style={{ border: "none", background: "none", cursor: "pointer" }}>
                <MoreVertical size={18} className="text-muted" />
              </button>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Loan Code</th>
                    <th>Customer</th>
                    <th>Status</th>
                    <th>Monthly</th>
                    <th>Date</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {recentLoans.map((loan) => (
                    <tr key={loan.id}>
                      <td className="font-semibold text-primary">{loan.loanCode}</td>
                      <td>{loan.customer.fullName}</td>
                      <td>
                        <StatusBadge status={loan.status} />
                      </td>
                      <td className="font-bold">{formatCurrency(loan.monthlyPayment)}</td>
                      <td className="text-muted">{formatDate(loan.createdAt)}</td>
                      <td>
                        <Link className="text-primary font-semibold text-sm hover:underline" href={`/loans/${loan.id}`}>
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .grid { display: grid; }
        .grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .gap-6 { gap: 1.5rem; }
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .justify-between { justify-content: space-between; }
        .items-center { align-items: center; }
        .mb-4 { margin-bottom: 1rem; }
        .p-1 { padding: 0.25rem; }
        .rounded-full { border-radius: 9999px; }
        .animate-spin { animation: spin 1s linear infinite; }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .text-primary { color: var(--primary); }
        .card-title { font-size: 1.125rem; font-weight: 600; color: var(--heading); }
      `}</style>
    </ProtectedPage>
  );
}
