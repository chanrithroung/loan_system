"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import type { CustomerPayload } from "@/types";

const EMPTY_FORM: CustomerPayload = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  dateOfBirth: "",
};

export function CustomerForm({
  initialValues,
  submitLabel,
  submitting,
  onSubmit,
}: {
  initialValues?: Partial<CustomerPayload>;
  submitLabel: string;
  submitting: boolean;
  onSubmit: (payload: CustomerPayload) => Promise<void>;
}) {
  const [form, setForm] = useState<CustomerPayload>({
    ...EMPTY_FORM,
    ...initialValues,
  });
  const [error, setError] = useState("");

  const handleChange = (field: keyof CustomerPayload, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    try {
      await onSubmit(form);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to save customer");
    }
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label className="field">
        <span>Full name</span>
        <input
          required
          value={form.fullName}
          onChange={(event) => handleChange("fullName", event.target.value)}
          placeholder="Sokha Chea"
        />
      </label>

      <label className="field">
        <span>Phone</span>
        <input
          required
          value={form.phone}
          onChange={(event) => handleChange("phone", event.target.value)}
          placeholder="+855 12 345 678"
        />
      </label>

      <label className="field">
        <span>Email</span>
        <input
          type="email"
          value={form.email}
          onChange={(event) => handleChange("email", event.target.value)}
          placeholder="Optional"
        />
      </label>

      <label className="field">
        <span>Date of birth</span>
        <input
          type="date"
          value={form.dateOfBirth}
          onChange={(event) => handleChange("dateOfBirth", event.target.value)}
        />
      </label>

      <label className="field field-full">
        <span>Address</span>
        <textarea
          rows={4}
          value={form.address}
          onChange={(event) => handleChange("address", event.target.value)}
          placeholder="Street, district, city"
        />
      </label>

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
