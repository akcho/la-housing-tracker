# LA Housing Tracker - Implementation Plan

## Overview

A public site that shows how Los Angeles is performing against its official RHNA housing production goals, with simple numeric tables and weekly deltas.

## Stack

- **Framework:** Next.js 14 App Router (static export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Components:** shadcn/ui (tables, cards)
- **Charts:** EvilCharts (built on shadcn + Recharts)
- **Data:** File-based JSON snapshots

## Data Model

### RHNA Targets (`data/rhna-targets.json`)
```json
{
  "cycleName": "RHNA 6th Cycle",
  "cycleStart": "2021-10-15",
  "cycleEnd": "2029-10-15",
  "targets": {
    "veryLow": 115664,
    "low": 66374,
    "moderate": 72679,
    "aboveModerate": 201552
  }
}
```

### Snapshot (`data/snapshots/snapshot-YYYY-MM-DD.json`)
```json
{
  "generatedAt": "2025-11-28T00:00:00Z",
  "projects": [
    {
      "projectId": "DIR-2024-1234-TOC",
      "name": "Sunset Mixed Use",
      "address": "1234 Sunset Blvd",
      "councilDistrict": 13,
      "units": 150,
      "incomeCategory": "veryLow" | "low" | "moderate" | "aboveModerate",
      "status": "filed" | "approved" | "under_construction" | "completed" | "withdrawn" | "stalled",
      "filedDate": "2024-01-15",
      "approvedDate": "2024-06-01",
      "startDate": null,
      "completionDate": null
    }
  ]
}
```

## Project Structure

```
la-housing-tracker/
├── app/
│   ├── layout.tsx
│   ├── page.tsx              # Main dashboard
│   └── methodology/
│       └── page.tsx          # Methodology page
├── components/
│   ├── ui/                   # shadcn components
│   ├── rhna-targets-table.tsx
│   ├── cumulative-progress.tsx
│   ├── weekly-deltas.tsx
│   └── progress-chart.tsx    # EvilCharts
├── lib/
│   ├── types.ts              # TypeScript interfaces
│   ├── data.ts               # Load snapshots, compute aggregates
│   └── utils.ts              # shadcn utils
├── data/
│   ├── rhna-targets.json
│   └── snapshots/
│       ├── snapshot-2025-11-21.json
│       └── snapshot-2025-11-28.json
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── plan.md
```

## Pages

### Main Page (`/`)
1. **Header:** "LA Housing Tracker"
2. **Section 1:** RHNA Targets Table
   - Columns: Income Category, Required Units (2021-2029)
3. **Section 2:** Cumulative Production
   - For each income category: Required, Filed, Approved, Under Construction, Completed, % of RHNA
4. **Section 3:** Weekly Deltas
   - New filings, approvals, starts, completions, withdrawals
   - Each row: project name, address, units, income category, status change
5. **Section 4:** Brief methodology summary with link

### Methodology Page (`/methodology`)
- Data sources (LA Planning, LADBS, Housing Dept - placeholder for now)
- How RHNA categories are mapped
- How snapshots and deltas are computed
- Update frequency

## Utility Module (`lib/data.ts`)

Functions:
- `loadLatestSnapshots()` - Returns latest 2 snapshots
- `computeCumulativeTotals(snapshot)` - Aggregate by income category and status
- `computeProgressRatios(totals, targets)` - % of RHNA met
- `computeWeeklyDeltas(current, previous)` - Diff between snapshots

## Build Commands

```bash
npm install           # Install dependencies
npm run dev           # Dev server at localhost:3000
npm run build         # Static export to /out
```

## Phase 1 (This Session)
- [ ] Initialize Next.js project with TypeScript
- [ ] Configure Tailwind + shadcn/ui
- [ ] Create data model types
- [ ] Add fake RHNA targets and 2 snapshots
- [ ] Build utility module for loading/computing data
- [ ] Build main page with all 4 sections
- [ ] Build methodology page
- [ ] Add EvilCharts progress visualization
- [ ] Test static export

## Phase 2 (Future)
- Connect to real data sources (Socrata API, PDIS scraping)
- Automated snapshot generation (cron job or GitHub Action)
- Historical trend charts
- Filter by council district
- Search/filter projects

## Data Sources (from POC research)

| Source | What It Provides | Access Method |
|--------|------------------|---------------|
| Socrata API (data.lacity.org) | Historical cases 2010-2024 | JSON API ✅ |
| Recent Case Filings | Last 2 weeks of new filings | JS-rendered, needs Playwright |
| PDIS | Case details, unit counts | JS-rendered, needs Playwright |
| LADBS Permits | Construction start/completion | Socrata API |

For v0, we use fake data. Real data integration comes in Phase 2.
