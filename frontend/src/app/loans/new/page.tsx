"use client";

import { startTransition, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { EmptyState } from "@/components/empty-state";
import { LoanForm } from "@/components/loan-form";
import { PageHeader } from "@/components/page-header";
import { ProtectedPage } from "@/components/protected-page";
import { SectionCard } from "@/components/section-card";
import { useSession } from "@/lib/session-context";
import { listCustomers } from "@/services/customer-service";
import { createLoan } from "@/services/loan-service";
import type { Customer, LoanPayload } from "@/types";

export default function NewLoanPage() {
  const router = useRouter();
  const { loading: sessionLoading, session } = useSession();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (sessionLoading || !session) {
      return;
    }

    const load = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await listCustomers();
        setCustomers(data);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Unable to load customers");
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [session, sessionLoading]);

  const handleCreate = async (payload: LoanPayload) => {
    setSubmitting(true);
    try {
      const loan = await createLoan(payload);
      startTransition(() => {
        router.replace(`/loans/${loan.id}`);
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ProtectedPage>
      <div className="page-stack">
        <PageHeader
          title="Create New Loan"
          description="Create a new loan application with flat-interest calculations."
          backHref="/loans"
        />

        <SectionCard title="Loan Application">
          {error ? <div className="form-error mb-4">{error}</div> : null}
          {loading ? (
             <div className="flex items-center justify-center p-12">
               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
             </div>
          ) : customers.length === 0 ? (
            <div className="flex flex-col items-center py-8">
              <EmptyState
                title="No customers available"
                description="Create a customer first so this loan can be attached to a borrower."
              />
              <Link className="button mt-4" href="/customers/new">
                Create customer first
              </Link>
            </div>
          ) : (
            <LoanForm customers={customers} onSubmit={handleCreate} submitLabel="Create Loan" submitting={submitting} />
          )}
        </SectionCard>
        <style jsx>{`
          .mb-4 { margin-bottom: 1rem; }
          .mt-4 { margin-top: 1rem; }
          .flex { display: flex; }
          .flex-col { flex-direction: column; }
          .items-center { align-items: center; }
          .py-8 { padding-top: 2rem; padding-bottom: 2rem; }
        `}</style>
      </div>
    </ProtectedPage>
  );
}
