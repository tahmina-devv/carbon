import { useState } from 'react';
import { EmissionsEntry } from '../types/carbon';
import { StatusText } from './StatusText';

interface EmissionsViewProps {
  emissions: EmissionsEntry[];
  onOpenRecordModal: () => void;
  onVerifyEntry: (entryId: string) => void;
}

export function EmissionsView({
  emissions,
  onOpenRecordModal,
  onVerifyEntry,
}: EmissionsViewProps) {
  const [statusFilter, setStatusFilter] = useState<'All' | 'Verified' | 'Estimated'>('All');

  const totalEmissions = emissions.reduce((sum, e) => sum + e.tonnes, 0);
  const verifiedTotal = emissions
    .filter((e) => e.status === 'Verified')
    .reduce((sum, e) => sum + e.tonnes, 0);
  const estimatedTotal = emissions
    .filter((e) => e.status === 'Estimated')
    .reduce((sum, e) => sum + e.tonnes, 0);

  const filtered = emissions.filter(
    (e) => statusFilter === 'All' || e.status === statusFilter
  );

  return (
    <main className="p-6 sm:p-8 flex flex-col gap-6 max-w-6xl w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
            Emissions Inventory
          </h2>
          <p className="font-body text-[14px] text-on-surface-variant mt-1">
            Track Scope 1, 2, and 3 footprints by quarter and mark estimates verified once source invoices are confirmed.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenRecordModal}
          className="inline-flex items-center justify-center px-4 py-2 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Record Emissions
        </button>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-surface-elevated border border-outline rounded p-5">
          <span className="font-label text-[13px] font-medium text-on-surface-variant block">
            Total FY 2025 Footprint
          </span>
          <span className="font-headline text-[28px] leading-[34px] font-semibold tracking-tight text-on-surface tabular-nums mt-2 block">
            {totalEmissions.toLocaleString()} tCO₂e
          </span>
        </div>
        <div className="bg-surface-elevated border border-outline rounded p-5">
          <span className="font-label text-[13px] font-medium text-on-surface-variant block">
            Verified Disclosures
          </span>
          <span className="font-headline text-[28px] leading-[34px] font-semibold tracking-tight text-primary tabular-nums mt-2 block">
            {verifiedTotal.toLocaleString()} tCO₂e
          </span>
        </div>
        <div className="bg-surface-elevated border border-outline rounded p-5">
          <span className="font-label text-[13px] font-medium text-on-surface-variant block">
            Estimated Balances
          </span>
          <span className="font-headline text-[28px] leading-[34px] font-semibold tracking-tight text-on-surface tabular-nums mt-2 block">
            {estimatedTotal.toLocaleString()} tCO₂e
          </span>
        </div>
      </section>

      <div className="flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 p-1 bg-surface-container border border-outline rounded-sm">
          {(['All', 'Verified', 'Estimated'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1.5 rounded-xs font-label text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                statusFilter === tab
                  ? 'bg-surface-elevated text-on-surface shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <span className="font-body text-[13px] text-on-surface-variant tabular-nums">
          {filtered.length} period entr{filtered.length === 1 ? 'y' : 'ies'}
        </span>
      </div>

      <div className="w-full overflow-x-auto bg-surface-elevated border border-outline rounded">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-outline bg-surface-container">
              <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant">
                Period
              </th>
              <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant">
                Activity Description
              </th>
              <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant">
                Scope
              </th>
              <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant">
                Status
              </th>
              <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant text-right">
                Tonnes (tCO₂e)
              </th>
              <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {filtered.map((entry) => (
              <tr key={entry.id} className="hover:bg-surface transition-colors">
                <td className="py-4 px-4 font-body text-[13px] text-on-surface-variant tabular-nums whitespace-nowrap">
                  <span className="font-semibold text-on-surface block">{entry.quarter}</span>
                  <span>{entry.date}</span>
                </td>
                <td className="py-4 px-4">
                  <p className="font-body text-[15px] font-medium text-on-surface">{entry.title}</p>
                  <p className="font-body text-[12px] text-on-surface-variant">{entry.source}</p>
                </td>
                <td className="py-4 px-4 font-body text-[13px] text-on-surface-variant whitespace-nowrap">
                  {entry.scope}
                </td>
                <td className="py-4 px-4">
                  <StatusText status={entry.status} />
                </td>
                <td className="py-4 px-4 text-right font-body text-[15px] font-medium text-on-surface tabular-nums">
                  {entry.tonnes.toLocaleString()}
                </td>
                <td className="py-4 px-4 text-right whitespace-nowrap">
                  {entry.status === 'Estimated' ? (
                    <button
                      type="button"
                      onClick={() => onVerifyEntry(entry.id)}
                      className="inline-flex items-center px-3 py-1.5 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[12px] font-semibold hover:bg-surface-container transition-colors cursor-pointer"
                    >
                      Mark Verified
                    </button>
                  ) : (
                    <span className="font-label text-[12px] text-on-surface-variant">Audited</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
