
"use client";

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
    { label: "Protein", current: protein, target: targets.protein, color: "bg-primary" },
    { label: "Carbs", current: carbs, target: targets.carbs, color: "bg-chart-3" },
    { label: "Fats", current: fats, target: targets.fats, color: "bg-chart-5" },
  ];

  return (
    <div className="space-y-6 w-full">
      {macros.map((macro) => (
        <div key={macro.label} className="space-y-2">
          <div className="flex justify-between items-end">
            <span className="font-bold text-muted-foreground uppercase tracking-[0.15em] text-[9px] opacity-70">
              {macro.label}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-bold text-sm text-foreground">{macro.current}g</span>
              <span className="text-[10px] font-bold text-muted-foreground/30">/</span>
              <span className="text-[10px] font-bold text-muted-foreground">{macro.target}g</span>
            </div>
          </div>
          <div className="h-3 w-full bg-muted/50 rounded-full overflow-hidden border border-border/5">
             <div 
              className={`h-full ${macro.color} transition-all duration-1000 ease-in-out rounded-full shadow-sm`}
              style={{ width: `${Math.min((macro.current / macro.target) * 100, 100)}%` }}
             />
          </div>
        </div>
      ))}
    </div>
  );
}
