import { LedgerTransaction } from '../types/carbon';

type StatusValue = LedgerTransaction['status'];

interface StatusTextProps {
  status: StatusValue;
}

const STATUS_STYLES: Record<StatusValue, string> = {
  Verified: 'text-primary bg-primary/[0.08]',
  Retired: 'text-primary bg-primary/[0.08]',
  Settled: 'text-on-surface bg-surface-container',
  Estimated: 'text-on-surface-variant bg-surface-container',
};

export function StatusText({ status }: StatusTextProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-xs font-label text-[12px] font-medium whitespace-nowrap ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}
