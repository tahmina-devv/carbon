import { useEffect, useState } from 'react';
import { CheckCircle2, Search, X } from 'lucide-react';
import {
  CarbonProject,
  EmissionsEntry,
  LedgerTransaction,
  PortfolioHolding,
} from '../types/carbon';

interface CompareProjectsModalProps {
  projects: CarbonProject[];
  onClose: () => void;
  onInspectProject: (projectId: string) => void;
  onRemoveCompare: (projectId: string) => void;
}

export function CompareProjectsModal({
  projects,
  onClose,
  onInspectProject,
  onRemoveCompare,
}: CompareProjectsModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
    >
      <div className="bg-surface-elevated border border-outline rounded max-w-4xl w-full p-6 flex flex-col gap-5 max-h-[85vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-outline pb-4">
          <div>
            <h3 id="compare-modal-title" className="font-headline text-[22px] font-medium text-on-surface">
              Compare Projects ({projects.length})
            </h3>
            <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
              Side-by-side methodology, registry, and pricing breakdown.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="p-1.5 rounded-sm border border-outline text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline bg-surface-container">
                <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant w-40">
                  Attribute
                </th>
                {projects.map((p) => (
                  <th key={p.id} className="py-3 px-4 font-title text-[15px] font-semibold text-on-surface">
                    <div className="flex items-center justify-between gap-2">
                      <span>{p.name}</span>
                      <button
                        type="button"
                        onClick={() => onRemoveCompare(p.id)}
                        className="text-[11px] font-label text-on-surface-variant hover:text-error cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline font-body text-[14px]">
              <tr>
                <td className="py-3 px-4 font-label text-[13px] font-medium text-on-surface-variant">Category</td>
                {projects.map((p) => (
                  <td key={p.id} className="py-3 px-4 text-on-surface">
                    {p.category}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-label text-[13px] font-medium text-on-surface-variant">Registry</td>
                {projects.map((p) => (
                  <td key={p.id} className="py-3 px-4 text-on-surface">
                    {p.registryDisplay}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-label text-[13px] font-medium text-on-surface-variant">Location</td>
                {projects.map((p) => (
                  <td key={p.id} className="py-3 px-4 text-on-surface">
                    {p.location}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-label text-[13px] font-medium text-on-surface-variant">Vintage</td>
                {projects.map((p) => (
                  <td key={p.id} className="py-3 px-4 text-on-surface tabular-nums">
                    {p.vintage}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-label text-[13px] font-medium text-on-surface-variant">Price / Tonne</td>
                {projects.map((p) => (
                  <td key={p.id} className="py-3 px-4 font-semibold text-on-surface tabular-nums">
                    ${p.pricePerTonne.toFixed(2)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-label text-[13px] font-medium text-on-surface-variant">Available</td>
                {projects.map((p) => (
                  <td key={p.id} className="py-3 px-4 text-on-surface tabular-nums">
                    {p.availableTonnes.toLocaleString()} tCO₂e
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-label text-[13px] font-medium text-on-surface-variant">Durability</td>
                {projects.map((p) => (
                  <td key={p.id} className="py-3 px-4 text-on-surface">
                    {p.durability}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-label text-[13px] font-medium text-on-surface-variant">Co-Benefits</td>
                {projects.map((p) => (
                  <td key={p.id} className="py-3 px-4 text-on-surface">
                    {p.coBenefits}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4" />
                {projects.map((p) => (
                  <td key={p.id} className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onInspectProject(p.id);
                      }}
                      className="w-full px-3 py-2 rounded-sm bg-accent text-on-accent font-label text-[13px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                    >
                      Inspect Project
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

interface RecordEmissionsModalProps {
  onClose: () => void;
  onSubmit: (entry: Omit<EmissionsEntry, 'id'>) => void;
}

export function RecordEmissionsModal({ onClose, onSubmit }: RecordEmissionsModalProps) {
  const [quarter, setQuarter] = useState<EmissionsEntry['quarter']>('Q4 2025');
  const [title, setTitle] = useState('Q4 2025 Cold-Chain Warehouse Utilities');
  const [scope, setScope] = useState<EmissionsEntry['scope']>('Scope 2');
  const [status, setStatus] = useState<EmissionsEntry['status']>('Estimated');
  const [tonnes, setTonnes] = useState('450');
  const [source, setSource] = useState('Regional electricity meter readings');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericTonnes = Math.max(1, Math.floor(Number(tonnes) || 0));
    if (!title.trim() || numericTonnes < 1) return;
    onSubmit({
      date: '2026-12-08',
      quarter,
      title: title.trim(),
      scope,
      status,
      tonnes: numericTonnes,
      source: source.trim() || 'Internal ledger upload',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="record-emissions-title"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-surface-elevated border border-outline rounded max-w-md w-full p-6 flex flex-col gap-4"
      >
        <div className="border-b border-outline pb-3 flex items-start justify-between">
          <div>
            <h3 id="record-emissions-title" className="font-title text-[18px] font-semibold text-on-surface">
              Record Emissions Period
            </h3>
            <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
              Log quarterly Scope 1, 2, or 3 emissions with source documentation.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-on-surface-variant hover:text-on-surface p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-label text-[13px] font-medium text-on-surface-variant">
            Activity Description
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="font-label text-[13px] font-medium text-on-surface-variant">
              Reporting Quarter
            </label>
            <select
              value={quarter}
              onChange={(e) => setQuarter(e.target.value as EmissionsEntry['quarter'])}
              className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
            >
              <option value="Q1 2025">Q1 2025</option>
              <option value="Q2 2025">Q2 2025</option>
              <option value="Q3 2025">Q3 2025</option>
              <option value="Q4 2025">Q4 2025</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-label text-[13px] font-medium text-on-surface-variant">
              Scope
            </label>
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value as EmissionsEntry['scope'])}
              className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
            >
              <option value="Scope 1">Scope 1</option>
              <option value="Scope 2">Scope 2</option>
              <option value="Scope 3">Scope 3</option>
              <option value="Scope 1, 2 & 3">Scope 1, 2 &amp; 3</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="font-label text-[13px] font-medium text-on-surface-variant">
              Volume (tCO₂e)
            </label>
            <input
              type="number"
              min={1}
              required
              value={tonnes}
              onChange={(e) => setTonnes(e.target.value)}
              className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] tabular-nums focus:border-primary focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-label text-[13px] font-medium text-on-surface-variant">
              Data Provenance
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as EmissionsEntry['status'])}
              className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
            >
              <option value="Estimated">Estimated</option>
              <option value="Verified">Verified</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-label text-[13px] font-medium text-on-surface-variant">
            Evidence / Source Note
          </label>
          <input
            type="text"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2 border-t border-outline">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
          >
            Save Entry
          </button>
        </div>
      </form>
    </div>
  );
}

interface RetireCreditsModalProps {
  holding: PortfolioHolding;
  onClose: () => void;
  onConfirmRetire: (projectId: string, volume: number, period: EmissionsEntry['quarter']) => void;
}

export function RetireCreditsModal({
  holding,
  onClose,
  onConfirmRetire,
}: RetireCreditsModalProps) {
  const [volume, setVolume] = useState(String(Math.min(500, holding.heldTonnes)));
  const [period, setPeriod] = useState<EmissionsEntry['quarter']>('Q4 2025');

  const parsedVolume = Math.max(0, Math.min(holding.heldTonnes, Math.floor(Number(volume) || 0)));
  const canRetire = parsedVolume >= 1 && parsedVolume <= holding.heldTonnes;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canRetire) return;
    onConfirmRetire(holding.projectId, parsedVolume, period);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="retire-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-surface-elevated border border-outline rounded max-w-md w-full p-6 flex flex-col gap-4"
      >
        <div className="border-b border-outline pb-3 flex items-start justify-between">
          <div>
            <h3 id="retire-modal-title" className="font-title text-[18px] font-semibold text-on-surface">
              Retire Credits from Portfolio
            </h3>
            <p className="font-body text-[13px] text-on-surface-variant mt-0.5">{holding.projectName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-on-surface-variant hover:text-on-surface p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="border-b border-outline pb-3 text-[13px] flex justify-between">
          <span className="text-on-surface-variant">Available Held Balance</span>
          <span className="font-semibold text-on-surface tabular-nums">
            {holding.heldTonnes.toLocaleString()} tCO₂e
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-label text-[13px] font-medium text-on-surface-variant">
            Volume to Retire (tCO₂e)
          </label>
          <input
            type="number"
            min={1}
            max={holding.heldTonnes}
            required
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] tabular-nums focus:border-primary focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-label text-[13px] font-medium text-on-surface-variant">
            Link to Reporting Period
          </label>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as EmissionsEntry['quarter'])}
            className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
          >
            <option value="Q1 2025">Q1 2025</option>
            <option value="Q2 2025">Q2 2025</option>
            <option value="Q3 2025">Q3 2025</option>
            <option value="Q4 2025">Q4 2025</option>
          </select>
        </div>

        <p className="font-body text-[12px] text-on-surface-variant">
          Retiring credits assigns an immutable registry serial range to {period} and removes them from tradable
          inventory.
        </p>

        <div className="flex justify-end gap-3 pt-2 border-t border-outline">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!canRetire}
            className="px-4 py-2 rounded-sm bg-primary text-on-primary font-label text-[14px] font-semibold hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            Confirm Retirement
          </button>
        </div>
      </form>
    </div>
  );
}

interface SearchLedgerModalProps {
  projects: CarbonProject[];
  ledger: LedgerTransaction[];
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
  onSelectPortfolio: () => void;
}

export function SearchLedgerModal({
  projects,
  ledger,
  onClose,
  onSelectProject,
  onSelectPortfolio,
}: SearchLedgerModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const q = query.trim().toLowerCase();
  const matchedProjects = projects.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q)
  );
  const matchedLedger = ledger.filter(
    (l) =>
      !q ||
      l.title.toLowerCase().includes(q) ||
      l.status.toLowerCase().includes(q) ||
      (l.serialRange && l.serialRange.toLowerCase().includes(q))
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Search ledger and projects"
    >
      <div className="bg-surface-elevated border border-outline rounded max-w-xl w-full overflow-hidden shadow-sm">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-outline">
          <Search className="w-4 h-4 text-on-surface-variant shrink-0" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, serial ranges, or ledger events..."
            className="flex-1 bg-transparent text-on-surface text-[14px] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="font-label text-[12px] font-medium text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            Esc
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto divide-y divide-outline">
          <div className="p-3">
            <span className="font-label text-[12px] font-semibold text-on-surface-variant px-2 block mb-1.5">
              Marketplace Projects
            </span>
            {matchedProjects.length === 0 ? (
              <p className="px-2 py-2 text-[13px] text-on-surface-variant">No matching projects.</p>
            ) : (
              matchedProjects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProject(p.id);
                  }}
                  className="w-full px-2 py-2 rounded-xs hover:bg-surface-container flex items-center justify-between text-left transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-[14px] font-medium text-on-surface">{p.name}</p>
                    <p className="text-[12px] text-on-surface-variant">
                      {p.id} · {p.location} · {p.registryDisplay}
                    </p>
                  </div>
                  <span className="font-label text-[13px] font-semibold text-primary tabular-nums">
                    ${p.pricePerTonne.toFixed(2)}/t
                  </span>
                </button>
              ))
            )}
          </div>

          <div className="p-3">
            <span className="font-label text-[12px] font-semibold text-on-surface-variant px-2 block mb-1.5">
              Transactions
            </span>
            {matchedLedger.length === 0 ? (
              <p className="px-2 py-2 text-[13px] text-on-surface-variant">No matching ledger entries.</p>
            ) : (
              matchedLedger.slice(0, 5).map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectPortfolio();
                  }}
                  className="w-full px-2 py-2 rounded-xs hover:bg-surface-container flex items-center justify-between text-left transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-[14px] font-medium text-on-surface">{l.title}</p>
                    <p className="text-[12px] text-on-surface-variant tabular-nums">
                      {l.date} · {l.status}
                    </p>
                  </div>
                  <span className="font-label text-[13px] font-semibold text-on-surface tabular-nums">
                    {l.volume.toLocaleString()} tCO₂e
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface SignInModalProps {
  onClose: () => void;
  onEnterWorkspace: () => void;
}

export function SignInModal({ onClose, onEnterWorkspace }: SignInModalProps) {
  const [email, setEmail] = useState('elena.vance@northstar-logistics.example');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onClose();
    onEnterWorkspace();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="signin-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-surface-elevated border border-outline rounded max-w-md w-full p-6 flex flex-col gap-4"
      >
        <div className="border-b border-outline pb-3 flex items-start justify-between">
          <div>
            <h3 id="signin-modal-title" className="font-title text-[18px] font-semibold text-on-surface">
              Sign In to carbon
            </h3>
            <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
              Workspace access for Northstar Logistics.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-on-surface-variant hover:text-on-surface p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-label text-[13px] font-medium text-on-surface-variant">
            Work Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
          />
        </div>

        <p className="font-body text-[13px] text-on-surface-variant">
          Workspace preloaded for <strong className="font-medium text-on-surface">Northstar Logistics</strong> (Elena
          Vance · ESG Lead).
        </p>

        <div className="flex justify-end gap-3 pt-2 border-t border-outline">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
          >
            Open Workspace
          </button>
        </div>
      </form>
    </div>
  );
}

interface DemoRequestModalProps {
  initialPlan: string;
  onClose: () => void;
  onEnterWorkspace: () => void;
}

export function DemoRequestModal({
  initialPlan,
  onClose,
  onEnterWorkspace,
}: DemoRequestModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [plan, setPlan] = useState(initialPlan);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div className="bg-surface-elevated border border-outline rounded max-w-md w-full p-6 flex flex-col gap-4">
        {submitted ? (
          <div className="flex flex-col gap-4 py-2">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
              <div>
                <h3 id="demo-modal-title" className="font-title text-[18px] font-semibold text-on-surface">
                  Demo Request Recorded
                </h3>
                <p className="font-body text-[13px] text-on-surface-variant">
                  {plan} Plan inquiry for {company || 'your team'}.
                </p>
              </div>
            </div>
            <p className="font-body text-[14px] text-on-surface-variant">
              Thank you, {name}. While our team prepares your walkthrough, you can explore the interactive sample
              workspace immediately.
            </p>
            <div className="flex justify-end gap-3 pt-2 border-t border-outline">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEnterWorkspace();
                }}
                className="px-4 py-2 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
              >
                Explore Live Demo
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="border-b border-outline pb-3 flex items-start justify-between">
              <div>
                <h3 id="demo-modal-title" className="font-title text-[18px] font-semibold text-on-surface">
                  Request a Demo
                </h3>
                <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
                  Schedule a walkthrough for your finance or sustainability team.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="text-on-surface-variant hover:text-on-surface p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-label text-[13px] font-medium text-on-surface-variant">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-label text-[13px] font-medium text-on-surface-variant">
                Work Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="font-label text-[13px] font-medium text-on-surface-variant">
                  Organization
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Northstar Logistics"
                  className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-label text-[13px] font-medium text-on-surface-variant">
                  Plan Tier
                </label>
                <select
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
                >
                  <option value="Starter">Starter ($199/mo)</option>
                  <option value="Growth">Growth ($599/mo)</option>
                  <option value="Enterprise">Enterprise (Custom)</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t border-outline">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
              >
                Submit Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
