import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { FadeIn } from './PageTransition';
import { SafeImage } from './SafeImage';
import { CarbonProject } from '../types/carbon';
import { BOTANICAL_MOSS_IMAGE, HERO_FOREST_IMAGE } from '../data/sampleData';

interface HomepageViewProps {
  projects: CarbonProject[];
  activeCreditsTonnes: number;
  retiredTonnes: number;
  onEnterWorkspace: (tab?: 'overview' | 'marketplace') => void;
  onInspectProject: (projectId: string) => void;
  onOpenSignIn: () => void;
  onOpenDemoModal: (plan?: string) => void;
}

export function HomepageView({
  projects,
  activeCreditsTonnes,
  retiredTonnes,
  onEnterWorkspace,
  onInspectProject,
  onOpenSignIn,
  onOpenDemoModal,
}: HomepageViewProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const featuredProjects = projects.slice(0, 3);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <header className="sticky top-0 z-30 bg-surface border-b border-outline">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs whitespace-nowrap shrink-0"
          >
            <BrandMark variant="light" size={22} />
            <span className="font-headline text-[18px] leading-[24px] tracking-tight text-on-surface font-semibold">
              carbon
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            <a
              href="#platform"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('platform');
              }}
              className="font-label text-[14px] font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-100 whitespace-nowrap shrink-0"
            >
              Platform
            </a>
            <button
              type="button"
              onClick={() => onEnterWorkspace('marketplace')}
              className="font-label text-[14px] font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Marketplace
            </button>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="font-label text-[14px] font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-100 whitespace-nowrap shrink-0"
            >
              Carbon Projects
            </a>
            <a
              href="#methodology"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('methodology');
              }}
              className="font-label text-[14px] font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-100 whitespace-nowrap shrink-0"
            >
              Methodology
            </a>
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('pricing');
              }}
              className="font-label text-[14px] font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-100 whitespace-nowrap shrink-0"
            >
              Pricing
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenSignIn}
              className="font-label text-[14px] font-semibold text-on-surface hover:text-primary transition-colors duration-100 px-3 py-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onOpenDemoModal('Growth')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold transition-colors duration-100 hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Request a Demo
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-outline bg-surface-elevated text-on-surface"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-outline bg-surface-elevated px-6 py-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('platform')}
              className="text-left py-2 font-label text-[14px] font-semibold text-on-surface"
            >
              Platform
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onEnterWorkspace('marketplace');
              }}
              className="text-left py-2 font-label text-[14px] font-semibold text-on-surface"
            >
              Marketplace
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="text-left py-2 font-label text-[14px] font-semibold text-on-surface"
            >
              Carbon Projects
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('methodology')}
              className="text-left py-2 font-label text-[14px] font-semibold text-on-surface"
            >
              Methodology
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('pricing')}
              className="text-left py-2 font-label text-[14px] font-semibold text-on-surface"
            >
              Pricing
            </button>
            <div className="pt-3 border-t border-outline flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSignIn();
                }}
                className="flex-1 py-2.5 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[14px] font-semibold"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDemoModal('Growth');
                }}
                className="flex-1 py-2.5 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold"
              >
                Request a Demo
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section className="bg-surface py-16 lg:py-24 border-b border-outline">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <FadeIn className="lg:col-span-7 flex flex-col gap-6" y={10}>
              <h1 className="font-display text-[36px] leading-[40px] lg:text-[64px] lg:leading-[68px] tracking-[-0.03em] font-medium text-on-surface text-balance">
                Buy verified carbon credits against your quarterly emissions balance.
              </h1>
              <p className="font-body text-[18px] leading-[28px] text-on-surface-variant max-w-prose text-pretty">
                Log Scope 1–3 footprint entries, inspect registry documentation and upfront 2.5% transaction fees
                before checkout, and tie retired serial numbers directly to each reporting period.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenDemoModal('Growth')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold transition-colors duration-100 hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request a Demo
                </button>
                <button
                  type="button"
                  onClick={() => onEnterWorkspace('marketplace')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-surface-elevated border border-outline-strong text-on-surface font-label text-[14px] font-semibold transition-colors duration-100 hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Marketplace
                </button>
              </div>
            </FadeIn>

            <FadeIn className="lg:col-span-5 flex flex-col gap-4" delay={0.08} y={12}>
              <div className="border border-outline rounded overflow-hidden bg-surface-elevated">
                <SafeImage
                  src={HERO_FOREST_IMAGE}
                  alt="Dense misty temperate conifer forest canopy"
                  className="w-full h-72 object-cover"
                />
                <div className="p-6 border-t border-outline flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-[13px] font-medium text-on-surface-variant">
                      Northstar Logistics
                    </span>
                    <span className="font-label text-[12px] font-medium text-on-surface-variant">
                      FY 2025
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                        Held Credits
                      </span>
                      <span className="font-headline text-[26px] sm:text-[28px] leading-[34px] font-semibold tracking-tight text-on-surface tabular-nums">
                        {activeCreditsTonnes.toLocaleString()} tCO₂e
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                        Retired FY 2025
                      </span>
                      <span className="font-headline text-[26px] sm:text-[28px] leading-[34px] font-semibold tracking-tight text-primary tabular-nums">
                        {retiredTonnes.toLocaleString()} tCO₂e
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        <section id="platform" className="bg-dark-surface text-on-dark-surface py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-12">
            <FadeIn onViewport className="max-w-3xl flex flex-col gap-5">
              <h2 className="font-headline text-[28px] leading-[34px] lg:text-[44px] lg:leading-[48px] tracking-[-0.025em] font-medium text-on-dark-surface text-balance">
                Replace broker spreadsheets with direct registry records.
              </h2>
              <p className="font-body text-[18px] leading-[28px] text-on-dark-surface/90 text-pretty">
                Import quarterly utility and freight figures, compare verified projects side by side on vintage and
                permanence, and assign retired serial blocks to closed reporting periods.
              </p>
            </FadeIn>

            <FadeIn onViewport delay={0.06} className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-dark-surface-container">
              <div className="bg-dark-surface-container p-6 rounded border border-primary flex flex-col gap-2">
                <span className="font-label text-[13px] font-medium text-on-dark-surface/70">
                  01. Emissions Accounting
                </span>
                <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-dark-surface">
                  Separate estimates from verified data
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-on-dark-surface/85">
                  Log Scope 1, 2, and 3 entries by quarter. Preliminary forecasts stay marked as Estimated until
                  utility bills or carrier logs are confirmed.
                </p>
              </div>
              <div className="bg-dark-surface-container p-6 rounded border border-primary flex flex-col gap-2">
                <span className="font-label text-[13px] font-medium text-on-dark-surface/70">
                  02. Credit Procurement
                </span>
                <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-dark-surface">
                  See total settlement cost before checkout
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-on-dark-surface/85">
                  Filter inventory by registry, methodology, and vintage year. Review PDDs, audit notes, and the 2.5%
                  platform fee prior to confirming an order.
                </p>
              </div>
              <div className="bg-dark-surface-container p-6 rounded border border-primary flex flex-col gap-2">
                <span className="font-label text-[13px] font-medium text-on-dark-surface/70">
                  03. Retirement Allocation
                </span>
                <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-dark-surface">
                  Assign serial blocks to reporting quarters
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-on-dark-surface/85">
                  Retire held tonnes directly against Q1–Q4 balances and download CSVs or formatted retirement
                  statements for external assurance.
                </p>
              </div>
            </FadeIn>
          </div>
        </section>

        <section id="projects" className="bg-surface py-20 border-b border-outline">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl flex flex-col gap-3">
                <h2 className="font-headline text-[28px] leading-[34px] lg:text-[44px] lg:leading-[48px] tracking-[-0.025em] font-medium text-on-surface text-balance">
                  Available projects across Puro.earth, Verra VCS, and Gold Standard.
                </h2>
                <p className="font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
                  Check available pool depth, vintage year, and permanence before opening an order ticket.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onEnterWorkspace('marketplace')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-surface-elevated border border-outline-strong text-on-surface font-label text-[14px] font-semibold transition-colors duration-100 hover:bg-surface-container shrink-0 whitespace-nowrap cursor-pointer"
              >
                View All Projects
              </button>
            </div>

            <FadeIn onViewport delay={0.05} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {featuredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-surface-elevated border border-outline rounded p-6 flex flex-col justify-between gap-5 h-full transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <header className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2 text-[12px] font-label font-medium">
                      <span className="text-primary">{project.category}</span>
                      <span className="text-on-surface-variant tabular-nums">Vintage {project.vintage}</span>
                    </div>
                    <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                      {project.name}
                    </h3>
                    <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                      {project.location} · {project.registryDisplay}
                    </p>
                  </header>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-outline">
                    <div>
                      <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                        Price / Tonne
                      </span>
                      <span className="font-title text-[18px] leading-[24px] font-semibold text-on-surface tabular-nums">
                        ${project.pricePerTonne.toFixed(2)}
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                        Available
                      </span>
                      <span className="font-title text-[18px] leading-[24px] font-semibold text-on-surface tabular-nums">
                        {project.availableTonnes.toLocaleString()} tCO₂e
                      </span>
                    </div>
                  </div>
                  <footer className="pt-2">
                    <button
                      type="button"
                      onClick={() => onInspectProject(project.id)}
                      className="w-full inline-flex items-center justify-center px-4 py-2 rounded-sm bg-surface-elevated border border-outline-strong text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container transition-colors duration-100 cursor-pointer"
                    >
                      Inspect Project
                    </button>
                  </footer>
                </article>
              ))}
            </FadeIn>
          </div>
        </section>

        <section id="methodology" className="bg-surface-container py-20 border-b border-outline">
          <FadeIn onViewport className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <SafeImage
                src={BOTANICAL_MOSS_IMAGE}
                alt="Close-up botanical texture of dark forest moss and fern fronds on wet slate"
                className="w-full h-80 object-cover rounded border border-outline"
              />
            </div>
            <div className="lg:col-span-7 flex flex-col gap-6">
              <h2 className="font-headline text-[28px] leading-[34px] lg:text-[44px] lg:leading-[48px] tracking-[-0.025em] font-medium text-on-surface text-balance">
                Built for assurance reviews and finance close
              </h2>
              <p className="font-body text-[18px] leading-[28px] text-on-surface-variant max-w-prose text-pretty">
                External reviewers and treasury leads see the exact same numbers. CARBON keeps unverified forecasts
                distinct from audited footprints, locks retired serial ranges to specific quarters, and enforces team
                role permissions on every transaction.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-outline">
                <div>
                  <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface mb-1">
                    Audit Status
                  </h3>
                  <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                    Forecasts stay labeled Estimated until supporting invoices are confirmed.
                  </p>
                </div>
                <div>
                  <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface mb-1">
                    Upfront Fee Breakdown
                  </h3>
                  <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                    Unit cost and the 2.5% transaction fee appear on every order review screen.
                  </p>
                </div>
                <div>
                  <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface mb-1">
                    Serial Allocation
                  </h3>
                  <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                    Retired tonnes deduct from held inventory and bind permanently to a quarter.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </section>

        <section id="pricing" className="bg-surface py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
            <div className="max-w-2xl flex flex-col gap-3">
              <h2 className="font-headline text-[28px] leading-[34px] lg:text-[44px] lg:leading-[48px] tracking-[-0.025em] font-medium text-on-surface text-balance">
                Software plans scaled by entity count and team permissions
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                Every tier includes registry marketplace access with a flat 2.5% transaction fee shown at checkout.
              </p>
            </div>

            <FadeIn onViewport delay={0.05} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <div className="bg-surface-elevated border border-outline rounded p-6 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <span className="font-title text-[15px] font-semibold text-on-surface-variant">
                    Starter
                  </span>
                  <p className="font-headline text-[28px] leading-[34px] font-semibold tracking-tight text-on-surface tabular-nums">
                    $199 <span className="font-body text-[13px] font-normal text-on-surface-variant">/ month</span>
                  </p>
                  <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                    For SMBs establishing core emissions tracking and marketplace access.
                  </p>
                  <ul className="flex flex-col gap-2 pt-4 border-t border-outline font-body text-[13px] leading-[20px] text-on-surface">
                    <li>1 Organization Entity · 3 Seats</li>
                    <li>Core Emissions Ledger</li>
                    <li>Standard CSV &amp; PDF Exports</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenDemoModal('Starter')}
                  className="w-full px-4 py-2.5 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container transition-colors duration-100 cursor-pointer"
                >
                  Select Starter
                </button>
              </div>

              <div className="bg-surface-elevated border border-primary ring-1 ring-primary/15 rounded p-6 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-title text-[15px] font-semibold text-primary">
                      Growth
                    </span>
                    <span className="font-label text-[12px] font-medium text-primary">
                      Recommended
                    </span>
                  </div>
                  <p className="font-headline text-[28px] leading-[34px] font-semibold tracking-tight text-on-surface tabular-nums">
                    $599 <span className="font-body text-[13px] font-normal text-on-surface-variant">/ month</span>
                  </p>
                  <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                    For mid-market ESG and finance teams managing multi-period portfolios.
                  </p>
                  <ul className="flex flex-col gap-2 pt-4 border-t border-outline font-body text-[13px] leading-[20px] text-on-surface">
                    <li>Up to 5 Entities · 15 Seats</li>
                    <li>Project Comparison &amp; Allocation</li>
                    <li>Audit-Ready Retirement Statements</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenDemoModal('Growth')}
                  className="w-full px-4 py-2.5 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold hover:bg-primary hover:text-on-primary transition-colors duration-100 cursor-pointer"
                >
                  Request a Demo
                </button>
              </div>

              <div className="bg-surface-elevated border border-outline rounded p-6 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <span className="font-title text-[15px] font-semibold text-on-surface-variant">
                    Enterprise
                  </span>
                  <p className="font-headline text-[28px] leading-[34px] font-semibold tracking-tight text-on-surface">Custom</p>
                  <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                    For global organizations and environmental consultants managing client portfolios.
                  </p>
                  <ul className="flex flex-col gap-2 pt-4 border-t border-outline font-body text-[13px] leading-[20px] text-on-surface">
                    <li>Unlimited Entities &amp; Seats</li>
                    <li>SSO / SAML &amp; Role Permissions</li>
                    <li>API Access &amp; Custom Reporting</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenDemoModal('Enterprise')}
                  className="w-full px-4 py-2.5 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container transition-colors duration-100 cursor-pointer"
                >
                  Contact Sales
                </button>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      <footer className="bg-dark-surface text-on-dark-surface py-14 border-t border-dark-surface-container mt-auto">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row justify-between gap-8 pb-10 border-b border-dark-surface-container">
            <div className="flex flex-col gap-3 max-w-sm">
              <div className="flex items-center gap-2">
                <BrandMark variant="dark" size={20} />
                <span className="font-headline text-[18px] font-semibold text-on-dark-surface">carbon</span>
              </div>
              <p className="font-body text-[13px] leading-[20px] text-on-dark-surface/80">
                Corporate emissions accounting, credit procurement, and quarterly retirement records.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 font-body text-[13px] leading-[20px]">
              <div className="flex flex-col gap-2">
                <span className="font-label text-[13px] font-semibold text-on-dark-surface">
                  Product
                </span>
                <button
                  type="button"
                  onClick={() => scrollToSection('platform')}
                  className="text-left text-on-dark-surface/75 hover:text-on-dark-surface cursor-pointer"
                >
                  Platform
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('methodology')}
                  className="text-left text-on-dark-surface/75 hover:text-on-dark-surface cursor-pointer"
                >
                  Methodology
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('pricing')}
                  className="text-left text-on-dark-surface/75 hover:text-on-dark-surface cursor-pointer"
                >
                  Pricing
                </button>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-label text-[13px] font-semibold text-on-dark-surface">
                  Exchange
                </span>
                <button
                  type="button"
                  onClick={() => onEnterWorkspace('marketplace')}
                  className="text-left text-on-dark-surface/75 hover:text-on-dark-surface cursor-pointer"
                >
                  Marketplace
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="text-left text-on-dark-surface/75 hover:text-on-dark-surface cursor-pointer"
                >
                  Carbon Projects
                </button>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-label text-[13px] font-semibold text-on-dark-surface">
                  Workspace
                </span>
                <button
                  type="button"
                  onClick={() => onEnterWorkspace('overview')}
                  className="text-left text-on-dark-surface/75 hover:text-on-dark-surface cursor-pointer"
                >
                  Overview Demo
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDemoModal('Enterprise')}
                  className="text-left text-on-dark-surface/75 hover:text-on-dark-surface cursor-pointer"
                >
                  Contact
                </button>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-label text-[13px] font-semibold text-on-dark-surface">
                  Access
                </span>
                <button
                  type="button"
                  onClick={onOpenSignIn}
                  className="text-left text-on-dark-surface/75 hover:text-on-dark-surface cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDemoModal('Growth')}
                  className="text-left text-on-dark-surface/75 hover:text-on-dark-surface cursor-pointer"
                >
                  Request a Demo
                </button>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-between gap-4 font-body text-[13px] text-on-dark-surface/75">
            <span>© 2026 CARBON. Carbon accounting and credit procurement software.</span>
            <span>Project inventory and transaction figures shown for demonstration.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
