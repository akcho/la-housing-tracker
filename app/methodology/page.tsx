import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MethodologyPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <Link href="/" className="text-primary hover:underline text-sm">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold tracking-tight mt-4">Methodology</h1>
          <p className="text-muted-foreground mt-1">
            How we track LA housing production
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>RHNA Cycle & What Counts</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-neutral dark:prose-invert">
            <p className="text-muted-foreground">
              The Regional Housing Needs Assessment (RHNA) 6th cycle runs from
              October 15, 2021 to October 15, 2029. To count toward RHNA goals,
              housing units must receive a certificate of occupancy during this
              period.
            </p>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li>
                <strong>Completed units</strong> - Only units with completion dates
                within the cycle period (Oct 2021 - Oct 2029) count toward RHNA
                progress
              </li>
              <li>
                <strong>Pipeline projects</strong> - Filed, approved, and under
                construction projects are shown regardless of when they were
                initiated, as they represent potential future completions
              </li>
              <li>
                <strong>Historical data</strong> - Our records include projects
                filed as far back as 2010, providing context for long-running
                developments
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data Sources</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-neutral dark:prose-invert">
            <p className="text-muted-foreground">
              This tracker aggregates housing development data from multiple City
              of Los Angeles sources:
            </p>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li>
                <strong>LA City Planning (PDIS)</strong> - Project case filings,
                approvals, and entitlement status
              </li>
              <li>
                <strong>LA Department of Building and Safety (LADBS)</strong> -
                Building permits, construction starts, and certificates of
                occupancy
              </li>
              <li>
                <strong>LA Housing Department</strong> - Affordable housing
                covenant recordings and income category designations
              </li>
            </ul>
            <p className="mt-4 text-sm text-muted-foreground italic">
              Note: In the current version, this tracker uses sample data for
              demonstration. Real data integration is planned for Phase 2.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>RHNA Income Categories</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-neutral dark:prose-invert">
            <p className="text-muted-foreground">
              Housing units are categorized by Area Median Income (AMI) thresholds
              as defined by HCD:
            </p>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li>
                <strong>Very Low Income</strong> - Households earning 0-50% of AMI
              </li>
              <li>
                <strong>Low Income</strong> - Households earning 51-80% of AMI
              </li>
              <li>
                <strong>Moderate Income</strong> - Households earning 81-120% of
                AMI
              </li>
              <li>
                <strong>Above Moderate Income</strong> - Households earning over
                120% of AMI (market rate)
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Project Status Definitions</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-neutral dark:prose-invert">
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <strong>Filed</strong> - Application submitted to City Planning,
                pending review
              </li>
              <li>
                <strong>Approved</strong> - Entitlements granted, building permit
                not yet issued or construction not started
              </li>
              <li>
                <strong>Under Construction</strong> - Building permit issued and
                construction actively underway
              </li>
              <li>
                <strong>Completed</strong> - Certificate of occupancy issued,
                units available for habitation
              </li>
              <li>
                <strong>Withdrawn</strong> - Application withdrawn by applicant
              </li>
              <li>
                <strong>Stalled</strong> - No activity for 18+ months after
                approval
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Snapshot & Delta Computation</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-neutral dark:prose-invert">
            <p className="text-muted-foreground">
              Data is captured in weekly snapshots, each containing the complete
              state of all tracked projects. Weekly deltas are computed by
              comparing consecutive snapshots:
            </p>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li>
                <strong>New Filings</strong> - Projects appearing in current
                snapshot but not in previous
              </li>
              <li>
                <strong>Status Changes</strong> - Projects whose status field
                changed between snapshots
              </li>
              <li>
                <strong>Withdrawals</strong> - Projects marked as withdrawn in
                current snapshot
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Update Frequency</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-neutral dark:prose-invert">
            <p className="text-muted-foreground">
              Snapshots are generated weekly, typically on Thursdays. The data
              reflects records available in source systems at the time of
              snapshot generation. There may be a lag of several days between
              actual permit issuance or filing and appearance in this tracker.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Limitations</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-neutral dark:prose-invert">
            <ul className="space-y-2 text-muted-foreground">
              <li>
                Only tracks projects filed through standard City Planning
                entitlement processes
              </li>
              <li>
                ADUs and small projects (under 5 units) may be undercounted
              </li>
              <li>
                Income category assignments for market-rate projects are
                estimated based on project characteristics
              </li>
              <li>
                Does not include unincorporated LA County areas or other
                jurisdictions within the LA metro area
              </li>
            </ul>
          </CardContent>
        </Card>
      </main>

      <footer className="border-t mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-muted-foreground text-sm">
          <Link href="/" className="text-primary hover:underline">
            ← Back to Dashboard
          </Link>
        </div>
      </footer>
    </div>
  );
}
