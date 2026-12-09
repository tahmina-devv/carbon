import { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import { CarbonProject } from '../types/carbon';
import { SafeImage } from './SafeImage';

interface ProjectDetailViewProps {
  project: CarbonProject;
  onPlaceOrder: (projectId: string, quantity: number) => void;
}

export function ProjectDetailView({ project, onPlaceOrder }: ProjectDetailViewProps) {
  const defaultQty = Math.min(500, Math.max(1, project.availableTonnes));
  const [quantityInput, setQuantityInput] = useState<string>(String(defaultQty));
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [reviewOpen, setReviewOpen] = useState(false);

  useEffect(() => {
    setQuantityInput(String(Math.min(500, Math.max(1, project.availableTonnes))));
    setActiveDocId(null);
    setReviewOpen(false);
  }, [project.id, project.availableTonnes]);

  const parsedQty = Math.max(
    0,
    Math.min(project.availableTonnes, Math.floor(Number(quantityInput) || 0))
  );
  const subtotal = parsedQty * project.pricePerTonne;
  const platformFee = subtotal * 0.025;
  const totalOrder = subtotal + platformFee;

  const activeDoc = project.documents.find((d) => d.id === activeDocId) || null;
  const canOrder = parsedQty >= 1 && parsedQty <= project.availableTonnes;

  const formatCurrency = (val: number) =>
    val.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const handleConfirmOrder = () => {
    if (!canOrder) return;
    onPlaceOrder(project.id, parsedQty);
    setReviewOpen(false);
  };

  return (
    <main className="p-6 sm:p-8 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-8 flex flex-col gap-8">
        <div className="border border-outline rounded overflow-hidden bg-surface-elevated">
          <SafeImage
            src={project.imageUrl}
            alt={project.imageAlt}
            className="w-full h-64 object-cover"
          />
          <div className="p-6 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2 font-body text-[13px] text-on-surface-variant">
              <span className="font-medium text-primary">{project.registryDisplay}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Vintage {project.vintage}</span>
            </div>
            <h2 className="font-headline text-[28px] leading-[34px] font-semibold tracking-tight text-on-surface">
              {project.name}
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
              {project.description}
            </p>
          </div>
        </div>

        <section className="bg-surface-elevated border border-outline rounded p-6 flex flex-col gap-4">
          <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
            Verification &amp; Registry Metadata
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-outline">
            <div>
              <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                Project ID
              </span>
              <span className="font-body text-[15px] text-on-surface tabular-nums font-medium mt-0.5 block">
                {project.id}
              </span>
            </div>
            <div>
              <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                Location
              </span>
              <span className="font-body text-[15px] text-on-surface font-medium mt-0.5 block">
                {project.shortLocation}
              </span>
            </div>
            <div>
              <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                Durability
              </span>
              <span className="font-body text-[15px] text-on-surface font-medium mt-0.5 block">
                {project.durability}
              </span>
            </div>
            <div>
              <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                Verification
              </span>
              <span className="font-body text-[15px] text-primary font-medium mt-0.5 block">Verified</span>
            </div>
          </div>
          <div className="pt-3 border-t border-outline">
            <span className="font-label text-[12px] font-medium text-on-surface-variant block mb-1">
              Methodology Summary
            </span>
            <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
              {project.methodologySummary}
            </p>
          </div>
        </section>

        <section className="bg-surface-elevated border border-outline rounded p-6 flex flex-col gap-4">
          <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
            Project Documentation
          </h3>
          <div className="divide-y divide-outline border-t border-outline">
            {project.documents.map((doc) => (
              <div key={doc.id} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="w-[18px] h-[18px] text-on-surface-variant shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-body text-[15px] text-on-surface font-medium truncate">
                      {doc.title}
                    </p>
                    <p className="font-body text-[13px] text-on-surface-variant truncate">
                      {doc.subtitle}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveDocId(doc.id)}
                  className="px-3 py-1.5 rounded-sm border border-outline-strong text-on-surface font-label text-[12px] font-semibold hover:bg-surface-container transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Inspect
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <aside className="lg:col-span-4 bg-surface-elevated border border-outline rounded p-6 flex flex-col gap-5 lg:sticky lg:top-24">
        <div className="flex items-baseline justify-between border-b border-outline pb-4">
          <div>
            <span className="font-label text-[12px] font-medium text-on-surface-variant block">
              Unit Price
            </span>
            <span className="font-headline text-[28px] leading-[34px] font-semibold text-on-surface tabular-nums">
              {formatCurrency(project.pricePerTonne)}
            </span>{' '}
            <span className="font-body text-[13px] text-on-surface-variant">/ tCO₂e</span>
          </div>
          <span className="font-body text-[13px] text-on-surface-variant tabular-nums">
            {project.availableTonnes.toLocaleString()} available
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="quantity"
            className="font-label text-[12px] font-medium text-on-surface-variant"
          >
            Quantity (tCO₂e)
          </label>
          <input
            id="quantity"
            type="number"
            value={quantityInput}
            min={1}
            max={project.availableTonnes}
            onChange={(e) => setQuantityInput(e.target.value)}
            disabled={project.availableTonnes === 0}
            className="w-full px-3 py-2.5 rounded-sm border border-outline-strong bg-surface text-on-surface font-body text-[15px] tabular-nums focus:border-primary focus:outline-none"
          />
          {Number(quantityInput) > project.availableTonnes && (
            <p className="font-body text-[12px] text-error">
              Maximum available inventory is {project.availableTonnes.toLocaleString()} tCO₂e.
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2.5 pt-2 border-t border-outline font-body text-[13px]">
          <div className="flex justify-between gap-2">
            <span className="text-on-surface-variant">
              Credit Subtotal ({parsedQty.toLocaleString()} tCO₂e)
            </span>
            <span className="text-on-surface tabular-nums font-medium">
              {formatCurrency(subtotal)}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-on-surface-variant">Platform Fee (2.5%)</span>
            <span className="text-on-surface tabular-nums font-medium">
              {formatCurrency(platformFee)}
            </span>
          </div>
          <div className="flex justify-between gap-2 pt-3 border-t border-outline font-title text-[18px] font-semibold">
            <span className="text-on-surface">Total Order</span>
            <span className="text-on-surface tabular-nums">{formatCurrency(totalOrder)}</span>
          </div>
        </div>

        <button
          type="button"
          disabled={!canOrder}
          onClick={() => setReviewOpen(true)}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold transition-colors duration-100 hover:bg-primary hover:text-on-primary disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
        >
          {project.availableTonnes === 0 ? 'Pool Fully Allocated' : 'Review Order'}
        </button>

        <p className="font-body text-[13px] leading-[20px] text-on-surface-variant text-center">
          Tonnes settle into your held inventory immediately and can be retired against any reporting quarter.
        </p>
      </aside>

      {activeDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-modal-title"
        >
          <div className="bg-surface-elevated border border-outline rounded max-w-lg w-full p-6 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4 border-b border-outline pb-4">
              <div>
                <h3 id="doc-modal-title" className="font-title text-[18px] font-semibold text-on-surface">
                  {activeDoc.title}
                </h3>
                <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
                  {project.id} · {activeDoc.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveDocId(null)}
                className="px-2.5 py-1 rounded-sm border border-outline text-on-surface-variant hover:text-on-surface font-label text-[12px] font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
            <ul className="flex flex-col gap-3">
              {activeDoc.summaryPoints.map((pt, i) => (
                <li key={i} className="font-body text-[14px] leading-[22px] text-on-surface flex gap-2.5">
                  <span className="font-label text-[12px] font-semibold text-on-surface-variant tabular-nums shrink-0 mt-0.5">
                    0{i + 1}.
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-outline flex justify-end">
              <button
                type="button"
                onClick={() => setActiveDocId(null)}
                className="px-4 py-2 rounded-sm bg-primary text-on-primary font-label text-[14px] font-semibold hover:opacity-90 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {reviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-review-title"
        >
          <div className="bg-surface-elevated border border-outline rounded max-w-md w-full p-6 flex flex-col gap-5">
            <div className="border-b border-outline pb-4">
              <h3 id="order-review-title" className="font-title text-[18px] font-semibold text-on-surface">
                Confirm Credit Acquisition
              </h3>
              <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
                {project.name} · {project.registryDisplay}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 font-body text-[13px]">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Vintage / Project ID</span>
                <span className="text-on-surface font-medium tabular-nums">
                  {project.vintage} · {project.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Volume</span>
                <span className="text-on-surface font-medium tabular-nums">
                  {parsedQty.toLocaleString()} tCO₂e
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Credit Subtotal</span>
                <span className="text-on-surface font-medium tabular-nums">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Platform Fee (2.5%)</span>
                <span className="text-on-surface font-medium tabular-nums">{formatCurrency(platformFee)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-outline font-title text-[16px] font-semibold">
                <span className="text-on-surface">Settlement Total</span>
                <span className="text-primary tabular-nums">{formatCurrency(totalOrder)}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setReviewOpen(false)}
                className="px-4 py-2 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmOrder}
                className="px-5 py-2 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
              >
                Confirm &amp; Settle Order
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
