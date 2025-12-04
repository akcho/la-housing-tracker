import {
  RHNATargets,
  Snapshot,
  Project,
  IncomeCategory,
  CumulativeTotals,
  ProgressData,
  WeeklyDelta,
} from "./types";

import rhnaTargetsData from "@/data/rhna-targets.json";
import snapshot20251121 from "@/data/snapshots/snapshot-2025-11-21.json";
import snapshot20251128 from "@/data/snapshots/snapshot-2025-11-28.json";

const INCOME_CATEGORY_LABELS: Record<IncomeCategory, string> = {
  veryLow: "Very Low Income",
  low: "Low Income",
  moderate: "Moderate Income",
  aboveModerate: "Above Moderate Income",
};

export function getRHNATargets(): RHNATargets {
  return rhnaTargetsData as RHNATargets;
}

export function getLatestSnapshots(): { current: Snapshot; previous: Snapshot } {
  return {
    current: snapshot20251128 as Snapshot,
    previous: snapshot20251121 as Snapshot,
  };
}

export function computeCumulativeTotals(snapshot: Snapshot): CumulativeTotals[] {
  const categories: IncomeCategory[] = ["veryLow", "low", "moderate", "aboveModerate"];

  return categories.map((category) => {
    const projectsInCategory = snapshot.projects.filter(
      (p) => p.incomeCategory === category
    );

    const filed = projectsInCategory
      .filter((p) => p.status === "filed")
      .reduce((sum, p) => sum + p.units, 0);

    const approved = projectsInCategory
      .filter((p) => p.status === "approved")
      .reduce((sum, p) => sum + p.units, 0);

    const underConstruction = projectsInCategory
      .filter((p) => p.status === "under_construction")
      .reduce((sum, p) => sum + p.units, 0);

    const completed = projectsInCategory
      .filter((p) => p.status === "completed")
      .reduce((sum, p) => sum + p.units, 0);

    return {
      incomeCategory: category,
      filed,
      approved,
      underConstruction,
      completed,
      total: filed + approved + underConstruction + completed,
    };
  });
}

export function computeProgressData(
  totals: CumulativeTotals[],
  targets: RHNATargets
): ProgressData[] {
  return totals.map((t) => {
    const required = targets.targets[t.incomeCategory];
    const percentOfRHNA = required > 0 ? ((t.completed / required) * 100) : 0;

    return {
      incomeCategory: t.incomeCategory,
      categoryLabel: INCOME_CATEGORY_LABELS[t.incomeCategory],
      required,
      filed: t.filed,
      approved: t.approved,
      underConstruction: t.underConstruction,
      completed: t.completed,
      percentOfRHNA: Math.round(percentOfRHNA * 10) / 10,
    };
  });
}

export function computeWeeklyDeltas(
  current: Snapshot,
  previous: Snapshot
): WeeklyDelta[] {
  const deltas: WeeklyDelta[] = [];
  const previousProjectMap = new Map(
    previous.projects.map((p) => [p.projectId, p])
  );

  for (const project of current.projects) {
    const prevProject = previousProjectMap.get(project.projectId);

    if (!prevProject) {
      // New filing
      deltas.push({
        projectId: project.projectId,
        name: project.name,
        address: project.address,
        units: project.units,
        incomeCategory: project.incomeCategory,
        changeType: "new_filing",
        date: project.filedDate,
      });
    } else {
      // Check for status changes
      if (prevProject.status !== project.status) {
        let changeType: WeeklyDelta["changeType"] | null = null;
        let date = "";

        if (project.status === "approved" && prevProject.status === "filed") {
          changeType = "approved";
          date = project.approvedDate || "";
        } else if (
          project.status === "under_construction" &&
          (prevProject.status === "approved" || prevProject.status === "filed")
        ) {
          changeType = "construction_started";
          date = project.startDate || "";
        } else if (project.status === "completed") {
          changeType = "completed";
          date = project.completionDate || "";
        } else if (project.status === "withdrawn") {
          changeType = "withdrawn";
          date = current.generatedAt.split("T")[0];
        }

        if (changeType) {
          deltas.push({
            projectId: project.projectId,
            name: project.name,
            address: project.address,
            units: project.units,
            incomeCategory: project.incomeCategory,
            changeType,
            date,
          });
        }
      }
    }
  }

  return deltas;
}

export function getCategoryLabel(category: IncomeCategory): string {
  return INCOME_CATEGORY_LABELS[category];
}

export function formatNumber(num: number): string {
  return num.toLocaleString();
}

export function getChangeTypeLabel(changeType: WeeklyDelta["changeType"]): string {
  const labels: Record<WeeklyDelta["changeType"], string> = {
    new_filing: "New Filing",
    approved: "Approved",
    construction_started: "Construction Started",
    completed: "Completed",
    withdrawn: "Withdrawn",
  };
  return labels[changeType];
}
