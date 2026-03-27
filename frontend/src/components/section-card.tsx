import type { ReactNode } from "react";

export function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="card">
      <div className="mb-4">
        <h5 className="text-lg font-semibold">{title}</h5>
        {description ? <p className="text-sm text-muted">{description}</p> : null}
      </div>
      {children}
      <style jsx>{`
        .mb-4 { margin-bottom: 1rem; }
      `}</style>
    </section>
  );
}
