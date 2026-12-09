import { useState } from 'react';
import { EmissionsEntry, LedgerTransaction, Organization, PortfolioHolding } from '../types/carbon';

interface ReportsViewProps {
  activeOrg: Organization;
  emissions: EmissionsEntry[];
  portfolio: PortfolioHolding[];
  ledger: LedgerTransaction[];
}

export function ReportsView({ activeOrg, emissions, portfolio, ledger }: ReportsViewProps) {
  const [previewStatement, setPreviewStatement] = useState(false);

  const totalEmissions = emissions.reduce((s, e) => s + e.tonnes, 0);
  const totalRetired = portfolio.reduce((s, p) => s + p.retiredTonnes, 0);
  const retiredEntries = ledger.filter((l) => l.status === 'Retired');

  const downloadCsv = () => {
    const headers = ['Transaction ID', 'Date', 'Event', 'Status', 'Period', 'Serial Range', 'Volume (tCO2e)'];
    const rows = ledger.map((item) => [
      item.id,
      item.date,
      `"${item.title.replace(/"/g, '""')}"`,
      item.status,
      item.period || '',
      `"${(item.serialRange || '').replace(/"/g, '""')}"`,
      String(item.volume),
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeOrg.name.toLowerCase().replace(/\s+/g, '-')}-carbon-ledger-${activeOrg.reportingYear.toLowerCase().replace(/\s+/g, '')}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="p-6 sm:p-8 flex flex-col gap-6 max-w-6xl w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
            Audit Reports &amp; Exports
          </h2>
          <p className="font-body text-[14px] text-on-surface-variant mt-1">
            Preview annual retirement statements or download transaction CSVs for {activeOrg.name}.
          </p>
        </div>
        <button
          type="button"
          onClick={downloadCsv}
          className="inline-flex items-center justify-center px-4 py-2 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Download CSV
        </button>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="bg-surface-elevated border border-outline rounded p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-2">
            <h3 className="font-title text-[18px] font-semibold text-on-surface">
              Annual Retirement &amp; Emissions Statement
            </h3>
            <p className="font-body text-[14px] text-on-surface-variant">
              Consolidates {totalEmissions.toLocaleString()} tCO₂e recorded emissions and{' '}
              {totalRetired.toLocaleString()} tCO₂e verified retirements for {activeOrg.reportingYear} with full
              registry serial ranges.
            </p>
          </div>
          <div className="flex items-center gap-3 pt-4 border-t border-outline">
            <button
              type="button"
              onClick={() => setPreviewStatement(true)}
              className="inline-flex items-center px-4 py-2 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[13px] font-semibold hover:bg-surface-container transition-colors cursor-pointer"
            >
              Preview Audit Statement
            </button>
          </div>
        </article>

        <article className="bg-surface-elevated border border-outline rounded p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-2">
            <h3 className="font-title text-[18px] font-semibold text-on-surface">
              Complete Serial &amp; Transaction CSV
            </h3>
            <p className="font-body text-[14px] text-on-surface-variant">
              Includes {ledger.length} ledger transactions, project IDs, unit settlement amounts, and period
              allocations ready for ERP reconciliation.
            </p>
          </div>
          <div className="flex items-center gap-3 pt-4 border-t border-outline">
            <button
              type="button"
              onClick={downloadCsv}
              className="inline-flex items-center px-4 py-2 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[13px] font-semibold hover:bg-surface-container transition-colors cursor-pointer"
            >
              Export CSV ({ledger.length} rows)
            </button>
          </div>
        </article>
      </section>

      {previewStatement && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="statement-modal-title"
        >
          <div className="bg-surface-elevated border border-outline rounded max-w-2xl w-full p-6 flex flex-col gap-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-1">
              <div>
                <h3 id="statement-modal-title" className="font-headline text-[22px] font-semibold text-on-surface">
                  {activeOrg.name} — Carbon Retirement Summary
                </h3>
                <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
                  Annual summary · {activeOrg.reportingYear}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewStatement(false)}
                className="px-3 py-1 rounded-sm border border-outline text-on-surface-variant hover:text-on-surface font-label text-[12px] font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 border-y border-outline py-4">
              <div>
                <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                  Recorded Footprint
                </span>
                <span className="font-title text-[16px] font-semibold text-on-surface tabular-nums mt-0.5 block">
                  {totalEmissions.toLocaleString()} tCO₂e
                </span>
              </div>
              <div>
                <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                  Retired Credits
                </span>
                <span className="font-title text-[16px] font-semibold text-primary tabular-nums mt-0.5 block">
                  {totalRetired.toLocaleString()} tCO₂e
                </span>
              </div>
              <div>
                <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                  Net Remaining
                </span>
                <span className="font-title text-[16px] font-semibold text-on-surface tabular-nums mt-0.5 block">
                  {Math.max(0, totalEmissions - totalRetired).toLocaleString()} tCO₂e
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <h4 className="font-title text-[14px] font-semibold text-on-surface">
                Verified Retirement Serial Log
              </h4>
              <div className="border border-outline rounded-sm divide-y divide-outline">
                {retiredEntries.map((r) => (
                  <div key={r.id} className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px]">
                    <div>
                      <p className="font-medium text-on-surface">{r.title}</p>
                      <p className="text-[12px] text-on-surface-variant tabular-nums">
                        {r.date} · Period {r.period || 'FY 2025'} · Serials: {r.serialRange || 'Assigned'}
                      </p>
                    </div>
                    <span className="font-semibold text-primary tabular-nums whitespace-nowrap">
                      {r.volume.toLocaleString()} tCO₂e
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t border-outline">
              <button
                type="button"
                onClick={downloadCsv}
                className="px-4 py-2 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[13px] font-semibold hover:bg-surface-container cursor-pointer"
              >
                Export CSV
              </button>
              <button
                type="button"
                onClick={() => setPreviewStatement(false)}
                className="px-4 py-2 rounded-sm bg-primary text-on-primary font-label text-[13px] font-semibold hover:opacity-90 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
