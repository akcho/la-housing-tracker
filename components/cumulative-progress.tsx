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
import { ProgressData } from "@/lib/types";
import { formatNumber } from "@/lib/data";

interface CumulativeProgressProps {
  data: ProgressData[];
}

export function CumulativeProgress({ data }: CumulativeProgressProps) {
  const totals = data.reduce(
    (acc, row) => ({
      required: acc.required + row.required,
      filed: acc.filed + row.filed,
      approved: acc.approved + row.approved,
      underConstruction: acc.underConstruction + row.underConstruction,
      completed: acc.completed + row.completed,
    }),
    { required: 0, filed: 0, approved: 0, underConstruction: 0, completed: 0 }
  );

  const totalPercent =
    totals.required > 0
      ? Math.round((totals.completed / totals.required) * 1000) / 10
      : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>RHNA Cycle Progress</CardTitle>
        <CardDescription>
          Units completed since Oct 2021 count toward RHNA goals
        </CardDescription>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <Table className="table-fixed w-full min-w-[700px]">
          <TableHeader>
            <TableRow>
              <TableHead className="w-[22%]">Income Category</TableHead>
              <TableHead className="text-right w-[13%]">Required</TableHead>
              <TableHead className="text-right w-[13%]">Filed</TableHead>
              <TableHead className="text-right w-[13%]">Approved</TableHead>
              <TableHead className="text-right w-[13%]">Building</TableHead>
              <TableHead className="text-right w-[13%]">Done</TableHead>
              <TableHead className="text-right w-[13%]">% RHNA</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
              <TableRow key={row.incomeCategory}>
                <TableCell>{row.categoryLabel}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatNumber(row.required)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatNumber(row.filed)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatNumber(row.approved)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatNumber(row.underConstruction)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatNumber(row.completed)}
                </TableCell>
                <TableCell className="text-right tabular-nums font-medium">
                  {row.percentOfRHNA}%
                </TableCell>
              </TableRow>
            ))}
            <TableRow className="font-bold bg-muted/50">
              <TableCell>Total</TableCell>
              <TableCell className="text-right tabular-nums">
                {formatNumber(totals.required)}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatNumber(totals.filed)}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatNumber(totals.approved)}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatNumber(totals.underConstruction)}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatNumber(totals.completed)}
              </TableCell>
              <TableCell className="text-right tabular-nums">{totalPercent}%</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
