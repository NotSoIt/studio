"use client";

import { useState } from "react";
import { FoodEntry } from "@/app/lib/nutrition-utils";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Check, Edit2, Trash2, X, Weight } from "lucide-react";

interface MealEntryItemProps {
  entry: FoodEntry;
  onUpdate: (id: string, updates: Partial<FoodEntry>) => void;
  onDelete: (id: string) => void;
}

export function MealEntryItem({ entry, onUpdate, onDelete }: MealEntryItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedEntry, setEditedEntry] = useState(entry);

  const handleSave = () => {
    onUpdate(entry.id, editedEntry);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <Card className="shadow-sm border-accent/20 bg-accent/5 overflow-hidden">
        <CardContent className="p-4 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Food Name</label>
              <Input 
                value={editedEntry.name} 
                onChange={(e) => setEditedEntry({...editedEntry, name: e.target.value})}
                className="h-8 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Quantity</label>
              <Input 
                value={editedEntry.quantity} 
                onChange={(e) => setEditedEntry({...editedEntry, quantity: e.target.value})}
                className="h-8 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Weight (g)</label>
              <Input 
                type="number"
                value={editedEntry.weightGrams || ""} 
                onChange={(e) => setEditedEntry({...editedEntry, weightGrams: Number(e.target.value) || undefined})}
                className="h-8 text-sm"
                placeholder="Optional"
              />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">kcal</label>
              <Input 
                type="number"
                value={editedEntry.calories} 
                onChange={(e) => setEditedEntry({...editedEntry, calories: Number(e.target.value)})}
                className="h-8 text-sm px-1"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">P (g)</label>
              <Input 
                type="number"
                value={editedEntry.protein} 
                onChange={(e) => setEditedEntry({...editedEntry, protein: Number(e.target.value)})}
                className="h-8 text-sm px-1"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">C (g)</label>
              <Input 
                type="number"
                value={editedEntry.carbs} 
                onChange={(e) => setEditedEntry({...editedEntry, carbs: Number(e.target.value)})}
                className="h-8 text-sm px-1"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">F (g)</label>
              <Input 
                type="number"
                value={editedEntry.fats} 
                onChange={(e) => setEditedEntry({...editedEntry, fats: Number(e.target.value)})}
                className="h-8 text-sm px-1"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <Button size="sm" variant="ghost" onClick={() => setIsEditing(false)} className="h-8 text-xs">
              <X className="h-3.5 w-3.5 mr-1" /> Cancel
            </Button>
            <Button size="sm" onClick={handleSave} className="h-8 text-xs bg-primary hover:bg-primary/90">
              <Check className="h-3.5 w-3.5 mr-1" /> Save
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow group border-none bg-white">
      <CardContent className="p-4 flex items-center justify-between">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="font-bold text-foreground capitalize">{entry.name}</span>
            {entry.weightGrams && (
              <span className="inline-flex items-center gap-1 text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-bold">
                <Weight className="h-2.5 w-2.5" />
                {entry.weightGrams}g
              </span>
            )}
          </div>
          <span className="text-xs text-muted-foreground italic">{entry.quantity}</span>
          <div className="flex gap-2 mt-1">
            <span className="text-[10px] font-medium px-1.5 py-0.5 bg-muted rounded text-muted-foreground">{entry.protein}g P</span>
            <span className="text-[10px] font-medium px-1.5 py-0.5 bg-muted rounded text-muted-foreground">{entry.carbs}g C</span>
            <span className="text-[10px] font-medium px-1.5 py-0.5 bg-muted rounded text-muted-foreground">{entry.fats}g F</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right mr-2">
            <span className="text-lg font-headline font-bold text-primary">{entry.calories}</span>
            <span className="text-[10px] block font-bold text-muted-foreground uppercase">kcal</span>
          </div>
          <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button size="icon" variant="ghost" className="h-7 w-7 text-muted-foreground hover:text-primary" onClick={() => setIsEditing(true)}>
              <Edit2 className="h-3.5 w-3.5" />
            </Button>
            <Button size="icon" variant="ghost" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={() => onDelete(entry.id)}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
