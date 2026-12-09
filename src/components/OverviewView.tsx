import { useState } from 'react';
import { motion } from 'motion/react';
import { EmissionsEntry, LedgerTransaction, PortfolioHolding, WorkspaceTab } from '../types/carbon';
import { StatusText } from './StatusText';

interface OverviewViewProps {
  emissions: EmissionsEntry[];
  portfolio: PortfolioHolding[];
  ledger: LedgerTransaction[];
  onRecordEmissions: () => void;
  onNavigate: (tab: WorkspaceTab) => void;
}

const QUARTERS: EmissionsEntry['quarter'][] = ['Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025'];

export function OverviewView({
  emissions,
  portfolio,
  ledger,
  onRecordEmissions,
  onNavigate,
}: OverviewViewProps) {
  const [hoveredQuarter, setHoveredQuarter] = useState<string | null>(null);

  const totalEmissions = emissions.reduce((sum, e) => sum + e.tonnes, 0);
  const totalActivePortfolio = portfolio.reduce((sum, p) => sum + p.heldTonnes, 0);
  const totalRetired = portfolio.reduce((sum, p) => sum + p.retiredTonnes, 0);
  const unaddressedBalance = Math.max(0, totalEmissions - totalRetired);
  const retiredSharePct = totalEmissions > 0 ? ((totalRetired / totalEmissions) * 100).toFixed(1) : '0.0';
  const activeHoldingsCount = portfolio.filter((p) => p.heldTonnes > 0).length;

  const quarterlyData = QUARTERS.map((q) => {
    const qEmissions = emissions
      .filter((e) => e.quarter === q)
      .reduce((sum, e) => sum + e.tonnes, 0);
    const qRetired = ledger
      .filter((l) => l.status === 'Retired' && l.period === q)
      .reduce((sum, l) => sum + l.volume, 0);
    return { quarter: q, emissions: qEmissions, retired: qRetired };
  });

  const maxBarValue = Math.max(
    5600,
    ...quarterlyData.flatMap((d) => [d.emissions, d.retired])
  );

  const categoryTotals = portfolio.reduce<Record<string, number>>((acc, item) => {
    if (item.heldTonnes > 0) {
      acc[item.category] = (acc[item.category] || 0) + item.heldTonnes;
    }
    return acc;
  }, {});

  const allocationRows = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])
    .map(([category, tonnes], index) => {
      const pct = totalActivePortfolio > 0 ? Math.round((tonnes / totalActivePortfolio) * 100) : 0;
      const barColors = ['bg-primary', 'bg-accent', 'bg-on-surface', 'bg-outline-strong'];
      return {
        category,
        tonnes,
        pct,
        colorClass: barColors[index % barColors.length],
      };
    });

  const recentLedger = ledger.slice(0, 3);

  return (
    <main className="p-6 sm:p-8 flex flex-col gap-8 max-w-6xl w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
            FY 2025 emissions balance, held credit inventory, and quarterly retirements.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRecordEmissions}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-surface-elevated border border-outline-strong text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container transition-colors duration-100 whitespace-nowrap cursor-pointer"
          >
            Record Emissions
          </button>
          <button
            type="button"
            onClick={() => onNavigate('marketplace')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold hover:bg-primary hover:text-on-primary transition-colors duration-100 whitespace-nowrap cursor-pointer"
          >
            Acquire Credits
          </button>
        </div>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" aria-label="Key metrics">
        {[
          {
            label: 'Recorded Emissions',
            value: `${totalEmissions.toLocaleString()} tCO₂e`,
            valueClass: 'text-on-surface',
            sub: 'Scope 1, 2 & 3 · FY 2025',
          },
          {
            label: 'Active Portfolio',
            value: `${totalActivePortfolio.toLocaleString()} tCO₂e`,
            valueClass: 'text-on-surface',
            sub: `Across ${activeHoldingsCount} project vintages`,
          },
          {
            label: 'Retired This Period',
            value: `${totalRetired.toLocaleString()} tCO₂e`,
            valueClass: 'text-primary',
            sub: `${retiredSharePct}% of FY 2025 balance`,
          },
          {
            label: 'Unaddressed Balance',
            value: `${unaddressedBalance.toLocaleString()} tCO₂e`,
            valueClass: 'text-on-surface',
            sub: `${totalActivePortfolio.toLocaleString()} tCO₂e available to retire`,
          },
        ].map((kpi, idx) => (
          <motion.article
            key={kpi.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="bg-surface-elevated border border-outline rounded p-5 flex flex-col gap-3"
          >
            <header className="flex items-baseline justify-between gap-2">
              <h2 className="font-label text-[13px] font-medium text-on-surface-variant">
                {kpi.label}
              </h2>
            </header>
            <div>
              <p
                className={`font-headline text-[26px] sm:text-[28px] leading-[34px] font-semibold tracking-tight tabular-nums ${kpi.valueClass}`}
              >
                {kpi.value}
              </p>
              <p className="font-body text-[13px] leading-[20px] text-on-surface-variant mt-1">{kpi.sub}</p>
            </div>
          </motion.article>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-surface-elevated border border-outline rounded p-6 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                Emissions vs. Retired Credits
              </h2>
              <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                Quarterly comparison (tCO₂e) · Estimated footprint vs. verified retirements
              </p>
            </div>
            <div className="flex items-center gap-4 font-label text-[12px] font-semibold text-on-surface-variant shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-outline inline-block" />
                Emissions
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-primary inline-block" />
                Retired
              </span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 sm:gap-6 pt-4 items-end h-52 border-b border-outline pb-4">
            {quarterlyData.map((d, idx) => {
              const emissionsPct = Math.min(100, Math.round((d.emissions / maxBarValue) * 100));
              const retiredPct = Math.min(100, Math.round((d.retired / maxBarValue) * 100));
              const isHovered = hoveredQuarter === d.quarter;

              return (
                <div
                  key={d.quarter}
                  onMouseEnter={() => setHoveredQuarter(d.quarter)}
                  onMouseLeave={() => setHoveredQuarter(null)}
                  className="relative flex flex-col items-center gap-2 h-full justify-end group"
                >
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.14 }}
                      className="absolute -top-2 z-10 bg-carbon-grey text-on-primary px-2.5 py-1.5 rounded-xs text-[11px] font-body whitespace-nowrap shadow-sm pointer-events-none tabular-nums"
                    >
                      <span className="block font-semibold">{d.quarter}</span>
                      <span className="block">Emissions: {d.emissions.toLocaleString()} t</span>
                      <span className="block text-accent">Retired: {d.retired.toLocaleString()} t</span>
                    </motion.div>
                  )}
                  <div className="w-full flex items-end justify-center gap-2 h-40">
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.34, delay: 0.08 + idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      className="w-6 sm:w-7 bg-outline rounded-t-xs transition-opacity duration-100 group-hover:opacity-85 origin-bottom"
                      style={{ height: `${Math.max(4, emissionsPct)}%` }}
                      title={`${d.quarter} Emissions: ${d.emissions.toLocaleString()} tCO₂e`}
                    />
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.34, delay: 0.12 + idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      className="w-6 sm:w-7 rounded-t-xs transition-opacity duration-100 group-hover:opacity-90 origin-bottom bg-primary"
                      style={{ height: `${retiredPct}%` }}
                      title={
                        d.retired > 0
                          ? `${d.quarter} Retired: ${d.retired.toLocaleString()} tCO₂e`
                          : `${d.quarter} Pending`
                      }
                    />
                  </div>
                  <span className="font-label text-[12px] font-semibold text-on-surface-variant whitespace-nowrap">
                    {d.quarter}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 bg-surface-elevated border border-outline rounded p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-4">
            <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
              Portfolio Allocation
            </h2>
            <div className="flex flex-col gap-4 pt-2">
              {allocationRows.length === 0 ? (
                <p className="font-body text-[13px] text-on-surface-variant">
                  No active credits held. Acquire credits in the Marketplace to populate portfolio allocation.
                </p>
              ) : (
                allocationRows.map((row) => (
                  <div key={row.category} className="flex flex-col gap-1.5">
                    <div className="flex justify-between font-body text-[13px] leading-[20px]">
                      <span className="text-on-surface">{row.category}</span>
                      <span className="tabular-nums text-on-surface font-medium">
                        {row.pct}% · {row.tonnes.toLocaleString()} tCO₂e
                      </span>
                    </div>
                    <div className="w-full h-2 bg-surface-container rounded-xs overflow-hidden">
                      <div className={`h-full ${row.colorClass}`} style={{ width: `${row.pct}%` }} />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="w-full px-4 py-2 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container transition-colors duration-100 cursor-pointer"
          >
            Manage Portfolio
          </button>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
            Recent Activity
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="font-label text-[14px] font-semibold text-primary hover:underline cursor-pointer"
          >
            View All Transactions
          </button>
        </div>

        <div className="w-full overflow-x-auto bg-surface-elevated border border-outline rounded">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline bg-surface-container">
                <th
                  scope="col"
                  className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant"
                >
                  Date
                </th>
                <th
                  scope="col"
                  className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant"
                >
                  Project / Event
                </th>
                <th
                  scope="col"
                  className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant text-right"
                >
                  Volume (tCO₂e)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {recentLedger.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => onNavigate('portfolio')}
                  className="hover:bg-surface transition-colors duration-100 cursor-pointer"
                >
                  <td className="py-4 px-4 font-body text-[13px] text-on-surface-variant tabular-nums whitespace-nowrap">
                    {row.date}
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-body text-[15px] font-medium text-on-surface">{row.title}</span>
                  </td>
                  <td className="py-4 px-4">
                    <StatusText status={row.status} />
                  </td>
                  <td className="py-4 px-4 text-right font-body text-[15px] text-on-surface tabular-nums">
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
