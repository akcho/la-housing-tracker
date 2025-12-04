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
import { RHNATargets } from "@/lib/types";
import { getCategoryLabel, formatNumber } from "@/lib/data";

interface RHNATargetsTableProps {
  targets: RHNATargets;
}

export function RHNATargetsTable({ targets }: RHNATargetsTableProps) {
  const categories = ["veryLow", "low", "moderate", "aboveModerate"] as const;
  const total = Object.values(targets.targets).reduce((sum, n) => sum + n, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>RHNA Housing Targets</CardTitle>
        <CardDescription>
          {targets.cycleName} ({targets.cycleStart.split("-")[0]} - {targets.cycleEnd.split("-")[0]})
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Income Category</TableHead>
              <TableHead className="text-right">Required Units</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category}>
                <TableCell>{getCategoryLabel(category)}</TableCell>
                <TableCell className="text-right font-medium">
                  {formatNumber(targets.targets[category])}
                </TableCell>
              </TableRow>
            ))}
            <TableRow className="font-bold bg-muted/50">
              <TableCell>Total</TableCell>
              <TableCell className="text-right">{formatNumber(total)}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
