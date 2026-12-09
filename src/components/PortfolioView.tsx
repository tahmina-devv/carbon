import { useState } from 'react';
import { LedgerTransaction, PortfolioHolding, WorkspaceTab } from '../types/carbon';
import { StatusText } from './StatusText';

interface PortfolioViewProps {
  portfolio: PortfolioHolding[];
  ledger: LedgerTransaction[];
  onOpenRetireModal: (projectId: string) => void;
  onNavigate: (tab: WorkspaceTab) => void;
  onInspectProject: (projectId: string) => void;
}

export function PortfolioView({
  portfolio,
  ledger,
  onOpenRetireModal,
  onNavigate,
  onInspectProject,
}: PortfolioViewProps) {
  const [ledgerFilter, setLedgerFilter] = useState<'All' | 'Retired' | 'Settled' | 'Estimated'>('All');

  const totalHeld = portfolio.reduce((sum, p) => sum + p.heldTonnes, 0);
  const totalRetired = portfolio.reduce((sum, p) => sum + p.retiredTonnes, 0);
  const totalBookValue = portfolio.reduce((sum, p) => sum + p.heldTonnes * p.unitCost, 0);

  const filteredLedger = ledger.filter(
    (item) => ledgerFilter === 'All' || item.status === ledgerFilter
  );

  return (
    <main className="p-6 sm:p-8 flex flex-col gap-8 max-w-6xl w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
            Credit Portfolio &amp; Retirements
          </h2>
          <p className="font-body text-[14px] text-on-surface-variant mt-1">
            Review held inventory by vintage, retire tonnes against specific quarters, and inspect assigned registry serial ranges.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('marketplace')}
          className="inline-flex items-center justify-center px-4 py-2 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Acquire Additional Credits
        </button>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-surface-elevated border border-outline rounded p-5">
          <span className="font-label text-[13px] font-medium text-on-surface-variant block">
            Held Inventory
          </span>
          <span className="font-headline text-[28px] leading-[34px] font-semibold tracking-tight text-on-surface tabular-nums mt-2 block">
            {totalHeld.toLocaleString()} tCO₂e
          </span>
        </div>
        <div className="bg-surface-elevated border border-outline rounded p-5">
          <span className="font-label text-[13px] font-medium text-on-surface-variant block">
            Retired Volume
          </span>
          <span className="font-headline text-[28px] leading-[34px] font-semibold tracking-tight text-primary tabular-nums mt-2 block">
            {totalRetired.toLocaleString()} tCO₂e
          </span>
        </div>
        <div className="bg-surface-elevated border border-outline rounded p-5">
          <span className="font-label text-[13px] font-medium text-on-surface-variant block">
            Active Portfolio Cost Basis
          </span>
          <span className="font-headline text-[28px] leading-[34px] font-semibold tracking-tight text-on-surface tabular-nums mt-2 block">
            {totalBookValue.toLocaleString('en-US', {
              style: 'currency',
              currency: 'USD',
              maximumFractionDigits: 0,
            })}
          </span>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
          Held Credit Lots
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {portfolio.map((lot) => (
            <article
              key={lot.projectId}
              className="bg-surface-elevated border border-outline rounded p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 text-[12px] font-label font-medium">
                  <span className="text-primary">{lot.category}</span>
                  <span className="text-on-surface-variant tabular-nums">Vintage {lot.vintage}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onInspectProject(lot.projectId)}
                  className="text-left font-title text-[16px] font-semibold text-on-surface hover:text-primary transition-colors cursor-pointer"
                >
                  {lot.projectName}
                </button>
                <p className="font-body text-[12px] text-on-surface-variant">{lot.registryDisplay}</p>
                <p className="font-body text-[12px] text-on-surface-variant tabular-nums break-all pt-1">
                  Serials: {lot.serialRange}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-outline">
                <div>
                  <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                    Available Held
                  </span>
                  <span className="font-title text-[18px] font-semibold text-on-surface tabular-nums">
                    {lot.heldTonnes.toLocaleString()} t
                  </span>
                </div>
                <div>
                  <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                    Retired
                  </span>
                  <span className="font-title text-[18px] font-semibold text-primary tabular-nums">
                    {lot.retiredTonnes.toLocaleString()} t
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={lot.heldTonnes === 0}
                onClick={() => onOpenRetireModal(lot.projectId)}
                className="w-full px-4 py-2 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[13px] font-semibold hover:bg-surface-container disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {lot.heldTonnes === 0 ? 'Fully Retired' : 'Retire Credits'}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
            Transaction History
          </h3>
          <div className="inline-flex items-center gap-1 p-1 bg-surface-container border border-outline rounded-sm self-start">
            {(['All', 'Retired', 'Settled', 'Estimated'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setLedgerFilter(tab)}
                className={`px-3 py-1 rounded-xs font-label text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  ledgerFilter === tab
                    ? 'bg-surface-elevated text-on-surface shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full overflow-x-auto bg-surface-elevated border border-outline rounded">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline bg-surface-container">
                <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant">
                  Date
                </th>
                <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant">
                  Event / Project
                </th>
                <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant">
                  Serial Range / Period
                </th>
                <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant">
                  Status
                </th>
                <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant text-right">
                  Volume (tCO₂e)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {filteredLedger.map((row) => (
                <tr key={row.id} className="hover:bg-surface transition-colors">
                  <td className="py-3.5 px-4 font-body text-[13px] text-on-surface-variant tabular-nums whitespace-nowrap">
                    {row.date}
                  </td>
                  <td className="py-3.5 px-4 font-body text-[14px] font-medium text-on-surface">
                    {row.title}
                  </td>
                  <td className="py-3.5 px-4 font-body text-[12px] text-on-surface-variant tabular-nums">
                    {row.serialRange || row.period || '—'}
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusText status={row.status} />
                  </td>
                  <td className="py-3.5 px-4 text-right font-body text-[14px] font-medium text-on-surface tabular-nums">
                    {row.volume.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
