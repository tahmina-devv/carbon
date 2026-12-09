export type WorkspaceTab =
  | 'overview'
  | 'emissions'
  | 'marketplace'
  | 'project-detail'
  | 'portfolio'
  | 'reports'
  | 'team';

export type ViewMode = 'homepage' | WorkspaceTab;

export type ProjectCategory =
  | 'Biochar Removal'
  | 'Reforestation'
  | 'Direct Air Capture'
  | 'Peatland Rewetting';

export type RegistryName =
  | 'Puro.earth'
  | 'Verra VCS'
  | 'Gold Standard'
  | 'Peatland Code';

export interface CarbonProject {
  id: string;
  name: string;
  category: ProjectCategory;
  shortTag: string;
  location: string;
  shortLocation: string;
  registry: RegistryName;
  registryDisplay: string;
  vintage: number;
  pricePerTonne: number;
  availableTonnes: number;
  durability: string;
  coBenefits: string;
  secondaryMetricLabel: 'Durability' | 'Co-Benefits';
  secondaryMetricValue: string;
  description: string;
  methodologySummary: string;
  imageUrl: string;
  imageAlt: string;
  serialPrefix: string;
  documents: {
    id: string;
    title: string;
    subtitle: string;
    type: 'pdd' | 'audit';
    summaryPoints: string[];
  }[];
}

export interface PortfolioHolding {
  projectId: string;
  projectName: string;
  category: ProjectCategory;
  registryDisplay: string;
  vintage: number;
  heldTonnes: number;
  retiredTonnes: number;
  unitCost: number;
  serialRange: string;
}

export interface EmissionsEntry {
  id: string;
  date: string;
  quarter: 'Q1 2025' | 'Q2 2025' | 'Q3 2025' | 'Q4 2025';
  title: string;
  scope: 'Scope 1' | 'Scope 2' | 'Scope 3' | 'Scope 1, 2 & 3';
  status: 'Estimated' | 'Verified';
  tonnes: number;
  source: string;
}

export interface LedgerTransaction {
  id: string;
  date: string;
  title: string;
  status: 'Retired' | 'Settled' | 'Estimated' | 'Verified';
  volume: number;
  projectId?: string;
  serialRange?: string;
  period?: string;
  totalUsd?: number;
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  email: string;
  permissions: 'Admin' | 'Trader' | 'Analyst' | 'Auditor';
}

export interface Organization {
  id: string;
  name: string;
  sector: string;
  reportingYear: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
}
