"use client";

import { startTransition, useEffect } from "react";
import { useRouter } from "next/navigation";

import { useSession } from "@/lib/session-context";

export default function HomePage() {
  const router = useRouter();
  const { loading, session } = useSession();

  useEffect(() => {
    if (loading) {
      return;
    }

    startTransition(() => {
      router.replace(session ? "/dashboard" : "/login");
    });
  }, [loading, router, session]);

  return (
    <div className="page-loading">
      <div className="loading-card">Opening your lending workspace...</div>
    </div>
  );
}
