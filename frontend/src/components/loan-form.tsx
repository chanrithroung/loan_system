"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";

import { formatCurrency } from "@/lib/format";
import type { Customer, LoanPayload } from "@/types";

interface LoanFormValues {
  customerId: string;
  principalAmount: string;
  interestRate: string;
  termMonths: string;
}

function toInitialValues(initialValues?: Partial<LoanPayload>): LoanFormValues {
  return {
    customerId: initialValues?.customerId ? String(initialValues.customerId) : "",
    principalAmount: initialValues?.principalAmount ? String(initialValues.principalAmount) : "",
    interestRate: initialValues?.interestRate ? String(initialValues.interestRate) : "",
    termMonths: initialValues?.termMonths ? String(initialValues.termMonths) : "",
  };
}

export function LoanForm({
  customers,
  initialValues,
  submitLabel,
  submitting,
  onSubmit,
}: {
  customers: Customer[];
  initialValues?: Partial<LoanPayload>;
  submitLabel: string;
  submitting: boolean;
  onSubmit: (payload: LoanPayload) => Promise<void>;
}) {
  const [form, setForm] = useState<LoanFormValues>(toInitialValues(initialValues));
  const [error, setError] = useState("");

  const estimate = useMemo(() => {
    const principal = Number(form.principalAmount || 0);
    const rate = Number(form.interestRate || 0);
    const term = Number(form.termMonths || 0);

    if (!principal || !term) {
      return { totalPayment: 0, monthlyPayment: 0 };
    }

    const interest = principal * (rate / 100);
    const totalPayment = principal + interest;
    const monthlyPayment = totalPayment / term;
    return { totalPayment, monthlyPayment };
  }, [form.interestRate, form.principalAmount, form.termMonths]);

  const handleChange = (field: keyof LoanFormValues, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    try {
      await onSubmit({
        customerId: Number(form.customerId),
        principalAmount: Number(form.principalAmount),
        interestRate: Number(form.interestRate),
        termMonths: Number(form.termMonths),
      });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to save loan");
    }
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label className="field field-full">
        <span>Customer</span>
        <select required value={form.customerId} onChange={(event) => handleChange("customerId", event.target.value)}>
          <option value="">Select a customer</option>
          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.fullName} ({customer.customerCode})
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Principal amount</span>
        <input
          required
          min="0.01"
          step="0.01"
          type="number"
          value={form.principalAmount}
          onChange={(event) => handleChange("principalAmount", event.target.value)}
          placeholder="1000"
        />
      </label>

      <label className="field">
        <span>Interest rate (%)</span>
        <input
          required
          min="0"
          step="0.01"
          type="number"
          value={form.interestRate}
          onChange={(event) => handleChange("interestRate", event.target.value)}
          placeholder="10"
        />
      </label>

      <label className="field">
        <span>Term (months)</span>
        <input
          required
          min="1"
          step="1"
          type="number"
          value={form.termMonths}
          onChange={(event) => handleChange("termMonths", event.target.value)}
          placeholder="12"
        />
      </label>

      <div className="estimate-card col-span-2">
        <div className="flex flex-col">
          <span className="text-xs text-muted uppercase font-semibold">Total Payment</span>
          <strong className="text-lg text-primary">{formatCurrency(estimate.totalPayment)}</strong>
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-muted uppercase font-semibold">Monthly Payment</span>
          <strong className="text-lg text-primary">{formatCurrency(estimate.monthlyPayment)}</strong>
        </div>
      </div>
      <style jsx>{`
        .col-span-2 { grid-column: span 2; }
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
      `}</style>

      {error ? <div className="form-error field-full">{error}</div> : null}

      <div className="field-full flex gap-3 mt-4 pt-4 border-t">
        <button className="button" disabled={submitting} type="submit">
          {submitting ? "Saving..." : submitLabel}
        </button>
      </div>
      <style jsx>{`
        .flex { display: flex; }
        .gap-3 { gap: 0.75rem; }
        .mt-4 { margin-top: 1rem; }
        .pt-4 { padding-top: 1rem; }
        .border-t { border-top: 1px solid var(--line); }
      `}</style>
    </form>
  );
}
