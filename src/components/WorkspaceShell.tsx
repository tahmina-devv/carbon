import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  ChevronsUpDown,
  Cloud,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Store,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NotificationItem, Organization, WorkspaceTab } from '../types/carbon';

interface WorkspaceShellProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  onExitToHomepage: () => void;
  organizations: Organization[];
  activeOrg: Organization;
  onSelectOrg: (orgId: string) => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onOpenSearchModal: () => void;
  detailProjectName?: string;
  children: ReactNode;
}

const NAV_ITEMS: { id: WorkspaceTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'emissions', label: 'Emissions', icon: Cloud },
  { id: 'marketplace', label: 'Marketplace', icon: Store },
  { id: 'portfolio', label: 'Portfolio', icon: Wallet },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'team', label: 'Team', icon: Users },
];

const TAB_TITLES: Record<Exclude<WorkspaceTab, 'project-detail'>, string> = {
  overview: 'Overview',
  emissions: 'Emissions',
  marketplace: 'Marketplace',
  portfolio: 'Portfolio',
  reports: 'Reports',
  team: 'Team',
};

export function WorkspaceShell({
  activeTab,
  onSelectTab,
  onExitToHomepage,
  organizations,
  activeOrg,
  onSelectOrg,
  notifications,
  onMarkAllRead,
  onOpenSearchModal,
  detailProjectName,
  children,
}: WorkspaceShellProps) {
  const [orgMenuOpen, setOrgMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const orgMenuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (orgMenuRef.current && !orgMenuRef.current.contains(e.target as Node)) {
        setOrgMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isNavItemActive = (itemId: WorkspaceTab) => {
    if (itemId === 'marketplace' && activeTab === 'project-detail') {
      return true;
    }
    return activeTab === itemId;
  };

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full">
      <div className="flex flex-col">
        <div className="h-16 px-5 flex items-center justify-between border-b border-dark-surface-container">
          <button
            type="button"
            onClick={onExitToHomepage}
            className="flex items-center gap-2.5 text-on-primary hover:opacity-90 transition-opacity cursor-pointer"
            title="Return to Public Homepage"
          >
            <BrandMark variant="dark" size={20} />
            <span className="font-headline text-[18px] font-semibold text-on-primary">carbon</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close workspace navigation"
            className="lg:hidden text-on-primary/80 hover:text-on-primary p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 border-b border-dark-surface-container relative" ref={orgMenuRef}>
          <button
            type="button"
            onClick={() => setOrgMenuOpen((prev) => !prev)}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-sm bg-dark-surface-container text-on-dark-surface text-left hover:bg-[#1e432c] transition-colors cursor-pointer"
          >
            <div className="min-w-0">
              <span className="font-label text-[11px] font-medium text-on-primary/65 block">
                Organization
              </span>
              <span className="font-label text-[14px] font-semibold text-on-primary truncate block">
                {activeOrg.name}
              </span>
            </div>
            <ChevronsUpDown className="w-4 h-4 text-on-primary/80 shrink-0" aria-hidden="true" />
          </button>

          {orgMenuOpen && (
            <div className="absolute left-4 right-4 top-full mt-1 bg-surface-elevated border border-outline rounded-sm shadow-sm z-40 py-1 text-on-surface">
              {organizations.map((org) => (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => {
                    onSelectOrg(org.id);
                    setOrgMenuOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left flex flex-col gap-0.5 hover:bg-surface-container transition-colors cursor-pointer ${
                    org.id === activeOrg.id ? 'bg-surface-container font-semibold' : ''
                  }`}
                >
                  <span className="font-label text-[13px] text-on-surface truncate">{org.name}</span>
                  <span className="font-body text-[11px] text-on-surface-variant truncate">{org.sector}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <nav className="p-3 flex flex-col gap-1" aria-label="Workspace">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavItemActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  setMobileNavOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-sm font-label text-[14px] font-semibold transition-colors duration-100 text-left cursor-pointer ${
                  active
                    ? 'bg-dark-surface-container text-on-primary'
                    : 'text-on-primary/80 hover:text-on-primary hover:bg-dark-surface-container'
                }`}
              >
                <Icon
                  className={`w-[18px] h-[18px] shrink-0 ${active ? 'text-accent' : 'text-on-primary/80'}`}
                  aria-hidden="true"
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-dark-surface-container flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="min-w-0">
            <p className="font-label text-[14px] font-semibold text-on-primary truncate">Elena Vance</p>
            <p className="font-body text-[12px] text-on-primary/75 truncate">ESG Lead · Admin</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onExitToHomepage}
          title="Return to Public Site"
          aria-label="Return to Public Site"
          className="p-1.5 rounded-sm text-on-primary/75 hover:text-on-primary hover:bg-dark-surface-container transition-colors cursor-pointer shrink-0"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-surface text-on-surface">
      <aside className="hidden lg:flex w-60 shrink-0 min-h-screen bg-primary text-on-primary flex-col border-r border-dark-surface-container sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {mobileNavOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-64 max-w-[80vw] bg-primary text-on-primary min-h-screen z-10 flex flex-col">
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        {activeTab === 'project-detail' ? (
          <header className="h-16 px-4 sm:px-8 bg-surface border-b border-outline flex items-center justify-between gap-4 sticky top-0 z-20">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline bg-surface-elevated text-on-surface shrink-0"
              >
                <Menu className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('marketplace')}
                className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Marketplace</span>
              </button>
              <span className="text-outline">/</span>
              <h1 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface truncate">
                {detailProjectName || 'Project Detail'}
              </h1>
            </div>
          </header>
        ) : (
          <header className="h-16 px-4 sm:px-8 bg-surface border-b border-outline flex items-center justify-between gap-4 sticky top-0 z-20">
            <div className="flex items-baseline gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline bg-surface-elevated text-on-surface shrink-0 self-center"
              >
                <Menu className="w-4 h-4" />
              </button>
              <h1 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface whitespace-nowrap">
                {TAB_TITLES[activeTab]}
              </h1>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenSearchModal}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-surface-elevated border border-outline text-on-surface-variant font-body text-[13px] hover:border-outline-strong transition-colors duration-100 whitespace-nowrap cursor-pointer"
              >
                <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Search projects or transactions...</span>
                <span className="hidden md:inline font-label text-[11px] font-medium text-on-surface-variant/80">
                  ⌘K
                </span>
              </button>

              <div className="relative" ref={notifRef}>
                <button
                  type="button"
                  onClick={() => setNotifOpen((prev) => !prev)}
                  aria-label="Notifications"
                  className="relative inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline bg-surface-elevated text-on-surface hover:bg-surface-container transition-colors duration-100 cursor-pointer"
                >
                  <Bell className="w-[18px] h-[18px]" aria-hidden="true" />
                  {unreadCount > 0 && (
                    <span className="sr-only">{unreadCount} unread notifications</span>
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-surface-elevated border border-outline rounded shadow-sm z-40 overflow-hidden">
                    <div className="px-4 py-3 border-b border-outline flex items-center justify-between bg-surface-container">
                      <span className="font-label text-[12px] font-semibold text-on-surface">
                        Activity Alerts
                      </span>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={onMarkAllRead}
                          className="font-label text-[12px] font-semibold text-primary hover:underline cursor-pointer"
                        >
                          Mark read
                        </button>
                      )}
                    </div>
                    <div className="divide-y divide-outline max-h-72 overflow-y-auto">
                      {notifications.map((n) => (
                        <div key={n.id} className={`p-3.5 ${!n.read ? 'bg-surface' : 'bg-surface-elevated'}`}>
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-label text-[13px] font-semibold text-on-surface">{n.title}</p>
                            <span className="font-body text-[11px] text-on-surface-variant whitespace-nowrap">
                              {n.time}
                            </span>
                          </div>
                          <p className="font-body text-[12px] text-on-surface-variant mt-1">{n.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>
        )}

        <div className="flex-1 flex flex-col">{children}</div>
      </div>
    </div>
  );
}
