export type IncomeCategory = "veryLow" | "low" | "moderate" | "aboveModerate";

export type ProjectStatus =
  | "filed"
  | "approved"
  | "under_construction"
  | "completed"
  | "withdrawn"
  | "stalled";

export interface RHNATargets {
  cycleName: string;
  cycleStart: string;
  cycleEnd: string;
  targets: Record<IncomeCategory, number>;
}

export interface Project {
  projectId: string;
  name: string;
  address: string;
  councilDistrict: number;
  units: number;
  incomeCategory: IncomeCategory;
  status: ProjectStatus;
  filedDate: string;
  approvedDate: string | null;
  startDate: string | null;
  completionDate: string | null;
}

export interface Snapshot {
  generatedAt: string;
  projects: Project[];
}

export interface CumulativeTotals {
  incomeCategory: IncomeCategory;
  filed: number;
  approved: number;
  underConstruction: number;
  completed: number;
  total: number;
}

export interface ProgressData {
  incomeCategory: IncomeCategory;
  categoryLabel: string;
  required: number;
  filed: number;
  approved: number;
  underConstruction: number;
  completed: number;
  percentOfRHNA: number;
}

export interface WeeklyDelta {
  projectId: string;
  name: string;
  address: string;
  units: number;
  incomeCategory: IncomeCategory;
  changeType: "new_filing" | "approved" | "construction_started" | "completed" | "withdrawn";
  date: string;
}
