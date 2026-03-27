import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
  backHref,
  backLabel = "Back",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <header className="page-header">
      <div className="flex flex-col">
        {backHref && (
          <Link className="flex items-center gap-1 text-primary text-sm font-semibold mb-2 hover:underline" href={backHref}>
            <ChevronLeft size={16} />
            {backLabel}
          </Link>
        )}
        {eyebrow ? <div className="page-eyebrow">{eyebrow}</div> : null}
        <h2 className="text-2xl font-bold">{title}</h2>
        {description ? <p className="text-sm text-muted mt-1">{description}</p> : null}
      </div>
      {action ? <div className="page-header-action">{action}</div> : null}
      <style jsx>{`
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .items-center { align-items: center; }
        .gap-1 { gap: 0.25rem; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mt-1 { margin-top: 0.25rem; }
      `}</style>
    </header>
  );
}
