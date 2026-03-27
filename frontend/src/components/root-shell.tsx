"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import { AppShell } from "@/components/app-shell";

export function RootShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const chromeLessRoutes = pathname === "/" || pathname.startsWith("/login");

  if (chromeLessRoutes) {
    return <>{children}</>;
  }

  return <AppShell>{children}</AppShell>;
}
