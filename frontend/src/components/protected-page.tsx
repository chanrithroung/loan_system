"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useSession } from "@/lib/session-context";

export function ProtectedPage({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { loading, session } = useSession();

  useEffect(() => {
    if (!loading && !session) {
      router.replace("/login");
    }
  }, [loading, router, session]);

  if (loading || !session) {
    return (
      <div className="page-loading">
        <div className="loading-card">Preparing your workspace...</div>
      </div>
    );
  }

  return <>{children}</>;
}
