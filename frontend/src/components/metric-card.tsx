export function MetricCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="card">
      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted uppercase tracking-wider font-semibold">{label}</span>
        <h4 className="text-2xl font-bold">{value}</h4>
        {hint ? <p className="text-xs text-muted mt-1">{hint}</p> : null}
      </div>
      <style jsx>{`
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .gap-1 { gap: 0.25rem; }
        .mt-1 { margin-top: 0.25rem; }
      `}</style>
    </div>
  );
}
