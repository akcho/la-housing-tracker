"use client";

import { Bar, BarChart, XAxis, YAxis, CartesianGrid } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { ProgressData } from "@/lib/types";

interface ProgressChartProps {
  data: ProgressData[];
}

const chartConfig = {
  filed: {
    label: "Filed",
    color: "var(--chart-3)", // shadcn slate-blue
  },
  approved: {
    label: "Approved",
    color: "var(--chart-2)", // shadcn teal
  },
  underConstruction: {
    label: "Building",
    color: "var(--chart-4)", // shadcn yellow
  },
  completed: {
    label: "Done",
    color: "var(--chart-1)", // shadcn orange-red
  },
} satisfies ChartConfig;

export function ProgressChart({ data }: ProgressChartProps) {
  const chartData = data.map((d) => ({
    category: d.categoryLabel.replace(" Income", ""),
    filed: d.filed,
    approved: d.approved,
    underConstruction: d.underConstruction,
    completed: d.completed,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Production by Status</CardTitle>
        <CardDescription>
          Housing units in pipeline by income category
        </CardDescription>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <ChartContainer config={chartConfig} className="h-[350px] min-w-[400px]">
          <BarChart data={chartData} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={10} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="filed"
              stackId="a"
              fill="var(--color-filed)"
              radius={[0, 0, 0, 0]}
            />
            <Bar
              dataKey="approved"
              stackId="a"
              fill="var(--color-approved)"
              radius={[0, 0, 0, 0]}
            />
            <Bar
              dataKey="underConstruction"
              stackId="a"
              fill="var(--color-underConstruction)"
              radius={[0, 0, 0, 0]}
            />
            <Bar
              dataKey="completed"
              stackId="a"
              fill="var(--color-completed)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
