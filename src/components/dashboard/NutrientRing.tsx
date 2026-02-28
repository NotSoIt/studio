"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Card, CardContent } from "@/components/ui/card";

interface NutrientRingProps {
  current: number;
  total: number;
}

export function NutrientRing({ current, total }: NutrientRingProps) {
  const percentage = Math.min(Math.round((current / total) * 100), 100);
  const data = [
    { name: "Consumed", value: current },
    { name: "Remaining", value: Math.max(0, total - current) },
  ];

  const COLORS = ["hsl(var(--primary))", "hsl(var(--muted))"];

  return (
    <Card className="border-none shadow-none bg-transparent">
      <CardContent className="p-0 flex flex-col items-center justify-center relative aspect-square max-w-[240px] mx-auto">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius="70%"
              outerRadius="90%"
              paddingAngle={5}
              dataKey="value"
              stroke="none"
              startAngle={90}
              endAngle={450}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-headline font-bold">{current}</span>
          <span className="text-sm text-muted-foreground uppercase tracking-wider font-medium">of {total} kcal</span>
          <span className="text-xs font-semibold text-primary mt-1">{percentage}%</span>
        </div>
      </CardContent>
    </Card>
  );
}
