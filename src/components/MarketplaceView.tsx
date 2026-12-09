import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeftRight, Search } from 'lucide-react';
import { CarbonProject } from '../types/carbon';

interface MarketplaceViewProps {
  projects: CarbonProject[];
  comparedIds: string[];
  onToggleCompare: (projectId: string) => void;
  onOpenCompareModal: () => void;
  onInspectProject: (projectId: string) => void;
}

export function MarketplaceView({
  projects,
  comparedIds,
  onToggleCompare,
  onOpenCompareModal,
  onInspectProject,
}: MarketplaceViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [registryFilter, setRegistryFilter] = useState('All Registries');
  const [vintageFilter, setVintageFilter] = useState('All Vintages');

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesQuery =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.id.toLowerCase().includes(q) ||
        project.location.toLowerCase().includes(q);
      const matchesCategory =
        categoryFilter === 'All Categories' || project.category === categoryFilter;
      const matchesRegistry =
        registryFilter === 'All Registries' || project.registry === registryFilter;
      const matchesVintage =
        vintageFilter === 'All Vintages' || String(project.vintage) === vintageFilter;

      return matchesQuery && matchesCategory && matchesRegistry && matchesVintage;
    });
  }, [projects, searchQuery, categoryFilter, registryFilter, vintageFilter]);

  const totalAvailableTonnes = filteredProjects.reduce((sum, p) => sum + p.availableTonnes, 0);

  const resetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All Categories');
    setRegistryFilter('All Registries');
    setVintageFilter('All Vintages');
  };

  return (
    <main className="p-6 sm:p-8 flex flex-col gap-6 max-w-6xl w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
            Carbon Credit Exchange
          </h2>
          <p className="font-body text-[13px] leading-[20px] text-on-surface-variant mt-1 tabular-nums">
            Showing {filteredProjects.length} project{filteredProjects.length === 1 ? '' : 's'} ·{' '}
            {totalAvailableTonnes.toLocaleString()} tCO₂e available
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCompareModal}
            disabled={comparedIds.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-surface-elevated border border-outline-strong text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-100 whitespace-nowrap cursor-pointer"
          >
            <ArrowLeftRight className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Compare Selected ({comparedIds.length})</span>
          </button>
        </div>
      </div>

      <div className="bg-surface-elevated border border-outline rounded p-4 flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[220px] relative">
          <Search
            className="w-[18px] h-[18px] text-on-surface-variant absolute left-3 top-2.5 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by project name, ID, or region..."
            aria-label="Search projects"
            className="w-full pl-9 pr-3 py-2 rounded-sm border border-outline bg-surface text-on-surface font-body text-[13px] focus:border-primary focus:outline-none"
          />
        </div>
        <select
          aria-label="Project Type"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 rounded-sm border border-outline bg-surface text-on-surface font-body text-[13px] focus:border-primary focus:outline-none cursor-pointer"
        >
          <option>All Categories</option>
          <option>Biochar Removal</option>
          <option>Reforestation</option>
          <option>Direct Air Capture</option>
          <option>Peatland Rewetting</option>
        </select>
        <select
          aria-label="Registry"
          value={registryFilter}
          onChange={(e) => setRegistryFilter(e.target.value)}
          className="px-3 py-2 rounded-sm border border-outline bg-surface text-on-surface font-body text-[13px] focus:border-primary focus:outline-none cursor-pointer"
        >
          <option>All Registries</option>
          <option>Puro.earth</option>
          <option>Verra VCS</option>
          <option>Gold Standard</option>
          <option>Peatland Code</option>
        </select>
        <select
          aria-label="Vintage Year"
          value={vintageFilter}
          onChange={(e) => setVintageFilter(e.target.value)}
          className="px-3 py-2 rounded-sm border border-outline bg-surface text-on-surface font-body text-[13px] focus:border-primary focus:outline-none cursor-pointer"
        >
          <option>All Vintages</option>
          <option>2024</option>
          <option>2023</option>
        </select>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="bg-surface-elevated border border-outline rounded p-12 text-center flex flex-col items-center gap-3">
          <p className="font-title text-[18px] font-semibold text-on-surface">
            No projects match your active filters
          </p>
          <p className="font-body text-[14px] text-on-surface-variant max-w-md">
            Adjust your category, registry, or vintage filters to view available carbon credit inventory.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 px-4 py-2 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch" aria-label="Available projects">
          {filteredProjects.map((project, index) => {
            const isCompared = comparedIds.includes(project.id);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`bg-surface-elevated rounded p-6 flex flex-col justify-between gap-5 h-full transition-[border-color,transform] duration-150 hover:-translate-y-0.5 ${
                  isCompared ? 'border border-primary ring-1 ring-primary/15' : 'border border-outline'
                }`}
              >
                <header className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-[12px] font-medium text-primary">
                      {project.category}
                    </span>
                    <label
                      className={`inline-flex items-center gap-1.5 font-label text-[12px] font-medium cursor-pointer ${
                        isCompared ? 'text-on-surface' : 'text-on-surface-variant'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isCompared}
                        onChange={() => onToggleCompare(project.id)}
                        className="rounded-xs border-outline-strong text-primary accent-primary focus:ring-primary w-4 h-4 cursor-pointer"
                      />
                      <span>Compare</span>
                    </label>
                  </div>
                  <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                    {project.name}
                  </h3>
                  <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                    {project.location} · {project.registryDisplay} · Vintage {project.vintage}
                  </p>
                </header>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-outline">
                  <div>
                    <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                      Price / Tonne
                    </span>
                    <span className="font-title text-[18px] leading-[24px] font-semibold text-on-surface tabular-nums mt-0.5 block">
                      ${project.pricePerTonne.toFixed(2)}
                    </span>
                  </div>
                  <div>
                    <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                      Available
                    </span>
                    <span className="font-title text-[18px] leading-[24px] font-semibold text-on-surface tabular-nums mt-0.5 block">
                      {project.availableTonnes.toLocaleString()} tCO₂e
                    </span>
                  </div>
                  <div>
                    <span className="font-label text-[12px] font-medium text-on-surface-variant block">
                      {project.secondaryMetricLabel}
                    </span>
                    <span className="font-body text-[14px] leading-[22px] text-on-surface font-medium mt-0.5 block">
                      {project.secondaryMetricValue}
                    </span>
                  </div>
                </div>

                <footer className="pt-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onInspectProject(project.id)}
                    className="flex-1 px-4 py-2 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container transition-colors duration-100 cursor-pointer"
                  >
                    Inspect Project
                  </button>
                </footer>
              </motion.article>
            );
          })}
        </section>
      )}
    </main>
  );
}
