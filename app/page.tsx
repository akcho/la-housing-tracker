import Link from "next/link";
import { RHNATargetsTable } from "@/components/rhna-targets-table";
import { CumulativeProgress } from "@/components/cumulative-progress";
import { WeeklyDeltas } from "@/components/weekly-deltas";
import { ProgressChart } from "@/components/progress-chart";
import {
  getRHNATargets,
  getLatestSnapshots,
  computeCumulativeTotals,
  computeProgressData,
  computeWeeklyDeltas,
} from "@/lib/data";

export default function Home() {
  const targets = getRHNATargets();
  const { current, previous } = getLatestSnapshots();
  const totals = computeCumulativeTotals(current);
  const progressData = computeProgressData(totals, targets);
  const weeklyDeltas = computeWeeklyDeltas(current, previous);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold tracking-tight">
            LA Housing Tracker
          </h1>
          <p className="text-muted-foreground mt-1">
            Tracking Los Angeles housing production against RHNA goals
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="grid gap-8 md:grid-cols-2">
          <RHNATargetsTable targets={targets} />
          <ProgressChart data={progressData} />
        </div>

        <CumulativeProgress data={progressData} />

        <WeeklyDeltas deltas={weeklyDeltas} />

        <section className="border-t pt-8">
          <h2 className="text-xl font-semibold mb-4">About This Data</h2>
          <p className="text-muted-foreground max-w-3xl">
            This tracker monitors housing development in Los Angeles against the
            Regional Housing Needs Assessment (RHNA) targets for the 6th cycle
            (2021-2029). Data is updated weekly from city planning records.
          </p>
          <Link
            href="/methodology"
            className="inline-block mt-4 text-primary hover:underline"
          >
            View full methodology →
          </Link>
        </section>
      </main>

      <footer className="border-t mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-muted-foreground text-sm">
          <p>
            Data last updated:{" "}
            {new Date(current.generatedAt).toLocaleDateString()}
          </p>
        </div>
      </footer>
    </div>
  );
}
