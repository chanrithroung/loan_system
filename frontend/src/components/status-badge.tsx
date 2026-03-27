import { humanizeStatus } from "@/lib/format";

export function StatusBadge({ status }: { status: string }) {
  return <span className={`status-badge status-${status.toLowerCase()}`}>{humanizeStatus(status)}</span>;
}
