"use client";

import { LucideIcon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface StatisticsCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  variant?: "primary" | "success" | "info" | "warning" | "danger";
}

export function StatisticsCard({ title, value, icon: Icon, trend, variant = "primary" }: StatisticsCardProps) {
  return (
    <div className="card h-full">
      <div className="metric-card-container">
        <div className={cn("icon-box", `icon-${variant}`)}>
          <Icon size={22} />
        </div>
        <div className="flex flex-col gap-1 mt-2">
          <span className="text-sm text-muted">{title}</span>
          <div className="flex items-center gap-2">
            <h4 className="text-xl font-bold">{value}</h4>
            {trend && (
              <span className={trend.isPositive ? "growth-positive" : "growth-negative"}>
                {trend.isPositive ? "↑" : "↓"} {trend.value}
              </span>
            )}
          </div>
        </div>
      </div>
      <style jsx>{`
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .items-center { align-items: center; }
        .gap-1 { gap: 0.25rem; }
        .gap-2 { gap: 0.5rem; }
        .mt-2 { margin-top: 0.5rem; }
        .h-full { height: 100%; }
      `}</style>
    </div>
  );
}
