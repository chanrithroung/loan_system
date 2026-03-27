"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { CustomerForm } from "@/components/customer-form";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { ProtectedPage } from "@/components/protected-page";
import { SectionCard } from "@/components/section-card";
import { formatDate } from "@/lib/format";
import { useSession } from "@/lib/session-context";
import { listCustomers, updateCustomer } from "@/services/customer-service";
import type { Customer, CustomerPayload } from "@/types";

export default function CustomersPage() {
  const { loading: sessionLoading, session } = useSession();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const loadCustomers = async (search: string) => {
    setLoading(true);
    setError("");
    try {
      const data = await listCustomers(search);
      setCustomers(data);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load customers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (sessionLoading || !session) {
      return;
    }
    void loadCustomers(query);
  }, [query, session, sessionLoading]);

  const handleUpdate = async (payload: CustomerPayload) => {
    if (!editingCustomer) {
      return;
    }

    setSaving(true);
    try {
      await updateCustomer(editingCustomer.id, payload);
      setEditingCustomer(null);
      await loadCustomers(query);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ProtectedPage>
      <div className="page-stack">
        <PageHeader
          title="Customers"
          description="Search your customer base, review contact data, and correct records inline."
          action={
            <Link className="button" href="/customers/new">
              Add customer
            </Link>
          }
        />

        <SectionCard title="Search customers">
          <form
            className="search-row"
            onSubmit={(event) => {
              event.preventDefault();
              setQuery(searchInput.trim());
            }}
          >
            <input
              className="search-input"
              placeholder="Search by name, phone..."
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
            />
            <button className="button" type="submit">
              Search
            </button>
            <button
              className="button button-secondary"
              type="button"
              onClick={() => {
                setSearchInput("");
                setQuery("");
              }}
            >
              Reset
            </button>
          </form>
          {error ? <div className="form-error">{error}</div> : null}
        </SectionCard>

        <SectionCard title="Customer list">
          {loading ? (
            <div className="flex items-center justify-center p-8">
               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : customers.length === 0 ? (
            <EmptyState
              title="No customers found"
              description="Add a new customer to start creating loan applications."
            />
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Date of Birth</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((customer) => (
                    <tr key={customer.id}>
                      <td className="font-semibold text-primary">{customer.customerCode}</td>
                      <td className="font-semibold">{customer.fullName}</td>
                      <td>{customer.phone}</td>
                      <td>{customer.email || "N/A"}</td>
                      <td>{formatDate(customer.dateOfBirth)}</td>
                      <td>
                        <button className="button button-secondary text-sm" onClick={() => setEditingCustomer(customer)} type="button">
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>

        {editingCustomer ? (
          <SectionCard
            title={`Edit ${editingCustomer.fullName}`}
            description="Update the customer profile details and save the changes back to the backend."
          >
            <CustomerForm
              key={editingCustomer.id}
              initialValues={{
                fullName: editingCustomer.fullName,
                phone: editingCustomer.phone,
                email: editingCustomer.email ?? "",
                address: editingCustomer.address ?? "",
                dateOfBirth: editingCustomer.dateOfBirth ?? "",
              }}
              onSubmit={handleUpdate}
              submitLabel="Save changes"
              submitting={saving}
            />
            <div className="form-actions">
              <button className="button button-ghost" onClick={() => setEditingCustomer(null)} type="button">
                Cancel
              </button>
            </div>
          </SectionCard>
        ) : null}
      </div>
    </ProtectedPage>
  );
}
