"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { WeeklyDelta } from "@/lib/types";
import { getCategoryLabel, getChangeTypeLabel, formatNumber } from "@/lib/data";

interface WeeklyDeltasProps {
  deltas: WeeklyDelta[];
}

// Colors match the chart: filed=chart-3, approved=chart-2, construction=chart-4, completed=chart-1
function getChangeTypeColor(changeType: WeeklyDelta["changeType"]): string {
  switch (changeType) {
    case "new_filing":
      return "bg-[var(--chart-3)] text-white hover:bg-[var(--chart-3)]/80"; // slate-blue
    case "approved":
      return "bg-[var(--chart-2)] text-white hover:bg-[var(--chart-2)]/80"; // teal
    case "construction_started":
      return "bg-[var(--chart-4)] text-black hover:bg-[var(--chart-4)]/80"; // yellow
    case "completed":
      return "bg-[var(--chart-1)] text-white hover:bg-[var(--chart-1)]/80"; // orange-red
    case "withdrawn":
      return "bg-destructive text-destructive-foreground hover:bg-destructive/80";
    default:
      return "";
  }
}

export function WeeklyDeltas({ deltas }: WeeklyDeltasProps) {
  const totalUnits = deltas.reduce((sum, d) => sum + d.units, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Activity</CardTitle>
        <CardDescription>
          Changes from the past week ({deltas.length} projects, {formatNumber(totalUnits)} units)
        </CardDescription>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        {deltas.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">
            No changes this week
          </p>
        ) : (
          <Table className="min-w-[600px]">
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Units</TableHead>
                <TableHead>Income Category</TableHead>
                <TableHead>Change</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {deltas.map((delta) => (
                <TableRow key={`${delta.projectId}-${delta.changeType}`}>
                  <TableCell className="font-medium">{delta.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {delta.address}
                  </TableCell>
                  <TableCell className="tabular-nums">
                    {formatNumber(delta.units)}
                  </TableCell>
                  <TableCell>{getCategoryLabel(delta.incomeCategory)}</TableCell>
                  <TableCell>
                    <Badge className={getChangeTypeColor(delta.changeType)}>
                      {getChangeTypeLabel(delta.changeType)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {delta.date}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
