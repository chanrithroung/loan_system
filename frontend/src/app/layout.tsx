import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/app/globals.css";
import { RootShell } from "@/components/root-shell";
import { SessionProvider } from "@/lib/session-context";

export const metadata: Metadata = {
  title: "Simple Loan System",
  description: "Loan management dashboard for customers, loans, approvals, and repayments.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          <RootShell>{children}</RootShell>
        </SessionProvider>
      </body>
    </html>
  );
}
