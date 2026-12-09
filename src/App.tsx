import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { PageTransition } from './components/PageTransition';
import {
  INITIAL_EMISSIONS,
  INITIAL_LEDGER,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORGANIZATIONS,
  INITIAL_PORTFOLIO,
  INITIAL_PROJECTS,
  INITIAL_TEAM,
} from './data/sampleData';
import {
  CarbonProject,
  EmissionsEntry,
  LedgerTransaction,
  NotificationItem,
  PortfolioHolding,
  TeamMember,
  ViewMode,
  WorkspaceTab,
} from './types/carbon';
import { HomepageView } from './components/HomepageView';
import { WorkspaceShell } from './components/WorkspaceShell';
import { OverviewView } from './components/OverviewView';
import { MarketplaceView } from './components/MarketplaceView';
import { ProjectDetailView } from './components/ProjectDetailView';
import { EmissionsView } from './components/EmissionsView';
import { PortfolioView } from './components/PortfolioView';
import { ReportsView } from './components/ReportsView';
import { TeamView } from './components/TeamView';
import {
  CompareProjectsModal,
  DemoRequestModal,
  RecordEmissionsModal,
  RetireCreditsModal,
  SearchLedgerModal,
  SignInModal,
} from './components/WorkspaceModals';

const STORAGE_KEY = 'carbon_platform_state_v2';

interface PersistedState {
  projects: CarbonProject[];
  portfolio: PortfolioHolding[];
  emissions: EmissionsEntry[];
  ledger: LedgerTransaction[];
  team: TeamMember[];
  notifications: NotificationItem[];
  comparedIds: string[];
  activeOrgId: string;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (parsed.projects && parsed.portfolio && parsed.emissions && parsed.ledger) {
        return {
          projects: parsed.projects,
          portfolio: parsed.portfolio,
          emissions: parsed.emissions,
          ledger: parsed.ledger,
          team: parsed.team || INITIAL_TEAM,
          notifications: parsed.notifications || INITIAL_NOTIFICATIONS,
          comparedIds: parsed.comparedIds || ['PRJ-SE-4018', 'PRJ-CA-2190'],
          activeOrgId: parsed.activeOrgId || INITIAL_ORGANIZATIONS[0].id,
        };
      }
    }
  } catch {
  }

  return {
    projects: INITIAL_PROJECTS,
    portfolio: INITIAL_PORTFOLIO,
    emissions: INITIAL_EMISSIONS,
    ledger: INITIAL_LEDGER,
    team: INITIAL_TEAM,
    notifications: INITIAL_NOTIFICATIONS,
    comparedIds: ['PRJ-SE-4018', 'PRJ-CA-2190'],
    activeOrgId: INITIAL_ORGANIZATIONS[0].id,
  };
}

function parseHashRoute(): { view: ViewMode; projectId: string } {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash) return { view: 'homepage', projectId: INITIAL_PROJECTS[0].id };
  if (hash.startsWith('marketplace/')) {
    const pid = hash.split('/')[1] || INITIAL_PROJECTS[0].id;
    return { view: 'project-detail', projectId: pid };
  }
  const validTabs: WorkspaceTab[] = [
    'overview',
    'emissions',
    'marketplace',
    'portfolio',
    'reports',
    'team',
  ];
  if (validTabs.includes(hash as WorkspaceTab)) {
    return { view: hash as WorkspaceTab, projectId: INITIAL_PROJECTS[0].id };
  }
  return { view: 'homepage', projectId: INITIAL_PROJECTS[0].id };
}

export default function App() {
  const initialRoute = parseHashRoute();
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [viewMode, setViewMode] = useState<ViewMode>(initialRoute.view);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(initialRoute.projectId);

  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [recordEmissionsOpen, setRecordEmissionsOpen] = useState(false);
  const [retireProjectId, setRetireProjectId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [demoPlan, setDemoPlan] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
    }
  }, [state]);

  const navigateTo = useCallback((nextView: ViewMode, projectId?: string) => {
    setViewMode(nextView);
    if (projectId) {
      setSelectedProjectId(projectId);
    }
    if (nextView === 'homepage') {
      window.location.hash = '';
    } else if (nextView === 'project-detail') {
      window.location.hash = `#/marketplace/${projectId || selectedProjectId}`;
    } else {
      window.location.hash = `#/${nextView}`;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [selectedProjectId]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setViewMode(next.view);
      setSelectedProjectId(next.projectId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (viewMode !== 'homepage') {
          e.preventDefault();
          setSearchOpen((prev) => !prev);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 4000);
  };

  const activeOrg =
    INITIAL_ORGANIZATIONS.find((o) => o.id === state.activeOrgId) || INITIAL_ORGANIZATIONS[0];

  const activeProject =
    state.projects.find((p) => p.id === selectedProjectId) || state.projects[0];

  const totalActiveCredits = state.portfolio.reduce((sum, p) => sum + p.heldTonnes, 0);
  const totalRetiredCredits = state.portfolio.reduce((sum, p) => sum + p.retiredTonnes, 0);

  const handleToggleCompare = (projectId: string) => {
    setState((prev) => {
      const exists = prev.comparedIds.includes(projectId);
      const nextCompared = exists
        ? prev.comparedIds.filter((id) => id !== projectId)
        : [...prev.comparedIds, projectId];
      return { ...prev, comparedIds: nextCompared };
    });
  };

  const handlePlaceOrder = (projectId: string, quantity: number) => {
    const project = state.projects.find((p) => p.id === projectId);
    if (!project || quantity < 1 || quantity > project.availableTonnes) return;

    const subtotal = quantity * project.pricePerTonne;
    const totalUsd = subtotal * 1.025;
    const serialStart = Math.floor(1000 + Math.random() * 8000);
    const serialEnd = serialStart + quantity - 1;
    const newSerial = `${project.serialPrefix}-00${serialStart} to 00${serialEnd}`;

    setState((prev) => {
      const updatedProjects = prev.projects.map((p) =>
        p.id === projectId ? { ...p, availableTonnes: p.availableTonnes - quantity } : p
      );

      const existingHolding = prev.portfolio.find((h) => h.projectId === projectId);
      const updatedPortfolio = existingHolding
        ? prev.portfolio.map((h) =>
            h.projectId === projectId ? { ...h, heldTonnes: h.heldTonnes + quantity } : h
          )
        : [
            ...prev.portfolio,
            {
              projectId: project.id,
              projectName: project.name,
              category: project.category,
              registryDisplay: project.registryDisplay,
              vintage: project.vintage,
              heldTonnes: quantity,
              retiredTonnes: 0,
              unitCost: project.pricePerTonne,
              serialRange: newSerial,
            },
          ];

      const newTxn: LedgerTransaction = {
        id: `TXN-${Date.now().toString().slice(-4)}`,
        date: '2026-12-08',
        title: project.name,
        status: 'Settled',
        volume: quantity,
        projectId: project.id,
        serialRange: newSerial,
        totalUsd,
      };

      const newNotif: NotificationItem = {
        id: `NTF-${Date.now()}`,
        title: 'Order settled to portfolio',
        detail: `${quantity.toLocaleString()} tCO₂e from ${project.name} added to held inventory.`,
        time: 'Just now',
        read: false,
      };

      return {
        ...prev,
        projects: updatedProjects,
        portfolio: updatedPortfolio,
        ledger: [newTxn, ...prev.ledger],
        notifications: [newNotif, ...prev.notifications],
      };
    });

    showToast(`Settled ${quantity.toLocaleString()} tCO₂e from ${project.name} into Active Portfolio.`);
    navigateTo('portfolio');
  };

  const handleAddEmissions = (entry: Omit<EmissionsEntry, 'id'>) => {
    const newEntry: EmissionsEntry = {
      ...entry,
      id: `EM-${Date.now().toString().slice(-4)}`,
    };
    const newTxn: LedgerTransaction = {
      id: `TXN-${Date.now().toString().slice(-4)}`,
      date: entry.date,
      title: entry.title,
      status: entry.status,
      volume: entry.tonnes,
      period: entry.quarter,
    };

    setState((prev) => ({
      ...prev,
      emissions: [newEntry, ...prev.emissions],
      ledger: [newTxn, ...prev.ledger],
    }));

    showToast(`Recorded ${entry.tonnes.toLocaleString()} tCO₂e (${entry.status}) for ${entry.quarter}.`);
  };

  const handleVerifyEmissionsEntry = (entryId: string) => {
    setState((prev) => ({
      ...prev,
      emissions: prev.emissions.map((e) =>
        e.id === entryId ? { ...e, status: 'Verified' } : e
      ),
    }));
    showToast('Emissions period marked as Verified.');
  };

  const handleRetireCredits = (
    projectId: string,
    volume: number,
    period: EmissionsEntry['quarter']
  ) => {
    const holding = state.portfolio.find((h) => h.projectId === projectId);
    if (!holding || volume < 1 || volume > holding.heldTonnes) return;

    const proj = state.projects.find((p) => p.id === projectId);
    const prefix = proj?.serialPrefix || projectId;
    const serialRange = `${prefix}-RET-${period.replace(' ', '')}-${volume}`;

    const newTxn: LedgerTransaction = {
      id: `TXN-${Date.now().toString().slice(-4)}`,
      date: '2026-12-08',
      title: holding.projectName,
      status: 'Retired',
      volume,
      projectId,
      serialRange,
      period,
    };

    setState((prev) => ({
      ...prev,
      portfolio: prev.portfolio.map((h) =>
        h.projectId === projectId
          ? {
              ...h,
              heldTonnes: h.heldTonnes - volume,
              retiredTonnes: h.retiredTonnes + volume,
            }
          : h
      ),
      ledger: [newTxn, ...prev.ledger],
      notifications: [
        {
          id: `NTF-${Date.now()}`,
          title: 'Credits retired & linked',
          detail: `${volume.toLocaleString()} tCO₂e from ${holding.projectName} retired against ${period}.`,
          time: 'Just now',
          read: false,
        },
        ...prev.notifications,
      ],
    }));

    showToast(`Retired ${volume.toLocaleString()} tCO₂e from ${holding.projectName} (${period}).`);
  };

  const handleInviteMember = (member: Omit<TeamMember, 'id' | 'initials'>) => {
    const initials = member.name
      .split(/\s+/)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('')
      .slice(0, 2);

    setState((prev) => ({
      ...prev,
      team: [
        ...prev.team,
        {
          ...member,
          id: `USR-${Date.now().toString().slice(-3)}`,
          initials: initials || 'TM',
        },
      ],
    }));
    showToast(`Added ${member.name} to ${activeOrg.name}.`);
  };

  const handleResetSampleData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      projects: INITIAL_PROJECTS,
      portfolio: INITIAL_PORTFOLIO,
      emissions: INITIAL_EMISSIONS,
      ledger: INITIAL_LEDGER,
      team: INITIAL_TEAM,
      notifications: INITIAL_NOTIFICATIONS,
      comparedIds: ['PRJ-SE-4018', 'PRJ-CA-2190'],
      activeOrgId: INITIAL_ORGANIZATIONS[0].id,
    });
    showToast('Workspace restored to initial illustrative sample data.');
  };

  const comparedProjects = state.projects.filter((p) => state.comparedIds.includes(p.id));
  const retireHolding = state.portfolio.find((h) => h.projectId === retireProjectId) || null;

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {viewMode === 'homepage' ? (
          <PageTransition key="homepage">
            <HomepageView
              projects={state.projects}
              activeCreditsTonnes={totalActiveCredits}
              retiredTonnes={totalRetiredCredits}
              onEnterWorkspace={(tab = 'overview') => navigateTo(tab)}
              onInspectProject={(projectId) => navigateTo('project-detail', projectId)}
              onOpenSignIn={() => setSignInOpen(true)}
              onOpenDemoModal={(plan = 'Growth') => setDemoPlan(plan)}
            />
          </PageTransition>
        ) : (
          <PageTransition key="workspace-shell">
            <WorkspaceShell
              activeTab={viewMode}
              onSelectTab={(tab) => navigateTo(tab)}
              onExitToHomepage={() => navigateTo('homepage')}
              organizations={INITIAL_ORGANIZATIONS}
              activeOrg={activeOrg}
              onSelectOrg={(orgId) => {
                setState((prev) => ({ ...prev, activeOrgId: orgId }));
                const org = INITIAL_ORGANIZATIONS.find((o) => o.id === orgId);
                if (org) showToast(`Switched active organization to ${org.name}.`);
              }}
              notifications={state.notifications}
              onMarkAllRead={() =>
                setState((prev) => ({
                  ...prev,
                  notifications: prev.notifications.map((n) => ({ ...n, read: true })),
                }))
              }
              onOpenSearchModal={() => setSearchOpen(true)}
              detailProjectName={viewMode === 'project-detail' ? activeProject.name : undefined}
            >
              <AnimatePresence mode="wait">
                <PageTransition
                  key={viewMode === 'project-detail' ? `project-${selectedProjectId}` : viewMode}
                >
                  {viewMode === 'overview' && (
                    <OverviewView
                      emissions={state.emissions}
                      portfolio={state.portfolio}
                      ledger={state.ledger}
                      onRecordEmissions={() => setRecordEmissionsOpen(true)}
                      onNavigate={(tab) => navigateTo(tab)}
                    />
                  )}

                  {viewMode === 'marketplace' && (
                    <MarketplaceView
                      projects={state.projects}
                      comparedIds={state.comparedIds}
                      onToggleCompare={handleToggleCompare}
                      onOpenCompareModal={() => setCompareModalOpen(true)}
                      onInspectProject={(projectId) => navigateTo('project-detail', projectId)}
                    />
                  )}

                  {viewMode === 'project-detail' && (
                    <ProjectDetailView
                      project={activeProject}
                      onPlaceOrder={handlePlaceOrder}
                    />
                  )}

                  {viewMode === 'emissions' && (
                    <EmissionsView
                      emissions={state.emissions}
                      onOpenRecordModal={() => setRecordEmissionsOpen(true)}
                      onVerifyEntry={handleVerifyEmissionsEntry}
                    />
                  )}

                  {viewMode === 'portfolio' && (
                    <PortfolioView
                      portfolio={state.portfolio}
                      ledger={state.ledger}
                      onOpenRetireModal={(projectId) => setRetireProjectId(projectId)}
                      onNavigate={(tab) => navigateTo(tab)}
                      onInspectProject={(projectId) => navigateTo('project-detail', projectId)}
                    />
                  )}

                  {viewMode === 'reports' && (
                    <ReportsView
                      activeOrg={activeOrg}
                      emissions={state.emissions}
                      portfolio={state.portfolio}
                      ledger={state.ledger}
                    />
                  )}

                  {viewMode === 'team' && (
                    <TeamView
                      activeOrg={activeOrg}
                      members={state.team}
                      onInviteMember={handleInviteMember}
                      onResetSampleData={handleResetSampleData}
                    />
                  )}
                </PageTransition>
              </AnimatePresence>
            </WorkspaceShell>
          </PageTransition>
        )}
      </AnimatePresence>

      {compareModalOpen && (
        <CompareProjectsModal
          projects={comparedProjects}
          onClose={() => setCompareModalOpen(false)}
          onInspectProject={(pid) => navigateTo('project-detail', pid)}
          onRemoveCompare={(pid) => {
            handleToggleCompare(pid);
            if (comparedProjects.length <= 1) {
              setCompareModalOpen(false);
            }
          }}
        />
      )}

      {recordEmissionsOpen && (
        <RecordEmissionsModal
          onClose={() => setRecordEmissionsOpen(false)}
          onSubmit={handleAddEmissions}
        />
      )}

      {retireHolding && (
        <RetireCreditsModal
          holding={retireHolding}
          onClose={() => setRetireProjectId(null)}
          onConfirmRetire={handleRetireCredits}
        />
      )}

      {searchOpen && (
        <SearchLedgerModal
          projects={state.projects}
          ledger={state.ledger}
          onClose={() => setSearchOpen(false)}
          onSelectProject={(pid) => navigateTo('project-detail', pid)}
          onSelectPortfolio={() => navigateTo('portfolio')}
        />
      )}

      {signInOpen && (
        <SignInModal
          onClose={() => setSignInOpen(false)}
          onEnterWorkspace={() => navigateTo('overview')}
        />
      )}

      {demoPlan && (
        <DemoRequestModal
          initialPlan={demoPlan}
          onClose={() => setDemoPlan(null)}
          onEnterWorkspace={() => navigateTo('overview')}
        />
      )}

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key={toastMessage}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 right-5 z-50 bg-primary text-on-primary border border-dark-surface-container rounded-sm px-4 py-3 shadow-sm flex items-center gap-3 max-w-md"
          >
            <CheckCircle2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span className="font-body text-[13px]">{toastMessage}</span>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              aria-label="Dismiss notification"
              className="text-on-primary/70 hover:text-on-primary ml-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
