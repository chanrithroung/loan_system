"use client";

import { startTransition, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";

import { login } from "@/services/auth-service";
import { useSession } from "@/lib/session-context";

const presetAccounts = [
  {
    label: "Admin",
    email: "admin@loansystem.local",
    password: "Admin@123",
    note: "Can approve, reject, and disburse loans.",
  },
  {
    label: "Loan Officer",
    email: "officer@loansystem.local",
    password: "Officer@123",
    note: "Can create customers, loans, and repayments.",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const { loading, session, setSession } = useSession();
  const [email, setEmail] = useState(presetAccounts[0].email);
  const [password, setPassword] = useState(presetAccounts[0].password);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading && session) {
      router.replace("/dashboard");
    }
  }, [loading, router, session]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const nextSession = await login(email, password);
      setSession(nextSession);
      startTransition(() => {
        router.replace("/dashboard");
      });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to sign in");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page bg-bg">
      <section className="bg-white p-8 rounded shadow-lg auth-card">
        <div className="flex flex-col items-center mb-6">
           <div className="text-primary font-bold text-3xl mb-2">Sneat</div>
           <h4 className="text-xl font-semibold text-heading">Welcome to Sneat! 👋</h4>
           <p className="text-sm text-center">Please sign-in to your account and start the adventure</p>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="field">
            <label>Email</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email} 
              onChange={(event) => setEmail(event.target.value)} 
              required 
            />
          </div>

          <div className="field">
            <div className="flex justify-between items-center">
              <label>Password</label>
              <a href="#" className="text-xs text-primary font-semibold hover:underline">Forgot Password?</a>
            </div>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password} 
              onChange={(event) => setPassword(event.target.value)} 
              required 
            />
          </div>

          <div className="flex items-center gap-2 mb-2">
             <input type="checkbox" id="remember" className="w-4 h-4 cursor-pointer" style={{ width: "auto" }} />
             <label htmlFor="remember" className="text-sm cursor-pointer select-none">Remember Me</label>
          </div>

          {error ? <div className="form-error">{error}</div> : null}

          <button className="button w-full py-3" disabled={submitting} type="submit">
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-6">
           <p className="text-sm text-center">
             New on our platform? <a href="#" className="text-primary font-semibold hover:underline">Create an account</a>
           </p>
        </div>

        <div className="mt-8 pt-6 border-t">
           <p className="text-xs font-bold text-muted uppercase mb-4 text-center">Quick Access Accounts</p>
           <div className="grid grid-cols-2 gap-3">
             {presetAccounts.map((account) => (
               <button
                 key={account.label}
                 className="p-3 border rounded text-left hover:bg-gray-50 transition-colors"
                 onClick={() => {
                   setEmail(account.email);
                   setPassword(account.password);
                 }}
                 type="button"
               >
                 <div className="font-bold text-sm text-heading">{account.label}</div>
                 <div className="text-xs text-muted truncate">{account.email}</div>
               </button>
             ))}
           </div>
        </div>
      </section>
      <style jsx>{`
        .bg-bg { background-color: var(--bg); }
        .bg-white { background-color: white; }
        .p-8 { padding: 2rem; }
        .rounded { border-radius: 0.5rem; }
        .shadow-lg { box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .items-center { align-items: center; }
        .justify-between { justify-content: space-between; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mt-6 { margin-top: 1.5rem; }
        .mt-8 { margin-top: 2rem; }
        .pt-6 { padding-top: 1.5rem; }
        .border-t { border-top: 1px solid var(--line); }
        .gap-2 { gap: 0.5rem; }
        .gap-3 { gap: 0.75rem; }
        .gap-4 { gap: 1rem; }
        .w-full { width: 100%; }
        .py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
        .grid { display: grid; }
        .grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
      `}</style>
    </main>
  );
}
