"use client";

import { Progress } from "@/components/ui/progress";

interface MacroBreakdownProps {
  protein: number;
  carbs: number;
  fats: number;
  targets: {
    protein: number;
    carbs: number;
    fats: number;
  };
}

export function MacroBreakdown({ protein, carbs, fats, targets }: MacroBreakdownProps) {
  const macros = [
    { label: "Protein", current: protein, target: targets.protein, color: "bg-chart-4" },
    { label: "Carbs", current: carbs, target: targets.carbs, color: "bg-chart-3" },
    { label: "Fats", current: fats, target: targets.fats, color: "bg-chart-5" },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 w-full">
      {macros.map((macro) => (
        <div key={macro.label} className="space-y-1.5">
          <div className="flex justify-between text-sm">
            <span className="font-medium text-muted-foreground uppercase tracking-wide text-xs">{macro.label}</span>
            <span className="font-semibold">{macro.current}g / {macro.target}g</span>
          </div>
          <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
             <div 
              className={`h-full ${macro.color} transition-all duration-500 ease-out`}
              style={{ width: `${Math.min((macro.current / macro.target) * 100, 100)}%` }}
             />
          </div>
        </div>
      ))}
    </div>
  );
}
