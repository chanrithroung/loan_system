"use client";

import { startTransition, useState } from "react";
import { useRouter } from "next/navigation";

import { CustomerForm } from "@/components/customer-form";
import { PageHeader } from "@/components/page-header";
import { ProtectedPage } from "@/components/protected-page";
import { SectionCard } from "@/components/section-card";
import { createCustomer } from "@/services/customer-service";
import type { CustomerPayload } from "@/types";

export default function NewCustomerPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const handleCreate = async (payload: CustomerPayload) => {
    setSubmitting(true);
    try {
      await createCustomer(payload);
      startTransition(() => {
        router.replace("/customers");
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ProtectedPage>
      <div className="page-stack">
        <PageHeader
          title="Create New Customer"
          description="Register a borrower before you create a loan application."
          backHref="/customers"
        />

        <SectionCard title="Customer Profile">
          <CustomerForm onSubmit={handleCreate} submitLabel="Create Customer" submitting={submitting} />
        </SectionCard>
      </div>
    </ProtectedPage>
  );
}
