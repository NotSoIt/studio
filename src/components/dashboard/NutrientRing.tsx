
"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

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
    <div className="relative aspect-square w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius="75%"
            outerRadius="95%"
            paddingAngle={5}
            dataKey="value"
            stroke="none"
            startAngle={90}
            endAngle={450}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={COLORS[index % COLORS.length]} 
                className="transition-all duration-500"
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none select-none">
        <span className="text-4xl font-headline font-bold leading-none tracking-tight">{current}</span>
        <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mt-1.5 opacity-60">
          of {total} kcal
        </span>
        <div className="mt-3 px-3 py-1 bg-primary/10 rounded-full border border-primary/5">
          <span className="text-xs font-bold text-primary">{percentage}%</span>
        </div>
      </div>
    </div>
  );
}
